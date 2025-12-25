from django.db import models
from django.utils.translation import gettext_lazy as _
from app_home.models import Topic

# Create your models here.


class Category(models.TextChoices):
    ENGLISH_TO_HINDI = 'ETH', 'English to Hindi'
    HINDI_TO_ENGLISH = 'HTE', 'Hindi to English'
    SAME = 'SAM', 'Same'
    QUESTION_AND_ANSWER = 'QAA', 'Question and Answer'
    DO_IT_YOURSELF = 'DIY', 'Do it yourself'
    SHORT_FORM = 'SHORT', 'Short Form to Full Form'


class SubTopic(models.Model):
    topic_id = models.ForeignKey(
        Topic,
        on_delete=models.CASCADE,
        related_name='Topic'
    )
    question = models.CharField(
        _('question'),
        max_length=500,
        unique=True,
        blank=False,
        # null=False,
    )
    answer = models.CharField(
        _('answer'),
        max_length=500,
        blank=True,
        null=False,
    )
    note = models.CharField(
        _('Note'),
        max_length=200,
        blank=True,
        null=False,
    )
    option = models.CharField(
        _('Option'),
        max_length=5,
        choices=Category.choices,
        default=Category.DO_IT_YOURSELF)
    datetime = models.DateTimeField(
        _("datetime"),
        auto_now=True,
    )

    def __str__(self):
        return self.question
