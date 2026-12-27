
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Service


@api_view(["GET"])
def home_api(request):
    return Response({
        "success": True,
        "message": "Welcome to AISHA INFOTECH API",
        "status": "Backend Connected Successfully"
    })


@api_view(["GET"])
def service_list_api(request):
    services = Service.objects.filter(
        is_active=True
    ).order_by("display_order", "-created_at")

    from rest_framework.pagination import PageNumberPagination

    paginator = PageNumberPagination()
    paginator.page_size = 10

    page = paginator.paginate_queryset(services, request)

    data = [
        {
            "id": service.id,
            "title": service.title,
            "slug": service.slug,
            "short_description": service.short_description,
            "description": service.description,
            "icon": service.icon,
        }
        for service in page
    ]

    return paginator.get_paginated_response(data)

@api_view(["GET"])
def service_detail_api(request, slug):
    try:
        service = Service.objects.get(
            slug=slug,
            is_active=True
        )
    except Service.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Service not found."
            },
            status=404
        )

    data = {
        "id": service.id,
        "title": service.title,
        "slug": service.slug,
        "short_description": service.short_description,
        "description": service.description,
        "icon": service.icon,
    }

    return Response({
        "success": True,
        "service": data
    })
