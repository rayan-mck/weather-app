const weatherCodes = {
  0: "Clear sky ☀️",
  1: "Mainly clear 🌤️",
  2: "Partly cloudy ⛅",
  3: "Overcast ☁️",
  45: "Fog 🌫️",
  48: "Fog 🌫️",
  51: "Drizzle 🌦️",
  53: "Drizzle 🌦️",
  55: "Drizzle 🌦️",
  61: "Rain 🌧️",
  63: "Rain 🌧️",
  65: "Rain 🌧️",
  71: "Snow ❄️",
  73: "Snow ❄️",
  75: "Snow ❄️",
  80: "Rain showers 🌧️",
  81: "Rain showers 🌧️",
  82: "Rain showers 🌧️",
  95: "Thunderstorm ⛈️",
  96: "Thunderstorm ⛈️",
  99: "Thunderstorm ⛈️",
};


async function getWeather(city) {
  // 1. City name → coordinates
  try {
    result.textContent = "Loading..."
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );
    if (!geoRes.ok) {
      throw new Error("Geocoding request failed");
    }
    const geoData = await geoRes.json();

    if (!geoData.results) {
      result.textContent = "City not found";
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // 2. Coordinates → weather
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
    );
    
    
    if (!weatherRes.ok) {
      throw new Error("Weather request failed");
}
    const weatherData = await weatherRes.json();

    const daily = weatherData.daily;
    console.log(daily);
   
    let forecastHTML = "";

    for (let i = 0; i < 5; i++) {
      const dayCode = daily.weather_code[i]
      const dayDescription = weatherCodes[dayCode] || "Unknown";

      forecastHTML += `
     <div class="day">
    <p>${new Date(daily.time[i]).toLocaleDateString("en-US", { weekday: "long" })}</p>
    <p>${dayDescription}</p>
    <p>Max: ${daily.temperature_2m_max[i]}°C</p>
    <p>Min: ${daily.temperature_2m_min[i]}°C</p>
    
      </div>
`;
    }

    const current = weatherData.current;
    const code = current.weather_code;
    const description = weatherCodes[code] || "Unknown";
    result.innerHTML = `
    <h2>${name}, ${country}</h2>
    <p>${description}</p>
    <p>Temperature: ${current.temperature_2m}°C</p>
    <p>Wind: ${current.wind_speed_10m} km/h</p>
    <h3>5-Day Forecast</h3>
    <div class="forecast">${forecastHTML}</div>   
  `;
  }

  catch (error) {
    console.error(error);
    result.textContent = "Something went wrong !!"
  }
}




// 1. Get the elements from the page
const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const result = document.getElementById("result");

// 2. Listen for the form being submitted (button click or Enter)

form.addEventListener("submit", (event) => {


  event.preventDefault();

  // stop the page from reloading
  const city = cityInput.value.trim();
  if (city === "") {
    result.textContent = "Please enter a city name"
    return
  }

  getWeather(city);
});


