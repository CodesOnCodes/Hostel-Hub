from django.contrib import admin
from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from apps.users.views import MyTokenObtainPairView, RegisterView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/login/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/signup/', RegisterView.as_view(), name='auth_register'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]