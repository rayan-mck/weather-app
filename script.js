async function getWeather(city) {
  // 1. City name → coordinates
  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
  );
  const geoData = await geoRes.json();

  if (!geoData.results) {
    console.log("City not found");
    return;
  }

  const { latitude, longitude, name, country } = geoData.results[0];

  // 2. Coordinates → weather
  const weatherRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m`
  );
  const weatherData = await weatherRes.json();

  console.log(name, country, weatherData.current);
}

getWeather("Riyadh");