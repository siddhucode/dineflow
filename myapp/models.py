from django.db import models

class MenuItem(models.Model):
    name = models.CharField(max_length=100)
    price = models.IntegerField()
    category = models.CharField(max_length=50)
    image = models.CharField(max_length=200)

    def __str__(self):
        return self.name

class Order(models.Model):
    item_name = models.CharField(max_length=100)
    price = models.IntegerField()
    quantity = models.IntegerField()
    total = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.item_name
