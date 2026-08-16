from django.db import models
from django.utils import timezone
from django.core.validators import MinValueValidator, MaxValueValidator
from django.contrib.auth.models import User

# Create your models here.

class SeizureLog(models.Model):
    
    class SeizureType(models.TextChoices):
        FOCAL = 'F', 'Focal'
        GENERALIZED_TONIC_CLONIC = 'G', 'Generalized tonic-clonic'
        ABSENCE = 'A', 'Absence'
        MYOCLONIC = 'M', 'Myoclonic'
        UNKNOWN = 'U', 'Unknown'
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='seizure_logs')
    timestamp = models.DateTimeField(default=timezone.now)
    duration = models.PositiveIntegerField(blank=True, null=True)
    seizure_type = models.CharField(
        max_length=1,
        choices=SeizureType,
        default=SeizureType.UNKNOWN
    )
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
class ContextLog(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='context_logs')
    date = models.DateField(default=timezone.now)
    sleep_hours = models.FloatField(null=True, blank=True)
    stress_level = models.PositiveSmallIntegerField(validators=[MinValueValidator(1), MaxValueValidator(5)])
    missed_medication = models.BooleanField(default=False)
    period = models.BooleanField(blank=True, null=True) # coudnt implement it into ai risk model due to lack of time
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['user','date'],
                name='unique_user_per_day'
            )
        ]