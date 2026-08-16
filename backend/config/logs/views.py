from django.shortcuts import render
from django.db import IntegrityError
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import ValidationError
from .serializers import SeizureLogSerializer, ContextLogSerializer
from .models import SeizureLog, ContextLog
from datetime import datetime
from django.http import HttpResponse
from rest_framework import views
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from .reports import generate_doctor_report_csv, build_doctor_report

# Create your views here.

class SeizureLogListCreateView(generics.ListCreateAPIView):
    serializer_class = SeizureLogSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return SeizureLog.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        return serializer.save(user=self.request.user)
    
class ContextLogListCreateView(generics.ListCreateAPIView):
    serializer_class = ContextLogSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return ContextLog.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        try:
            return serializer.save(user=self.request.user)
        except IntegrityError:
            raise ValidationError(
                {"date": "You already have a daily log for this date. Edit the existing entry instead."}
            )
    
class SeizureLogEditView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = SeizureLogSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return SeizureLog.objects.filter(user=self.request.user)
    
class ContextLogEditView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ContextLogSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return ContextLog.objects.filter(user=self.request.user)
    


class DoctorReportView(views.APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        start_str = request.query_params.get('start')
        end_str = request.query_params.get('end')

        if not start_str or not end_str:
            return Response(
                {"error": "Both 'start' and 'end' query parameters are required (format: YYYY-MM-DD)."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            start_date = datetime.strptime(start_str, "%Y-%m-%d").date()
            end_date = datetime.strptime(end_str, "%Y-%m-%d").date()
        except ValueError:
            return Response(
                {"error": "Invalid date format. Use YYYY-MM-DD."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if start_date > end_date:
            return Response(
                {"error": "'start' must be before or equal to 'end'."},
                status=status.HTTP_400_BAD_REQUEST
            )

        csv_content = generate_doctor_report_csv(request.user, start_date, end_date)

        response = HttpResponse(csv_content, content_type='text/csv')
        filename = f"seizure_report_{start_date}_{end_date}.csv"
        response['Content-Disposition'] = f'attachment; filename="{filename}"'
        return response


class ReportSummaryView(views.APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        start_str = request.query_params.get('start')
        end_str = request.query_params.get('end')

        if not start_str or not end_str:
            return Response(
                {"error": "Both 'start' and 'end' query parameters are required (format: YYYY-MM-DD)."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            start_date = datetime.strptime(start_str, "%Y-%m-%d").date()
            end_date = datetime.strptime(end_str, "%Y-%m-%d").date()
        except ValueError:
            return Response(
                {"error": "Invalid date format. Use YYYY-MM-DD."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if start_date > end_date:
            return Response(
                {"error": "'start' must be before or equal to 'end'."},
                status=status.HTTP_400_BAD_REQUEST
            )

        report = build_doctor_report(request.user, start_date, end_date)
        return Response(report["summary"], status=status.HTTP_200_OK)