from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('login/', views.login_view, name='login'),
    path('request/', views.request_view, name='request'),
    path('articles/', views.articles_view, name='articles'),
]