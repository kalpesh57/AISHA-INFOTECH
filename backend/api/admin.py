
from django.contrib import admin
from .models import (
    Service,
    Project,
    Testimonial,
    Blog,
    ContactEnquiry,
)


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


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = (
        "client_name",
        "company",
        "rating",
        "is_featured",
        "is_active",
        "display_order",
        "created_at",
    )

    list_filter = (
        "rating",
        "is_featured",
        "is_active",
        "created_at",
    )

    search_fields = (
        "client_name",
        "designation",
        "company",
        "feedback",
    )

    list_editable = (
        "is_featured",
        "is_active",
        "display_order",
    )

    ordering = ("display_order", "-created_at")

    readonly_fields = (
        "created_at",
        "updated_at",
    )


@admin.register(Blog)
class BlogAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "author",
        "is_published",
        "is_featured",
        "published_at",
        "updated_at",
    )

    list_filter = (
        "is_published",
        "is_featured",
        "created_at",
    )

    search_fields = (
        "title",
        "short_description",
        "content",
        "author",
    )

    prepopulated_fields = {"slug": ("title",)}

    list_editable = (
        "is_published",
        "is_featured",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    ordering = ("-created_at",)

    fieldsets = (
        (
            "Blog Information",
            {
                "fields": (
                    "title",
                    "slug",
                    "short_description",
                    "content",
                    "featured_image",
                    "author",
                )
            },
        ),
        (
            "Publishing Settings",
            {
                "fields": (
                    "is_published",
                    "is_featured",
                    "published_at",
                )
            },
        ),
        (
            "Timestamps",
            {
                "fields": (
                    "created_at",
                    "updated_at",
                )
            },
        ),
    )


@admin.register(ContactEnquiry)
class ContactEnquiryAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "email",
        "phone",
        "service",
        "status",
        "created_at",
    )

    list_filter = (
        "status",
        "service",
        "created_at",
    )

    search_fields = (
        "name",
        "email",
        "phone",
        "subject",
        "message",
    )

    list_editable = ("status",)

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    ordering = ("-created_at",)

    fieldsets = (
        (
            "Customer Information",
            {
                "fields": (
                    "name",
                    "email",
                    "phone",
                )
            },
        ),
        (
            "Enquiry Information",
            {
                "fields": (
                    "service",
                    "subject",
                    "message",
                    "status",
                )
            },
        ),
        (
            "Timestamps",
            {
                "fields": (
                    "created_at",
                    "updated_at",
                )
            },
        ),
    )
