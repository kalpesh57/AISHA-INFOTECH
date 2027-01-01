
from django.urls import path
from .views import (
    home_api,
    service_list_api,
    service_detail_api,
    project_list_api,
    featured_projects_api,
    testimonial_list_api,
    featured_testimonials_api,
    blog_list_api,
    featured_blogs_api,
    blog_detail_api,
    contact_enquiry_api,
)

urlpatterns = [
    path("", home_api, name="home_api"),

    path("services/", service_list_api, name="service_list_api"),
    path(
        "services/<slug:slug>/",
        service_detail_api,
        name="service_detail_api",
    ),

    path("projects/", project_list_api, name="project_list_api"),
    path(
        "projects/featured/",
        featured_projects_api,
        name="featured_projects_api",
    ),
    path(
    "testimonials/",
    testimonial_list_api,
    name="testimonial_list_api",
    ),
    path(
        "testimonials/featured/",
        featured_testimonials_api,
        name="featured_testimonials_api",
    ),

    path("blogs/", blog_list_api, name="blog_list_api"),
    path(
        "blogs/featured/",
        featured_blogs_api,
        name="featured_blogs_api",
    ),
    path(
    "blogs/<slug:slug>/",
    blog_detail_api,
    name="blog_detail_api",
    ),
    path(
    "contact/",
    contact_enquiry_api,
    name="contact_enquiry_api",
    ),
]

