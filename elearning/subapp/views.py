from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import User_signup,Otp_verify
from .serializers import UserSignupSerializers
from .utils import create_otp,send_otp_email
class Userview(APIView):
    def get(self,request):
        user_data=User_signup.objects.all()
        serializer=UserSignupSerializers(user_data,many=True)
        return Response(serializer.data,status=status.HTTP_200_OK)
    def post(self,request):
        serializer=UserSignupSerializers(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data,status=status.HTTP_201_CREATED)
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)

    def put(self, request, id=None):
        try:
            user = User_signup.objects.get(id=id)
        except User_signup.DoesNotExist:
            return Response(
                {"error": "User not found"},
                status=status.HTTP_404_NOT_FOUND
            )
        
        serializer = UserSignupSerializers(user, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    def delete(self, request, id):
        try:
            user = User_signup.objects.get(id=id)
        except User_signup.DoesNotExist:
            return Response(
                {"error": "User not found"},
                status=status.HTTP_404_NOT_FOUND
            )
        
        user.delete()
        return Response(
            {"message": "User deleted successfully"},
            status=status.HTTP_204_NO_CONTENT
        )

class Sendotpview(APIView):
    def post(self,request):
        email=request.data.get("email")
        if not email:
            return Response({"error":"Email is required"},status=status.HTTP_400_BAD_REQUEST)
        user,created=User_signup.objects.get_or_create(email=email)
        otp=create_otp(user)
        send_otp_email(user,otp)
        Otp_verify.objects.create(user=user,otp=otp)
        return Response({"message":"otp send successfuly","email":email},status=status.HTTP_200_OK)

class Verifyotp(APIView):
    def post(self,request):
        email=request.data.get("email")
        otp=request.data.get("otp")
        try:
            user=User_signup.objects.get(email=email)
            otp_obj=Otp_verify.objects.filter(user=user,otp=otp).latest('create_at')
            if otp_obj.is_valid():
                return Response({"message":"verify"},status=status.HTTP_200_OK)
            else:
                return Response({"message":"otp expired"},status=status.HTTP_400_BAD_REQUEST)
        except User_signup.DoesNotExist:
            return Response({"error":"email not found"},status=status.HTTP_400_BAD_REQUEST)
        except otp_obj.DoesNotExist:
            return Response({"error":"otp not found"},status=status.HTTP_400_BAD_REQUEST)
        



        

        