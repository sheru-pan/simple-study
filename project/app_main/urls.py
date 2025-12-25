from django.urls import path, include
from app_main import views

app_name = "app_sub_topic"
urlpatterns = [
    path('', views.view_main, name='sub_topic_default_url'),
    path('<slug:tc>/', views.view_main, name='sub_topic_url'),
    path('api/', include('app_main.api.urls')),
]