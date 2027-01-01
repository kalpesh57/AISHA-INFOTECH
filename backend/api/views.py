
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.pagination import PageNumberPagination
from .models import (
    Service,
    Project,
    Testimonial,
    Blog,
    ContactEnquiry,
)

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
@api_view(["GET"])
def testimonial_list_api(request):
    testimonials = Testimonial.objects.filter(
        is_active=True
    ).order_by("display_order", "-created_at")

    paginator = PageNumberPagination()
    paginator.page_size = 10

    page = paginator.paginate_queryset(testimonials, request)

    data = [
        {
            "id": testimonial.id,
            "client_name": testimonial.client_name,
            "designation": testimonial.designation,
            "company": testimonial.company,
            "feedback": testimonial.feedback,
            "rating": testimonial.rating,
        }
        for testimonial in page
    ]

    return paginator.get_paginated_response(data)


@api_view(["GET"])
def featured_testimonials_api(request):
    testimonials = Testimonial.objects.filter(
        is_active=True,
        is_featured=True
    ).order_by("display_order", "-created_at")[:6]

    data = [
        {
            "id": testimonial.id,
            "client_name": testimonial.client_name,
            "designation": testimonial.designation,
            "company": testimonial.company,
            "feedback": testimonial.feedback,
            "rating": testimonial.rating,
        }
        for testimonial in testimonials
    ]

    return Response({
        "success": True,
        "count": len(data),
        "testimonials": data,
    })


# Blog List API
@api_view(["GET"])
def blog_list_api(request):
    blogs = Blog.objects.filter(
        is_published=True
    ).order_by("-published_at", "-created_at")

    paginator = PageNumberPagination()
    paginated_blogs = paginator.paginate_queryset(
        blogs,
        request,
        view=None,
    )

    data = []

    for blog in paginated_blogs:
        data.append({
            "id": blog.id,
            "title": blog.title,
            "slug": blog.slug,
            "short_description": blog.short_description,
            "content": blog.content,
            "featured_image": (
                request.build_absolute_uri(blog.featured_image.url)
                if blog.featured_image
                else None
            ),
            "author": blog.author,
            "published_at": blog.published_at,
        })

    return paginator.get_paginated_response({
        "success": True,
        "blogs": data,
    })


# Featured Blog API
@api_view(["GET"])
def featured_blogs_api(request):
    blogs = Blog.objects.filter(
        is_published=True,
        is_featured=True,
    ).order_by("-published_at", "-created_at")[:3]

    data = []

    for blog in blogs:
        data.append({
            "id": blog.id,
            "title": blog.title,
            "slug": blog.slug,
            "short_description": blog.short_description,
            "featured_image": (
                request.build_absolute_uri(blog.featured_image.url)
                if blog.featured_image
                else None
            ),
            "author": blog.author,
            "published_at": blog.published_at,
        })

    return Response({
        "success": True,
        "count": len(data),
        "blogs": data,
    })

# Blog Detail API
@api_view(["GET"])
def blog_detail_api(request, slug):
    blog = Blog.objects.filter(
        slug=slug,
        is_published=True,
    ).first()

    if blog is None:
        return Response(
            {
                "success": False,
                "message": "Blog not found.",
            },
            status=404,
        )

    data = {
        "id": blog.id,
        "title": blog.title,
        "slug": blog.slug,
        "short_description": blog.short_description,
        "content": blog.content,
        "featured_image": (
            request.build_absolute_uri(blog.featured_image.url)
            if blog.featured_image
            else None
        ),
        "author": blog.author,
        "is_featured": blog.is_featured,
        "published_at": blog.published_at,
    }

    return Response({
        "success": True,
        "blog": data,
    })

# Contact Enquiry API
@api_view(["POST"])
def contact_enquiry_api(request):
    name = request.data.get("name", "").strip()
    email = request.data.get("email", "").strip()
    phone = request.data.get("phone", "").strip()
    service = request.data.get("service", "").strip()
    subject = request.data.get("subject", "").strip()
    message = request.data.get("message", "").strip()

    if not name or not email or not message:
        return Response(
            {
                "success": False,
                "message": "Name, email and message are required.",
            },
            status=400,
        )

    if len(name) > 150 or len(email) > 254:
        return Response(
            {
                "success": False,
                "message": "Name or email is too long.",
            },
            status=400,
        )

    if len(phone) > 20 or len(service) > 150 or len(subject) > 200:
        return Response(
            {
                "success": False,
                "message": "One or more fields exceed the allowed length.",
            },
            status=400,
        )

    enquiry = ContactEnquiry.objects.create(
        name=name,
        email=email,
        phone=phone,
        service=service,
        subject=subject,
        message=message,
    )

    return Response(
        {
            "success": True,
            "message": "Your enquiry has been submitted successfully.",
            "enquiry_id": enquiry.id,
        },
        status=201,
    )
