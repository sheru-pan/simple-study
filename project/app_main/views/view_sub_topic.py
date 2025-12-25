from django.shortcuts import render
from django.http.response import HttpResponse
from django.shortcuts import get_object_or_404

from app_home.models import Topic

# Create your views here.


def view_main(request, tc="all"):
    get_topic = Topic.objects.filter(code__iexact=tc).first() if tc != "all" else None
    return render(request,
                  "app_main/main_view.html",
                  context={
                      "title": "Sub-Topic",
                      "topic_code": get_topic,
                  })
