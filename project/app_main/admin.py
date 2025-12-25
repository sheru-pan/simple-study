from django.contrib import admin
from app_main.models import SubTopic

# Register your models here.


@admin.register(SubTopic)
class SubTopic_Admin(admin.ModelAdmin):
    list_per_page = 20
    # admin.site.site_header = "Simple Study"
    # admin.site.site_title = "Study"
    # admin.site.index_title = "Admin Dashboard"
    ordering = ['id']
    search_fields = ['id', 'question', 'answer']
    list_display = ['id', 'topic_id', 'option', 'question', 'answer', 'note']
