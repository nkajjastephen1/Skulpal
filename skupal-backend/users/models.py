from django.db import models

class UserProfile(models.Model):
    uid = models.CharField(max_length=128, unique=True)  # Firebase UID
    email = models.EmailField()
    role = models.CharField(
        max_length=20,
        choices=[("student", "Student"), ("teacher", "Teacher"), ("admin", "Admin")],
        default="student"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.email} ({self.role})"
