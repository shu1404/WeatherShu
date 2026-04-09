from django.shortcuts import render, redirect
from django.contrib.auth import login, authenticate, login as auth_login
from django.contrib import messages
from .forms import SignupForm


def index(request):
    return render(request, 'products/index.html')


def signup(request):
    if request.method == 'POST':
        form = SignupForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)
            return redirect('home')
        else:
            return render(request, 'products/index.html', {'form': form})
    else:
        form = SignupForm()
    return render(request, 'products/index.html', {'form': form})


def user_login(request):
    if request.method == 'POST':
        email = request.POST.get('email')
        password = request.POST.get('password')

        # ВАЖНО: передаем email в параметр username!
        user = authenticate(request, username=email, password=password)

        if user is not None:
            auth_login(request, user)
            return redirect('home')  # Убедись, что в urls.py есть name='home'
        else:
            messages.error(request, "Неверный email или пароль.")
            return redirect('home')

    return redirect('home')