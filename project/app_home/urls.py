from django.urls import path, include
from app_home import views
# from app_home.api import get_topic

app_name = "app_topic"
urlpatterns = [
    path('', views.view_home, name='topic_url'),
    path('api/', include('app_home.api.urls')),
]