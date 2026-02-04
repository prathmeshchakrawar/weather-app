const searchInput = document.querySelector(".input-container input");
const searchBtn = document.querySelector(".input-container button");

// DOM Elements to update
const tempElement = document.querySelector(".temperature");
const locationElement = document.querySelector(".location");
const timeElement = document.querySelector(".time");
const dayElement = document.querySelector(".day");
const dateElement = document.querySelector(".date");
const iconElement = document.querySelector(".icon img");
const conditionElement = document.querySelector(".condition");

searchBtn.addEventListener("click", () => {
    const location = searchInput.value;
    if (!location) return;

    const API_KEY = "e9b7c27f4760e61764f5ff181368167d";
    // Using units=metric for Celsius
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}&units=metric`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                // OpenWeatherMap returns 404 if city not found
                throw new Error("Weather data not found");
            }
            return response.json();
        })
        .then(data => {
            updateWeatherUI(data);
        })
        .catch(error => {
            console.error("Error fetching weather data:", error);
            alert("Could not fetch weather data. Please check the city name or try again.");
        });

    searchInput.value = "";
});

function updateWeatherUI(data) {
    // OpenWeatherMap data structure mapping
    const temp = data.main.temp;
    const name = data.name;
    const conditionText = data.weather[0].main; // e.g. "Clouds", "Rain"
    const iconCode = data.weather[0].icon;

    // Update basic info
    tempElement.textContent = `${Math.round(temp)}°C`;
    locationElement.textContent = name;

    // Update Icon
    iconElement.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
    conditionElement.textContent = conditionText;

    
    // Get current UTC time in milliseconds
    const nowCtx = new Date();
    const utcTime = nowCtx.getTime() + (nowCtx.getTimezoneOffset() * 60000); // Current UTC time

    
    const targetTime = new Date(utcTime + (data.timezone * 1000));

    // Format time (HH:MM)
    let hours = targetTime.getHours();
    let minutes = targetTime.getMinutes();
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    timeElement.textContent = `${hours}:${minutes}`;

    // Format day
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    dayElement.textContent = days[targetTime.getDay()];

    // Format date (YYYY-MM-DD)
    const year = targetTime.getFullYear();
    let month = targetTime.getMonth() + 1;
    let day = targetTime.getDate();
    month = month < 10 ? '0' + month : month;
    day = day < 10 ? '0' + day : day;
    dateElement.textContent = `${year}-${month}-${day}`;
}


