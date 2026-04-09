from django.contrib import admin
from django.urls import path
from django.contrib.auth import views as auth_views
from . import views 

urlpatterns = [
    path('admin/', admin.site.urls),

    # Главная страница
    path('', views.index, name='home'),

    # Страница регистрации
    path('signup/', views.signup, name='signup'),

    # Маршрут для выхода
    path('logout/', auth_views.LogoutView.as_view(next_page='home'), name='logout'),
path('login/', views.user_login, name='login'),
]

