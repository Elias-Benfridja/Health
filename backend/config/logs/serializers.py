from rest_framework import serializers
from .models import SeizureLog, ContextLog

class SeizureLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = SeizureLog
        fields = ['id', 'user', 'created_at', 'updated_at', 'timestamp', 'duration', 'seizure_type', 'notes']
        read_only_fields = ['id', 'user', 'created_at', 'updated_at']
        
class ContextLogSerializer(serializers.ModelSerializer):
    class Meta:
            model = ContextLog
            fields = ['id', 'user', 'created_at', 'updated_at', 'date', 'sleep_hours', 'stress_level', 'missed_medication', 'period']
            read_only_fields = ['id', 'user', 'created_at', 'updated_at']