from django.db import models

# Create your models here.

class Subject(models.Model):
    name = models.CharField(max_length=100)
    class_level = models.CharField(max_length=10)  # e.g., S1, S2

class Topic(models.Model):
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    name = models.CharField(max_length=200)

class Lesson(models.Model):
    topic = models.ForeignKey(Topic, on_delete=models.CASCADE)
    title = models.CharField(max_length=200)
    content = models.TextField()
    video_url = models.URLField(blank=True, null=True)
