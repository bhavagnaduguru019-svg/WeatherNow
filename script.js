// Weather data stored in Celsius

const sampleWeather = {
    current: {
        city: "Hyderabad",
        date: "2026-12-24",
        temperature: 32,
        feelsLike: 34,
        condition: "sunny",
        humidity: 45,
        wind: 12,
        pressure: 1012,
        visibility: 10
    },

    daily: [
    { date: "2026-12-27", condition: "sunny", max: 33, min: 24 },
    { date: "2026-12-28", condition: "cloudy", max: 29, min: 22 },
    { date: "2026-12-29", condition: "rain", max: 26, min: 20 },
    { date: "2026-12-30", condition: "sunny", max: 34, min: 25 },
    { date: "2026-12-31", condition: "cloudy", max: 30, min: 23 },
    { date: "2027-01-01", condition: "rain", max: 27, min: 21 },
    { date: "2027-01-02", condition: "sunny", max: 32, min: 24 }
]
};


// Current temperature unit

let unit = "C";


// Convert Celsius to Fahrenheit

function toFahrenheit(celsius) {
    return Math.round((celsius * 9 / 5) + 32);
}


// Display temperature according to selected unit

function displayTemperature(celsius) {

    if (unit === "F") {
        return toFahrenheit(celsius) + "°F";
    }

    return Math.round(celsius) + "°C";
}


// Get weather emoji

function getWeatherEmoji(condition) {

    const weatherEmojis = {
        sunny: "☀️",
        cloudy: "☁️",
        rain: "🌧️",
        rainy: "🌧️",
        partlycloudy: "⛅",
        snow: "❄️",
        storm: "⛈️"
    };

    return weatherEmojis[condition.toLowerCase()] || "🌤️";
}


// Change background based on weather condition

function changeBackground(condition) {

    document.body.classList.remove("sunny", "cloudy", "rainy");

    const weather = condition.toLowerCase();

    if (weather === "sunny") {
        document.body.classList.add("sunny");
    }

    else if (weather === "cloudy") {
        document.body.classList.add("cloudy");
    }

    else if (weather === "rain" || weather === "rainy") {
        document.body.classList.add("rainy");
    }

}


// Render current weather

function renderCurrent(data) {

    document.getElementById("cityName").textContent = data.city;

    document.getElementById("currentDate").textContent =
        new Date(data.date + "T00:00:00").toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    document.getElementById("temperature").textContent =
        displayTemperature(data.temperature);

    document.getElementById("feelsLike").textContent =
        "Feels like " + displayTemperature(data.feelsLike);

    document.getElementById("condition").textContent =
        data.condition.charAt(0).toUpperCase() + data.condition.slice(1);

    document.getElementById("weatherIcon").textContent =
        getWeatherEmoji(data.condition);

    document.getElementById("humidity").textContent =
        data.humidity + "%";

    document.getElementById("wind").textContent =
        data.wind + " km/h";

    document.getElementById("pressure").textContent =
        data.pressure + " hPa";

    document.getElementById("visibility").textContent =
        data.visibility + " km";

    // Change background based on current weather

    changeBackground(data.condition);

}


// Render seven-day forecast

function renderForecast(days) {

    const forecastGrid = document.getElementById("forecastGrid");

    forecastGrid.innerHTML = "";

    days.forEach(function(day) {

        const weekday = new Date(day.date + "T00:00:00")
            .toLocaleDateString("en-IN", {
                weekday: "short"
            });

        const card = document.createElement("div");

        card.className = "forecast-card";

        card.innerHTML = `
            <h3>${weekday}</h3>

            <div class="forecast-icon">
                ${getWeatherEmoji(day.condition)}
            </div>

            <p>${day.condition.charAt(0).toUpperCase() + day.condition.slice(1)}</p>

            <p class="forecast-temp">
                ${displayTemperature(day.max)}
            </p>

            <p>
                ${displayTemperature(day.min)}
            </p>
        `;

        forecastGrid.appendChild(card);

    });

}


// Render complete dashboard

function renderDashboard() {

    renderCurrent(sampleWeather.current);

    renderForecast(sampleWeather.daily);

}


// Celsius/Fahrenheit toggle

const unitToggle = document.getElementById("unitToggle");

unitToggle.addEventListener("click", function() {

    if (unit === "C") {

        unit = "F";

        unitToggle.textContent = "Switch to °C";

    } else {

        unit = "C";

        unitToggle.textContent = "Switch to °F";

    }

    renderDashboard();

});


// Search city

const searchForm = document.getElementById("searchForm");

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const cityInput = document.getElementById("cityInput");

    const cityName = cityInput.value.trim();

    const searchMessage = document.getElementById("searchMessage");

    if (cityName === "") {

        searchMessage.textContent = "Please enter a city name.";

        cityInput.focus();

        return;
    }

    searchMessage.textContent = "";

    // Update city name using sample data

    sampleWeather.current.city = cityName;

    renderDashboard();

    cityInput.value = "";

});


// Display dashboard when page loads

renderDashboard();