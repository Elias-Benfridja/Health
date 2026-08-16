"""
Seeded prior weights for the cold-start risk model.
"""

SEIZURE_RISK_PRIORS = {
    "missed_medication": 1.0,   # strongest clearest mechanism 
    "sleep_deprivation": 0.85,  # very consistently reported + physiological support
    "high_stress": 0.5,         # most frequently reported 
}

SLEEP_HOURS_NO_RISK = 8.0    
SLEEP_HOURS_MAX_RISK = 2.0 

RISK_BAND_LOW_MAX = 0.35
RISK_BAND_ELEVATED_MAX = 0.65


RISK_BIAS = -1.0

MIN_CONTEXT_LOGS_FOR_PERSONALIZATION = 14
MIN_SEIZURE_DAYS_FOR_PERSONALIZATION = 2

MAX_BLEND_ALPHA = 0.7
FULL_BLEND_LOG_COUNT = 60 

FEATURE_ORDER = ["missed_medication", "sleep_deprivation", "high_stress"]