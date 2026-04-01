from django.db import models
from django.conf import settings
from django.contrib.auth import get_user_model

class Job(models.Model):
    recruiter = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        null=True,
        blank=True
    )
    title = models.CharField(max_length=255)
    company_name = models.CharField(max_length=255, null=True, blank=True)
    location = models.CharField(max_length=255, null=True, blank=True)
    job_type = models.CharField(max_length=50, null=True, blank=True)
    description = models.TextField()
    responsibilities = models.TextField(null=True, blank=True)
    benefits = models.TextField(null=True, blank=True)
    skills = models.TextField()
    experience = models.IntegerField(null=True, blank=True)
    salary_range = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
    

User = get_user_model()

class CandidateProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    headline = models.CharField(max_length=255)
    phone = models.CharField(max_length=20)
    address = models.TextField()
    tenth = models.CharField(max_length=255, blank=True)
    twelfth = models.CharField(max_length=255, blank=True)
    degree = models.CharField(max_length=255, blank=True)
    skills = models.TextField()
    resume = models.FileField(upload_to='resumes/', null=True, blank=True)