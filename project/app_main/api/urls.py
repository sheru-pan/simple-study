from django.urls import path, include
from .. import api

# app_name = "app_home"
urlpatterns = [
    path('get-sub-topic/', api.get_sub_topic_data, name='get_sub_topic_url'),
]