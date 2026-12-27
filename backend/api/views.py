from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(['GET'])
def home_api(request):
    return Response({
        "success": True,
        "message": "Welcome to AISHA INFOTECH API",
        "status": "Backend Connected Successfully"
    })