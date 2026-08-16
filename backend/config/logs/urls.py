from django.urls import path
from .views import DoctorReportView, ReportSummaryView, SeizureLogEditView, SeizureLogListCreateView, ContextLogEditView, ContextLogListCreateView

urlpatterns = [
    path('seizure/', SeizureLogListCreateView.as_view(), name='seizurelog_list_create'),
    path('seizure/<int:pk>/', SeizureLogEditView.as_view(), name='seizurelog_edit'),
    path('context/', ContextLogListCreateView.as_view(), name='contextlog_list_create'),
    path('context/<int:pk>/', ContextLogEditView.as_view(), name='contextlog_edit'),
    path('report/', DoctorReportView.as_view(), name='doctor_report'),
    path('report/summary/', ReportSummaryView.as_view(), name='report_summary'),
]