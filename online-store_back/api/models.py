from django.db import models

class Category(models.Model):
    name = models.CharField(max_length=255)

    def __str__(self):
        return self.name


class Product(models.Model):
    name = models.CharField(max_length=255)
    price = models.FloatField()
    description = models.TextField()
    count = models.IntegerField()
    is_active = models.BooleanField(default=True)
    likes = models.IntegerField(default=0)        
    image = models.URLField(blank=True, null=True) 
    rating = models.FloatField(default=0.0)    
    image = models.URLField(blank=True, null=True)
    link = models.URLField(blank=True, null=True)     
    category = models.ForeignKey(
        Category,
        on_delete=models.CASCADE,
        related_name='products'
    )

    def __str__(self):
        return self.name