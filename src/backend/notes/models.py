from django.db import models

# Create your models here.
class Note(models.Model):
    text = models.CharField(max_length=200)
    color = models.CharField(max_length=20, default='white')
    pinned = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.text

    class Meta:
        ordering = ['-created_at']
