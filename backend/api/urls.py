
from django.urls import path
from .views import (
    home_api,
    service_list_api,
    service_detail_api,
    project_list_api,
    featured_projects_api,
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
]
