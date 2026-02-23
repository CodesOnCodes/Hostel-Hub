from rest_framework import serializers
from django.contrib.auth import get_user_model

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    # We remove the strict 'choice' check at the field level so we can fix the casing ourselves
    role = serializers.CharField(required=False, default='STUDENT')

    class Meta:
        model = User
        fields = ('id', 'first_name', 'last_name', 'email', 'password', 'role')

    def validate_role(self, value):
        # This converts 'student' to 'STUDENT' before Django complains
        return value.upper()

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['email'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
            role=validated_data.get('role', 'STUDENT')
        )
        return user