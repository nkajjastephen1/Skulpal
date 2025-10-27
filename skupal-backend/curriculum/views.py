from django.shortcuts import render

# Create your views here.
from django.http import JsonResponse

def subjects(request):
    return JsonResponse({"message": "Curriculum subjects endpoint working!"})
