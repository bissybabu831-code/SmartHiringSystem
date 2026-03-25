from django.urls import path
from .views import test_api, RegisterView, LoginView

urlpatterns = [
    path('', test_api),
    path('register/', RegisterView.as_view()),
    path('login/', LoginView.as_view()),
]