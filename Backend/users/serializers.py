from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password

User = get_user_model()

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True,required=True,validators=[validate_password])
    password2 = serializers.CharField(write_only=True, required=True)

    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'password', 'password2', 'role')
        extra_kwargs = {'email': {'required': True},'username': {'required': True}}

    def validate(self, attrs):
        # Confirmar que las contraseñas coinciden
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({"password": "Las contraseñas no coinciden"})

        # Validar email único
        if User.objects.filter(email=attrs['email']).exists():
            raise serializers.ValidationError({"email": "Este correo ya está registrado"})
        
        return attrs

    def create(self, validated_data):
        validated_data.pop('password2')  # eliminar confirmación
        password = validated_data.pop('password')
        
        # Crear usuario correctamente con contraseña encriptada
        user = User(**validated_data)
        user.set_password(password)
        user.save()
        
        return user
