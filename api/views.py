from rest_framework import generics, viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated
from .models import Note
from .serializers import NoteSerializer, UserSerializer
from django.contrib.auth.models import User
from .permissions import IsOwner

class UserRegistrationView(generics.CreateAPIView):
    """
    API view for user registration. Allows any user to create a new account.
    """
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny] # No authentication required to register

class NoteViewSet(viewsets.ModelViewSet):
    """
    API viewset for notes. Handles CRUD operations for notes.
    """
    serializer_class = NoteSerializer
    permission_classes = [IsAuthenticated, IsOwner] # Must be authenticated and the owner of the note

    def get_queryset(self):
        """
        This view should return a list of all the notes
        for the currently authenticated user.
        """
        return Note.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        """
        Assign the current user as the owner of the new note.
        """
        serializer.save(owner=self.request.user)
