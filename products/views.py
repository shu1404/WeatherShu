from django.shortcuts import render


def index(request):
    return render(request,'products/index.html')
# Create your views here.
from django.shortcuts import render, redirect
from django.contrib.auth import login
from .forms import SignupForm

def signup(request):
    if request.method == 'POST':
        form = SignupForm(request.POST)
        if form.is_valid():
            user = form.save(commit=False)
            user.set_password(form.cleaned_data['password1'])
            user.save()
            login(request, user)
            return redirect('home')  # перенаправление после успешной регистрации
    else:
        form = SignupForm()
    return render(request, 'signup.html', {'form': form})