from rest_framework import viewsets
from .serializers import NoteSerializer
from .models import Note


# Create your views here.
class NoteViewSet(viewsets.ModelViewSet):
    queryset = Note.objects.all().order_by("-pinned", "-created_at")
    serializer_class = NoteSerializer
