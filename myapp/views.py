from django.shortcuts import render
from django.http import JsonResponse
from django.http import JsonResponse
from django.shortcuts import render
from django.http import JsonResponse
from .models import MenuItem
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from .models import Order

@csrf_exempt
def save_order(request):

    if request.method == "POST":
        data = json.loads(request.body)

        Order.objects.create(
            item_name=data["item_name"],
            price=data["price"],
            quantity=data["quantity"],
            total=data["total"]
        )

        return JsonResponse({"status": "saved"})

    return JsonResponse({"message": "Send POST request"})


def menu_list(request):
    items = list(MenuItem.objects.values())
    return JsonResponse(items, safe=False)

def frontend(request):
    return render(request, "index.html")

def test_api(request):
    return JsonResponse({})


def hello_api(request):
    data = {
        "message": "Hello from Django backend!"
    }
    return JsonResponse(data)

# Create your views here.
