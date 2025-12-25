from django.urls import path, include
from .. import api

# app_name = "app_home"
urlpatterns = [
    path('get-topic/', api.get_topic_data, name='get_topic_url'),
]