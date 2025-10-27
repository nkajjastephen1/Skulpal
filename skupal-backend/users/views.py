from django.shortcuts import render

# Create your views here.
from django.http import JsonResponse

def profile(request):
    return JsonResponse({"message": "User profile endpoint working!"})
