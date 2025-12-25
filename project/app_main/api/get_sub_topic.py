from django.db.models import Q
from django.http.response import JsonResponse, HttpResponse
from app_main.models import SubTopic

# def get_sub_topic_data(request):
#     return HttpResponse('Working')


def get_sub_topic_data(request):
    if request.method == "POST":
        topic_id = request.POST.get("code", "all")
        draw = request.POST.get("draw", 1)
        # Use 'start' for offset, as per standard DataTables
        start = int(request.POST.get("start", 0))
        length = int(request.POST.get("length", 10))
        search_value = request.POST.get("search[value]", "")

        # Base queryset
        queryset = SubTopic.objects.all() if topic_id == "all" else SubTopic.objects.filter(topic_id=topic_id)
        records_total = queryset.count()

        # Apply search filter if search_value is provided
        if search_value:
            queryset = queryset.filter(
                Q(option__icontains=search_value) |
                Q(answer__icontains=search_value) |
                Q(question__icontains=search_value)
            )

        records_filtered = queryset.count()

        # Apply pagination
        queryset_page = queryset[start:start + length]

        # Prepare data
        # data = list(
        #     queryset_page.values('id', 'topic_id', 'title', 'option', 'explain',
        #                          'suggest', 'note')
        # )

        data = []
        for sub_topic in queryset_page:
            data.append({
                'id': sub_topic.id,
                'topic_id': sub_topic.topic_id.name,  # Returning the related Topic ID
                # Get the human-readable label for 'option'
                'option': sub_topic.option,
                'option_label': sub_topic.get_option_display(),
                'question': sub_topic.question,
                'answer': sub_topic.answer,
                'note': sub_topic.note,
            })

        return JsonResponse({
            "data": data,
            "draw": draw,
            "recordsFiltered": records_filtered,
            "recordsTotal": records_total,
        }, status=200)
