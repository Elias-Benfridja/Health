from django.shortcuts import render
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status, views
from django.utils import timezone
from .services import predict_risk

# Create your views here.

class Risk(views.APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        result = predict_risk(request.user, timezone.now().date())
        return Response(result, status=status.HTTP_200_OK)