from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import NoteViewSet, UserRegistrationView

router = DefaultRouter()
router.register(r'notes', NoteViewSet, basename='note')

urlpatterns = [
    path('register/', UserRegistrationView.as_view(), name='register'),
    path('', include(router.urls)),
]
