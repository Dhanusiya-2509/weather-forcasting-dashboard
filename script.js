/*=============================
        API KEY
=============================*/

// Replace with your OpenWeatherMap API Key
const API_KEY = "YOUR_API_KEY";

/*=============================
      DOM ELEMENTS
=============================*/

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const loader = document.getElementById("loader");
const weatherBox = document.getElementById("weatherBox");
const error = document.getElementById("error");

/*=============================
      SEARCH EVENTS
=============================*/

searchBtn.addEventListener("click", () => {

    getWeather();

});

cityInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {

        getWeather();

    }

});

/*=============================
      GET WEATHER
=============================*/

async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {

        alert("Please enter a city name.");

        return;

    }

    loader.classList.remove("hidden");
    weatherBox.classList.add("hidden");
    error.classList.add("hidden");

    try {

        const response = await fetch(

            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

        );

        if (!response.ok) {

            throw new Error("City not found");

        }

        const data = await response.json();

        displayWeather(data);

    }

    catch (err) {

        loader.classList.add("hidden");

        error.classList.remove("hidden");

    }

}

/*=============================
      DISPLAY WEATHER
=============================*/

function displayWeather(data) {

    loader.classList.add("hidden");

    weatherBox.classList.remove("hidden");

    error.classList.add("hidden");

    /*--------------------------
        Basic Details
    ---------------------------*/

    document.getElementById("city").textContent =
        data.name;

    document.getElementById("country").textContent =
        data.sys.country;

    document.getElementById("temp").textContent =
        Math.round(data.main.temp);

    document.getElementById("description").textContent =
        data.weather[0].description;

    document.getElementById("feelsLike").textContent =
        Math.round(data.main.feels_like) + " °C";

    document.getElementById("humidity").textContent =
        data.main.humidity + " %";

    document.getElementById("pressure").textContent =
        data.main.pressure + " hPa";
            /*--------------------------
        Wind
    ---------------------------*/

    document.getElementById("wind").textContent =
        data.wind.speed + " m/s";

    /*--------------------------
        Visibility
    ---------------------------*/

    document.getElementById("visibility").textContent =
        (data.visibility / 1000).toFixed(1) + " km";

    /*--------------------------
        Weather Icon
    ---------------------------*/

    const iconCode = data.weather[0].icon;

    document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

    /*--------------------------
        Timezone
    ---------------------------*/

    const timezoneHours = data.timezone / 3600;

    document.getElementById("timezone").textContent =
        "UTC " + (timezoneHours >= 0 ? "+" : "") + timezoneHours;

    /*--------------------------
        Sunrise
    ---------------------------*/

    const sunrise = new Date(data.sys.sunrise * 1000);

    document.getElementById("sunrise").textContent =
        sunrise.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

    /*--------------------------
        Sunset
    ---------------------------*/

    const sunset = new Date(data.sys.sunset * 1000);

    document.getElementById("sunset").textContent =
        sunset.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

    /*--------------------------
        Current Date
    ---------------------------*/

    const today = new Date();

    document.getElementById("date").textContent =
        today.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    /*--------------------------
        Current Time
    ---------------------------*/

    document.getElementById("time").textContent =
        today.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

}

/*=============================
      DEFAULT CITY
=============================*/

window.onload = () => {

    cityInput.value = "Chennai";

    getWeather();

};