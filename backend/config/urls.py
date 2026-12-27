from django.contrib import admin
from django.urls import path, include

admin.site.site_header = "AISHA INFOTECH Administration"
admin.site.site_title = "AISHA INFOTECH Admin Portal"
admin.site.index_title = "Welcome to AISHA INFOTECH Dashboard"

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
]