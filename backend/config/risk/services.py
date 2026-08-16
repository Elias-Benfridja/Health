from datetime import timedelta
from logs.models import ContextLog
from .priors import SEIZURE_RISK_PRIORS, SLEEP_HOURS_MAX_RISK, SLEEP_HOURS_NO_RISK, RISK_BAND_ELEVATED_MAX, RISK_BAND_LOW_MAX, RISK_BIAS
import math
from sklearn.linear_model import LogisticRegression
import numpy as np
from .priors import (
    MIN_CONTEXT_LOGS_FOR_PERSONALIZATION,
    MIN_SEIZURE_DAYS_FOR_PERSONALIZATION,
    MAX_BLEND_ALPHA,
    FULL_BLEND_LOG_COUNT,
    FEATURE_ORDER,
)
from logs.models import SeizureLog

def build_training_data(user):
    context_logs = ContextLog.objects.filter(user=user).order_by("date")
    seizure_dates = set(
        SeizureLog.objects.filter(user=user).values_list("timestamp__date", flat=True)
    )

    X, y = [], []
    for log in context_logs:
        missed = 1.0 if log.missed_medication else 0.0
        stress_contribution = (log.stress_level - 1) / 4

        if log.sleep_hours is not None:
            sleep_contribution = max(0, min(1, (SLEEP_HOURS_NO_RISK - log.sleep_hours) / (SLEEP_HOURS_NO_RISK - SLEEP_HOURS_MAX_RISK)))
        else:
            sleep_contribution = 0.0 

        label = 1 if (log.date in seizure_dates or (log.date + timedelta(days=1)) in seizure_dates) else 0

        X.append([missed, sleep_contribution, stress_contribution])
        y.append(label)

    return np.array(X), np.array(y), len(context_logs)


def fit_personalized_weights(user):
    X, y, n_logs = build_training_data(user)

    if n_logs < MIN_CONTEXT_LOGS_FOR_PERSONALIZATION:
        return None
    if y.sum() < MIN_SEIZURE_DAYS_FOR_PERSONALIZATION:
        return None 

    model = LogisticRegression()
    model.fit(X, y)

    fitted = dict(zip(FEATURE_ORDER, model.coef_[0]))
    return fitted


def get_effective_weights(user):
    fitted = fit_personalized_weights(user)
    if fitted is None:
        return SEIZURE_RISK_PRIORS 

    n_logs = ContextLog.objects.filter(user=user).count()
    alpha = min(MAX_BLEND_ALPHA, n_logs / FULL_BLEND_LOG_COUNT * MAX_BLEND_ALPHA)

    blended = {}
    for key in FEATURE_ORDER:
        blended[key] = (1 - alpha) * SEIZURE_RISK_PRIORS[key] + alpha * fitted[key]
    return blended

def extract_features_for_window(user, end_date, window_days=7):
    start_date = end_date - timedelta(days=window_days)
    logs = ContextLog.objects.filter(
        user=user,
        date__lte = end_date,
        date__gte = start_date
    )
    
    total_stress = 0
    total_sleep = 0
    sleep_days = 0
    total_missed_meds = 0
    total_days = 0
    
    for log in logs:
        stress_contribution = (log.stress_level - 1) / 4
        
        if log.sleep_hours is not None:
            sleep_contribution = max(0, min(1, (SLEEP_HOURS_NO_RISK - log.sleep_hours) / (SLEEP_HOURS_NO_RISK - SLEEP_HOURS_MAX_RISK)))
            total_sleep += sleep_contribution
            sleep_days += 1
            
        if log.missed_medication:
            total_missed_meds += 1 
            
        total_stress += stress_contribution
        
        total_days += 1
    
    if total_days == 0:
        return {"missed_medication": 0, "sleep_deprivation": 0, "high_stress": 0}
        
    total_stress = total_stress / total_days
    total_missed_meds = total_missed_meds / total_days
    
    if sleep_days == 0:
        total_sleep = 0
    else:
        total_sleep = total_sleep / sleep_days
    
    return {"missed_medication": total_missed_meds, "sleep_deprivation": total_sleep, "high_stress": total_stress}
        
        
def compute_feature_weighted_sum(features, weights=SEIZURE_RISK_PRIORS):
    total = {}
    for key, weight in weights.items():
        total[key] = features[key] * weight
    return total
        
def compute_weighted_sum(features, weights=SEIZURE_RISK_PRIORS):
    total = compute_feature_weighted_sum(features)
    
    return sum(total.values())

def sigmoid(x):
    return 1 / (1 + math.exp(-x))

def get_risk_band(probability):
    if probability <= RISK_BAND_LOW_MAX:
        return "Low"
    elif probability <= RISK_BAND_ELEVATED_MAX:
        return "Elevated"
    else:
        return "High"
    
def predict_risk(user, end_date, window_days=7):
    start_date = end_date - timedelta(days=window_days)
    
    has_data = ContextLog.objects.filter(user=user, date__gte=start_date, date__lte=end_date).exists()

    if not has_data:
        return {"has_data": False, "risk_band": None, "probability": None, "top_factors": []}
    
    features = extract_features_for_window(user, end_date, window_days)
    
    weights = get_effective_weights(user)  
    
    contributions = compute_feature_weighted_sum(features, weights)
    
    total = sum(contributions.values()) + RISK_BIAS
    
    prob = sigmoid(total)

    risk = get_risk_band(prob)
    
    sorted_contributions = sorted(contributions.items(), key=lambda item: item[1], reverse=True)
    
    top_factors = [item[0] for item in sorted_contributions[:2]]
    
    return {"has_data": True,"risk_band": risk, "probability": prob, "top_factors": top_factors}