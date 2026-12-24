async function getWeather(city) {
  // 1. City name → coordinates
  try {
    result.textContent = "Loading..."
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );
    geoRes.ok
    const geoData = await geoRes.json();

    if (!geoData.results) {
      result.textContent = "City not found";
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // 2. Coordinates → weather
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m`
    );
    geoRes.ok
    const weatherData = await weatherRes.json();

    const current = weatherData.current;
    result.innerHTML = `
    <h2>${name}, ${country}</h2>
    <p>Temperature: ${current.temperature_2m}°C</p>
    <p>Wind: ${current.wind_speed_10m} km/h</p>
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
  if(city === ""){
   result.textContent = "Please enter a city name"
   return
  }
  
  getWeather(city);
});
