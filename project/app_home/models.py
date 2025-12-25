from django.core.exceptions import ValidationError
import re

from django.db import models
from django.utils.translation import gettext_lazy as _


# Create your models here.

class Topic(models.Model):
    name = models.CharField(
        _("name"),
        max_length=100,
        unique=True,
        blank=False,
        null=False,
    )
    code = models.CharField(
        _("code"),
        max_length=100,
        unique=True,
        blank=True,  # Allow it to be blank in the form
        null=False,
        editable=False,  # Make it non-editable from the admin or forms
    )
    note = models.CharField(
        _("note"),
        max_length=200,
    )
    status = models.BooleanField(
        _("status"),
        default=False
    )
    datetime = models.DateTimeField(
        _("datetime"),
        auto_now=True,
    )

    def __str__(self):
        return self.name

    def clean(self):
        """Override the clean method to automatically update the code field"""
        if self.name:
            # Convert spaces to hyphens, lowercase the name, and remove any special characters
            # Replace spaces with hyphens
            self.code = re.sub(r'\s+', '-', self.name.lower())
            # Remove any non-word characters
            self.code = re.sub(r'[^\w-]', '', self.code)

        # You can raise a validation error if something goes wrong
        if not self.code:
            raise ValidationError("Code is required.")

    def save(self, *args, **kwargs):
        """Override save to ensure clean() is called before saving"""
        self.clean()  # Ensure code is always cleaned
        super().save(*args, **kwargs)
