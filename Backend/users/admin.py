from django.contrib import admin
from .models import User
from django.contrib.auth.admin import UserAdmin

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    # Campos que quieres mostrar en la tabla del admin
    list_display = ('username', 'email', 'is_email_verified', 'role', 'is_staff', 'is_active')
    search_fields = ('username', 'email')
    list_filter = ('is_email_verified', 'role', 'is_staff', 'is_active')