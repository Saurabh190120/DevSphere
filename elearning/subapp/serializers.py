from rest_framework import serializers
from .models import User_signup

class UserSignupSerializers(serializers.ModelSerializer):
    class Meta:
        model=User_signup
        fields=['id','name','email','mobile','password']