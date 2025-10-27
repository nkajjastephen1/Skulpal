from django.shortcuts import render

# Create your views here.
from django.http import HttpResponse, JsonResponse


def index(request):
    return JsonResponse({"message": "Hello, this is the quizzes API!"})
