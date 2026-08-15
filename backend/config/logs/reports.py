import csv
import io
from django.db.models import Avg
from .models import SeizureLog, ContextLog


def build_doctor_report(user, start_date, end_date):
    seizure_logs = SeizureLog.objects.filter(
        user=user, timestamp__date__gte=start_date, timestamp__date__lte=end_date
    ).order_by('timestamp')

    context_logs = ContextLog.objects.filter(
        user=user, date__gte=start_date, date__lte=end_date
    ).order_by('date')

    total_seizures = seizure_logs.count()
    days_logged = context_logs.count()
    missed_med_count = context_logs.filter(missed_medication=True).count()

    sleep_logs = context_logs.filter(sleep_hours__isnull=False)
    average_sleep_hours = sleep_logs.aggregate(Avg('sleep_hours'))['sleep_hours__avg']

    average_stress_level = context_logs.aggregate(Avg('stress_level'))['stress_level__avg']

    days_in_range = (end_date - start_date).days + 1
    weeks_in_range = days_in_range / 7
    seizures_per_week = (total_seizures / weeks_in_range) if weeks_in_range > 0 else None

    missed_med_percentage = (
        (missed_med_count / days_logged * 100) if days_logged > 0 else None
    )

    summary = {
        "date_range": f"{start_date} to {end_date}",
        "total_seizures": total_seizures,
        "seizures_per_week": round(seizures_per_week, 2) if seizures_per_week is not None else None,
        "days_logged": days_logged,
        "days_in_range": days_in_range,
        "missed_medication_count": missed_med_count,
        "missed_medication_percentage": round(missed_med_percentage, 1) if missed_med_percentage is not None else None,
        "average_sleep_hours": round(average_sleep_hours, 1) if average_sleep_hours is not None else None,
        "average_stress_level": round(average_stress_level, 1) if average_stress_level is not None else None,
    }

    return {"summary": summary, "seizure_logs": seizure_logs}


def generate_doctor_report_csv(user, start_date, end_date):
    report = build_doctor_report(user, start_date, end_date)
    summary = report["summary"]
    seizure_logs = report["seizure_logs"]

    buffer = io.StringIO()
    writer = csv.writer(buffer)


    writer.writerow(["SEIZURE MANAGEMENT SUMMARY REPORT"])
    writer.writerow(["Patient", user.get_full_name() or user.username])
    writer.writerow(["Date range", summary["date_range"]])
    writer.writerow([])
    writer.writerow(["Metric", "Value"])
    writer.writerow(["Total seizures in range", summary["total_seizures"]])
    writer.writerow(["Average seizures per week", summary["seizures_per_week"]])
    writer.writerow(["Days with context logged", f"{summary['days_logged']} of {summary['days_in_range']}"])
    writer.writerow(["Missed medication (days)", summary["missed_medication_count"]])
    writer.writerow(["Missed medication (% of logged days)", summary["missed_medication_percentage"]])
    writer.writerow(["Average sleep (hours)", summary["average_sleep_hours"]])
    writer.writerow(["Average stress level (1-5)", summary["average_stress_level"]])
    writer.writerow([])


    writer.writerow(["SEIZURE LOG DETAIL"])
    writer.writerow(["Date", "Time", "Duration (sec)", "Type", "Notes"])
    for log in seizure_logs:
        writer.writerow([
            log.timestamp.date(),
            log.timestamp.strftime("%H:%M"),
            log.duration if log.duration is not None else "",
            log.get_seizure_type_display(),
            log.notes,
        ])

    return buffer.getvalue()