from django import template
from django.conf import settings
from django.utils import translation
from django.utils.safestring import mark_safe

register = template.Library()


@register.simple_tag(name="x_html_title")
def html_title(*parts: tuple[str]):
    parts = [part.strip().title() for part in (list(reversed(parts)) + ['Study']) if part]
    return ' | '.join(parts)
