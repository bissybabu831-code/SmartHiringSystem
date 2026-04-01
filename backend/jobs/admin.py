from django.contrib import admin
from .models import Job

@admin.register(Job)
class JobAdmin(admin.ModelAdmin):
    list_display = ('title', 'recruiter', 'company_name', 'location', 'job_type', 'created_at')
    search_fields = ('title', 'company_name', 'location', 'skills')
    list_filter = ('job_type', 'created_at')