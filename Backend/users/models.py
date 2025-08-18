from django.contrib.auth.models import AbstractUser
from django.db import models
from django.core.validators import EmailValidator

class User(AbstractUser):
    # Quitar la restricción única del username
    username = models.CharField(max_length=150,unique=False,)

    email = models.EmailField(unique=True,validators=[EmailValidator()])

    is_email_verified = models.BooleanField(default=False)

    ROLE_CHOICES = (
        ('admin', 'Administrador'),
        ('user', 'Usuario'),
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='user')

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["username"]

    def __str__(self):
        return self.email
