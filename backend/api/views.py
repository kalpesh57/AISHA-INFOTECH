
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.pagination import PageNumberPagination

from .models import Service, Project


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
        return Response({
            "success": False,
            "message": "Service not found."
        }, status=404)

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


def get_project_data(project, request):
    image_url = None

    if project.image:
        image_url = request.build_absolute_uri(project.image.url)

    return {
        "id": project.id,
        "title": project.title,
        "slug": project.slug,
        "category": project.category,
        "category_label": project.get_category_display(),
        "short_description": project.short_description,
        "description": project.description,
        "image": image_url,
        "technologies": project.technologies,
        "project_url": project.project_url,
        "is_featured": project.is_featured,
        "display_order": project.display_order,
    }


@api_view(["GET"])
def project_list_api(request):
    projects = Project.objects.filter(
        is_active=True
    ).order_by("display_order", "-created_at")

    paginator = PageNumberPagination()
    paginator.page_size = 10

    page = paginator.paginate_queryset(projects, request)

    data = [
        get_project_data(project, request)
        for project in page
    ]

    return paginator.get_paginated_response(data)


@api_view(["GET"])
def featured_projects_api(request):
    projects = Project.objects.filter(
        is_active=True,
        is_featured=True
    ).order_by("display_order", "-created_at")[:6]

    data = [
        get_project_data(project, request)
        for project in projects
    ]

    return Response({
        "success": True,
        "count": len(data),
        "projects": data,
    })
