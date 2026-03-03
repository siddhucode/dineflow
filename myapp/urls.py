from django.urls import path
from .views import test_api, frontend, menu_list, save_order

urlpatterns = [
    path('api/test/', test_api),
    path('', frontend),
    path('api/menu/', menu_list),
    path('api/order/', save_order),
]
