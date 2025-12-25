from django.contrib import admin
from .models import Topic

# Register your models here.


# @admin.register(Topic)
# class AdminTopic(admin.ModelAdmin):
#     list_display = ['id', 'name', 'code', 'note', 'status', 'datetime']



@admin.register(Topic)
class Topic_Admin(admin.ModelAdmin):
    list_per_page = 20
    admin.site.site_header = "Simple Study"
    admin.site.site_title = "Study"
    admin.site.index_title = "Admin Dashboard"
    ordering = ['id']
    search_fields = ['id', 'name', 'code', 'note']
    list_display = ['id', 'name', 'code', 'note', 'status']
