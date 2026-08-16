from django.shortcuts import render
from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .serialziers import UserSerializer, ProfileSerializer
from .models import Profile
from rest_framework.throttling import AnonRateThrottle
from django.contrib.auth.models import User
from rest_framework.permissions import AllowAny, IsAuthenticated

# Create your views here.

class ThrottledTokenObtainPairView(TokenObtainPairView):
    throttle_classes = [AnonRateThrottle]

class ThrottledTokenRefreshView(TokenRefreshView):
    throttle_classes = [AnonRateThrottle]


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]
    throttle_classes = [AnonRateThrottle]
    
    
class ProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = ProfileSerializer
    permission_classes = [IsAuthenticated]
    
    def get_object(self):
        return self.request.user.profile


class DeleteAccountView(APIView):
    """
    Permanently deletes the authenticated user's account and every piece
    of health data tied to it. Profile, SeizureLog, and ContextLog all
    use on_delete=CASCADE back to User, so deleting the User row is
    sufficient to remove all of it in one transaction.

    Requires the account password in the request body as a confirmation
    step -- this deletes real health data irreversibly, and JWT
    possession alone (e.g. a still-valid access token on a shared/left-
    open device) isn't a strong enough signal of informed intent for
    that.
    """
    permission_classes = [IsAuthenticated]

    def delete(self, request):
        password = request.data.get('password')
        if not password:
            return Response(
                {"password": "Enter your password to confirm account deletion."},
                status=status.HTTP_400_BAD_REQUEST
            )
        if not request.user.check_password(password):
            return Response(
                {"password": "Incorrect password."},
                status=status.HTTP_400_BAD_REQUEST
            )
        request.user.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)