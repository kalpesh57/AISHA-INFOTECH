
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
    services = Service.objects.filter(is_active=True).order_by(
        "display_order",
        "-created_at"
    )

    data = [
        {
            "id": service.id,
            "title": service.title,
            "slug": service.slug,
            "short_description": service.short_description,
            "description": service.description,
            "icon": service.icon,
        }
        for service in services
    ]

    return Response({
        "success": True,
        "count": len(data),
        "services": data,
    })
