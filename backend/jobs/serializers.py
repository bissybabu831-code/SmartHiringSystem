from rest_framework import serializers
from .models import Job,CandidateProfile

class JobSerializer(serializers.ModelSerializer):
    class Meta:
        model = Job
        fields = '__all__'

def create(self, validated_data):
        # Fill missing optional fields with empty string
        for field in ['company_name', 'location', 'job_type', 'responsibilities', 'benefits', 'experience']:
            validated_data.setdefault(field, "")
        return super().create(validated_data)

class CandidateProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = CandidateProfile
        fields = "__all__"
        read_only_fields = ["user"]