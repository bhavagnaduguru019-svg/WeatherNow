const weatherData = {

    hyderabad: {
        city: "Hyderabad, India",
        temp: 28,
        condition: "Partly Cloudy",
        feels: 30,
        humidity: 65,
        wind: 12,
        pressure: 1012,
        visibility: 10,
        icon: "fa-cloud-sun"
    },

    mumbai: {
        city: "Mumbai, India",
        temp: 31,
        condition: "Sunny",
        feels: 34,
        humidity: 70,
        wind: 15,
        pressure: 1010,
        visibility: 9,
        icon: "fa-sun"
    },

    delhi: {
        city: "Delhi, India",
        temp: 24,
        condition: "Cloudy",
        feels: 25,
        humidity: 55,
        wind: 10,
        pressure: 1015,
        visibility: 8,
        icon: "fa-cloud"
    },

    bangalore: {
        city: "Bangalore, India",
        temp: 26,
        condition: "Rainy",
        feels: 27,
        humidity: 80,
        wind: 9,
        pressure: 1011,
        visibility: 7,
        icon: "fa-cloud-rain"
    },

    chennai: {
        city: "Chennai, India",
        temp: 32,
        condition: "Sunny",
        feels: 36,
        humidity: 75,
        wind: 14,
        pressure: 1009,
        visibility: 10,
        icon: "fa-sun"
    }

};


// Seven-day forecast sample data

const forecastData = [

    {
        day: "Today",
        icon: "fa-sun",
        condition: "Sunny",
        max: 31,
        min: 23
    },

    {
        day: "Saturday",
        icon: "fa-cloud-sun",
        condition: "Cloudy",
        max: 29,
        min: 22
    },

    {
        day: "Sunday",
        icon: "fa-cloud-rain",
        condition: "Rainy",
        max: 27,
        min: 21
    },

    {
        day: "Monday",
        icon: "fa-cloud",
        condition: "Cloudy",
        max: 28,
        min: 20
    },

    {
        day: "Tuesday",
        icon: "fa-sun",
        condition: "Sunny",
        max: 32,
        min: 24
    },

    {
        day: "Wednesday",
        icon: "fa-cloud-sun",
        condition: "Partly Cloudy",
        max: 30,
        min: 22
    },

    {
        day: "Thursday",
        icon: "fa-cloud-rain",
        condition: "Rainy",
        max: 26,
        min: 20
    }

];


// Display current date

const today = new Date();

document.getElementById("currentDate").textContent =
    today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });


// Function to display weather information

function displayWeather(data) {

    document.getElementById("cityName").textContent = data.city;

    document.getElementById("temperature").textContent = data.temp;

    document.getElementById("condition").textContent = data.condition;

    document.getElementById("feelsLike").textContent = data.feels + "°C";

    document.getElementById("humidity").textContent = data.humidity + "%";

    document.getElementById("wind").textContent = data.wind + " km/h";

    document.getElementById("pressure").textContent = data.pressure + " hPa";

    document.getElementById("visibility").textContent = data.visibility + " km";

    document.querySelector(".weather-icon i").className =
        "fa-solid " + data.icon;

}


// Search functionality

const searchForm = document.getElementById("searchForm");

searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const city = document.getElementById("cityInput")
        .value.trim().toLowerCase();

    if (city === "") {

        alert("Please enter a city name!");

        return;

    }

    if (weatherData[city]) {

        displayWeather(weatherData[city]);

        document.getElementById("cityInput").value = "";

    }

    else {

        alert(
            "Weather data is not available for this city. Try Hyderabad, Mumbai, Delhi, Bangalore or Chennai."
        );

    }

});


// Generate seven-day forecast cards

const forecastGrid = document.getElementById("forecastGrid");

forecastData.forEach(function (item) {

    const card = document.createElement("div");

    card.className = "forecast-card";

    card.innerHTML = `

        <h3 class="forecast-day">${item.day}</h3>

        <div class="forecast-icon">
            <i class="fa-solid ${item.icon}"></i>
        </div>

        <p class="forecast-condition">
            ${item.condition}
        </p>

        <div class="forecast-temp">
            ${item.max}°
            <span>${item.min}°</span>
        </div>

    `;

    forecastGrid.appendChild(card);

});


// Load default city weather

displayWeather(weatherData.hyderabad);