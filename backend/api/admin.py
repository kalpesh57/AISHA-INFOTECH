from django.contrib import admin
from .models import Service, Project


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "slug",
        "is_active",
        "display_order",
        "created_at",
    )

    list_filter = ("is_active", "created_at")

    search_fields = ("title", "short_description", "description")

    prepopulated_fields = {"slug": ("title",)}

    ordering = ("display_order", "-created_at")

    readonly_fields = ("created_at", "updated_at")


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "category",
        "is_featured",
        "is_active",
        "display_order",
        "created_at",
    )

    list_filter = (
        "category",
        "is_featured",
        "is_active",
        "created_at",
    )

    search_fields = (
        "title",
        "short_description",
        "description",
        "technologies",
    )

    prepopulated_fields = {"slug": ("title",)}

    ordering = ("display_order", "-created_at")

    readonly_fields = ("created_at", "updated_at")
