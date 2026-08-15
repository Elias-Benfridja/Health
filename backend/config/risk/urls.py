from django.urls import path
from .views import Risk

urlpatterns = [
    path('', Risk.as_view(), name="risk")
]
