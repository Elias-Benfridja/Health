import random
from datetime import date, datetime, time, timedelta

from django.contrib.auth.models import User
from django.core.management.base import BaseCommand
from django.db import transaction
from django.utils import timezone

from logs.models import ContextLog, SeizureLog


class Command(BaseCommand):
    help = (
        "Seeds a demo user with 20 days of ContextLog entries and 3 "
        "SeizureLog entries, so you can demo the personalized risk model "
        "(needs 14+ context logs and 2+ seizure days) instead of only "
        "the cold-start prior-only path."
    )

    def add_arguments(self, parser):
        parser.add_argument("--username", default="demo")
        parser.add_argument("--password", default="demopass123")
        parser.add_argument(
            "--reset",
            action="store_true",
            help="Delete this user's existing logs before reseeding.",
        )

    def handle(self, *args, **options):
        username = options["username"]
        password = options["password"]

        user, created = User.objects.get_or_create(username=username)
        if created:
            user.set_password(password)
            user.save()
            self.stdout.write(self.style.SUCCESS(f"Created user '{username}'."))
        else:
            self.stdout.write(f"Using existing user '{username}'.")

        if options["reset"]:
            ContextLog.objects.filter(user=user).delete()
            SeizureLog.objects.filter(user=user).delete()
            self.stdout.write("Cleared this user's existing logs.")

        today = date.today()
        start = today - timedelta(days=19)  # 20 days inclusive, ending today

        # Offsets (from `start`) that get a rough patch: poor sleep, high
        # stress, missed medication. The seizures below are anchored on
        # or right after these days, so fit_personalized_weights() has an
        # actual pattern to learn instead of random noise -- the risk
        # model's top_factors and personalized weights will meaningfully
        # reflect "missed meds + bad sleep" rather than looking arbitrary
        # on stage.
        bad_day_offsets = {2, 6, 10, 14, 17}

        with transaction.atomic():
            for i in range(20):
                log_date = start + timedelta(days=i)
                if i in bad_day_offsets:
                    sleep_hours = round(random.uniform(2.5, 4.0), 1)
                    stress_level = random.choice([4, 5])
                    missed_medication = random.random() < 0.6
                else:
                    sleep_hours = round(random.uniform(6.5, 8.5), 1)
                    stress_level = random.choice([1, 2, 2, 3])
                    missed_medication = False

                ContextLog.objects.update_or_create(
                    user=user,
                    date=log_date,
                    defaults={
                        "sleep_hours": sleep_hours,
                        "stress_level": stress_level,
                        "missed_medication": missed_medication,
                    },
                )

            # Two seizures land the day AFTER a bad day (predict_risk's
            # training labels count "day of" OR "day after" a bad day as
            # a positive), one lands on a bad day itself -- 3 seizures
            # total, all tied to the rough patches above.
            seizure_specs = [
                (
                    start + timedelta(days=2) + timedelta(days=1),
                    time(7, 15),
                    SeizureLog.SeizureType.FOCAL,
                    45,
                ),
                (
                    start + timedelta(days=10) + timedelta(days=1),
                    time(23, 40),
                    SeizureLog.SeizureType.GENERALIZED_TONIC_CLONIC,
                    120,
                ),
                (
                    start + timedelta(days=14),
                    time(14, 5),
                    SeizureLog.SeizureType.ABSENCE,
                    15,
                ),
            ]
            for seizure_date, seizure_time, seizure_type, duration in seizure_specs:
                naive_dt = datetime.combine(seizure_date, seizure_time)
                SeizureLog.objects.create(
                    user=user,
                    timestamp=timezone.make_aware(naive_dt),
                    duration=duration,
                    seizure_type=seizure_type,
                    notes="Seeded demo data.",
                )

        self.stdout.write(
            self.style.SUCCESS(
                f"\nSeeded 20 ContextLog + 3 SeizureLog entries for '{username}'.\n"
                f"Log in with username='{username}' password='{password}'."
            )
        )