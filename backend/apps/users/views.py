from rest_framework import generics, status, serializers # Added serializers here
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .serializers import UserSerializer

# 1. Fixed Login Logic
class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        # We make the username field NOT required so we can handle email instead
        self.fields[self.username_field].required = False
        self.fields['email'] = serializers.CharField(required=False)

    def validate(self, attrs):
        # DEBUG: Let's see what is actually coming in
        print(f"--- Login Attempt Data: {attrs} ---")
        
        # Check if they sent 'email' instead of 'username'
        identifier = attrs.get("email") or attrs.get("username")
        if identifier:
            attrs[self.username_field] = identifier
        
        try:
            data = super().validate(attrs)
        except Exception as e:
            print(f"--- Login Validation Failed: {e} ---")
            raise e

        data['role'] = self.user.role.lower()
        data['user'] = {
            "id": self.user.id,
            "email": self.user.email,
            "role": self.user.role.lower(),
            "first_name": self.user.first_name,
            "last_name": self.user.last_name
        }
        return data

class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer

# 2. Signup View
class RegisterView(generics.CreateAPIView):
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            refresh = RefreshToken.for_user(user)
            
            return Response({
                "user": UserSerializer(user).data,
                "tokens": {
                    "refresh": str(refresh),
                    "access": str(refresh.access_token),
                }
            }, status=status.HTTP_201_CREATED)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)