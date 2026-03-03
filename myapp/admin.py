from django.contrib import admin
from .models import MenuItem
from .models import Order

admin.site.register(Order)
admin.site.register(MenuItem)
    