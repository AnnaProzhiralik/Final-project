from django.shortcuts import render, redirect
import random

def index(request):
    return render(request, 'index.html')

def login_view(request):
    return render(request, 'login.html')

def request_view(request):
    videos = [
        "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "https://www.youtube.com/embed/3JZ_D3ELwOQ",
        "https://www.youtube.com/embed/L_jWHffIx5E"
    ]
    video_url = random.choice(videos)
    return render(request, 'request.html', {"video_url": video_url})

def articles_view(request):
    return render(request, 'articles.html')