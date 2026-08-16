from django.urls import path
from .views import DeleteAccountView, ProfileView, RegisterView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('profile/', ProfileView.as_view(), name='profile'),
    path('account/delete/', DeleteAccountView.as_view(), name='delete_account'),
]