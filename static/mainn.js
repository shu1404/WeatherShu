  const navbarMenu = document.querySelector(".navbar .links");
  const hamburgerBtn = document.querySelector(".hamburger-btn");
  const hideMenuBtn = navbarMenu ? navbarMenu.querySelector(".close-btn") : null;
  const showPopupBtn = document.querySelector(".login-btn"); // Может быть null, если вы вошли
  const formPopup = document.querySelector(".form-popup");
  const hidePopupBtn = formPopup ? formPopup.querySelector(".close-btn") : null;
  const signupLoginLink = formPopup ? formPopup.querySelectorAll(".bottom-link a") : [];

  // Показ меню мобильной версии
  if (hamburgerBtn && navbarMenu) {
      hamburgerBtn.addEventListener("click", () => {
          navbarMenu.classList.toggle("show-menu");
      });
  }

  // Скрытие меню мобильной версии
  if (hideMenuBtn && hamburgerBtn) {
      hideMenuBtn.addEventListener("click", () => hamburgerBtn.click());
  }

  // ПОКАЗ окна логина (только если кнопка есть)
  if (showPopupBtn && formPopup) {
      showPopupBtn.addEventListener("click", () => {
          document.body.classList.toggle("show-popup");
      });
  }

  // СКРЫТИЕ окна логина
  if (hidePopupBtn) {
      hidePopupBtn.addEventListener("click", () => {
          document.body.classList.remove("show-popup");
      });
  }

  // Переключение между Login и Signup
  signupLoginLink.forEach(link => {
      link.addEventListener("click", (e) => {
          e.preventDefault();
          formPopup.classList[link.id === 'signup-link' ? 'add' : 'remove']("show-signup");
      });
  });
  const apiKey = "e38c87fcce19b48ed8ae0fcb1d75db64";

  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=`;

  const searchInput = document.querySelector(".search-box input");

  const searchButton = document.querySelector(".search-box button");

  const weatherIcon = document.querySelector(".weather-image i");

  const weather = document.querySelector(".weather");

  const errorText = document.querySelector(".error");

  async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status === 404) {
      errorText.style.display = "block";
      weather.style.display = "none";
    } else {
      const data = await response.json();
      console.log(data);

      document.querySelector(".city").innerHTML = data.name;
      document.querySelector(".temp").innerHTML =
        Math.round(data.main.temp) + "&#8451";
      document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
      document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

      if (data.weather[0].main == "Clear") {
        weatherIcon.className = "fa-solid fa-sun";
      } else if (data.weather[0].main == "Rain") {
        weatherIcon.className = "fa-solid fa-cloud-rain";
      } else if (data.weather[0].main == "Mist") {
        weatherIcon.className = "fa-solid fa-cloud-mist";
      } else if (data.weather[0].main == "Drizzle") {
        weatherIcon.className = "fa-solid fa-cloud-drizzle";
      }

      weather.style.display = "block";
      errorText.style.display = "none";
    }
  }

  searchButton.addEventListener("click", () => {
    checkWeather(searchInput.value);
    searchInput.value = "";
  });

  searchInput.addEventListener("keydown", (event) => {
    if (event.keyCode === 13) {
      checkWeather(searchInput.value);
      searchInput.value = "";
    }
  });
window.addEventListener("DOMContentLoaded", () => {
    // Ищем <p> ТОЛЬКО внутри блока с классом error-msg (который мы добавили в HTML)
    const loginError = document.querySelector(".form-box.login .error-msg p");
    const signupError = document.querySelector(".form-box.signup .error-msg p");

    if (loginError && loginError.innerText.trim() !== "") {
        document.body.classList.add("show-popup");
    } 
    else if (signupError && signupError.innerText.trim() !== "") {
        document.body.classList.add("show-popup");
        const popup = document.querySelector(".form-popup");
        if (popup) popup.classList.add("show-signup");
    }
});