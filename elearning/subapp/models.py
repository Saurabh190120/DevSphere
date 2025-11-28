from django.db import models
from django.utils import timezone
from datetime import timedelta
# Create your models here.
class User_signup(models.Model):
    name=models.CharField(max_length=50)
    email=models.EmailField( max_length=254)
    mobile=models.IntegerField()
    password=models.CharField( max_length=50)
    def __str__(self):
        return self.email
class Otp_verify(models.Model):
    user=models.ForeignKey(User_signup, on_delete=models.CASCADE)
    otp=models.CharField(max_length=6)
    create_at=models.DateTimeField(auto_now_add=True)
    valid_untill=models.DateTimeField(default=lambda:timezone.now()+timedelta(minutes=5))
    def is_valid(self):
        return timezone.now()<self.valid_untill

    
