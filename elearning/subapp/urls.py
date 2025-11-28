from django.urls import path
from .views import Userview,Sendotpview,Verifyotp

urlpatterns = [
    path('',Userview.as_view()),
    path('sendotp/',Sendotpview.as_view(),name="send_otp"),
    path('verifyotp/',Verifyotp.as_view(),name="verify-otp")
    
   
]

