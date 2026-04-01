from django.urls import path
from accounts.views import RegisterView
from jobs.views import JobListView, JobCreateView, RecruiterJobsView, JobDetailView,CandidateProfileView

urlpatterns = [
    # Accounts
    path('api/register/', RegisterView.as_view(), name='register'),

    # Jobs
    path('api/jobs/', JobListView.as_view(), name='jobs-list'),
    path('api/jobs/create/', JobCreateView.as_view(), name='job-create'),
    path('api/jobs/my/', RecruiterJobsView.as_view(), name='recruiter-jobs'),
    path('api/jobs/<int:pk>/', JobDetailView.as_view(), name='job-detail'),
    path("candidate/profile/", CandidateProfileView.as_view()),
    
]