from django.urls import path
from .views import RegisterView, LoginView, test_api
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import MyTokenObtainPairSerializer

urlpatterns = [
    path('test/', test_api, name='test'),
    path('api/register/', RegisterView.as_view(), name='register'),
    path('api/login/', LoginView.as_view(), name='login'),  # use LoginView
    # optional JWT login directly
    # path('api/token/', TokenObtainPairView.as_view(serializer_class=MyTokenObtainPairSerializer), name='token_obtain_pair'),
]