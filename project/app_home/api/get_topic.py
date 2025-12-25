from django.db.models import Q
from django.http.response import JsonResponse, HttpResponse
from app_home.models import Topic

# def get_topic_data(request):
#     return HttpResponse('Working')


def get_topic_data(request):
    if request.method == "POST":
        draw = request.POST.get("draw", 1)
        # Use 'start' for offset, as per standard DataTables
        start = int(request.POST.get("start", 0))
        length = int(request.POST.get("length", 10))
        search_value = request.POST.get("search[value]", "")

        # Base queryset
        queryset = Topic.objects.all()
        records_total = queryset.count()

        # Apply search filter if search_value is provided
        if search_value:
            queryset = queryset.filter(
                Q(name__icontains=search_value) |
                Q(note__icontains=search_value)
            )

        records_filtered = queryset.count()

        # Apply pagination
        queryset_page = queryset[start:start + length]

        # Prepare data
        data = list(
            queryset_page.values("id", "name", "code", "note", "datetime")
        )

        return JsonResponse({
            "data": data,
            "draw": draw,
            "recordsFiltered": records_filtered,
            "recordsTotal": records_total,
        }, status=200)
