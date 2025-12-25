from django.shortcuts import render
from django.http.response import HttpResponse

# Create your views here.

def view_home(request):
    return render(request, 
                  'app_home/home_view.html',
                  context={
                   'title': 'Topic',
                  })
