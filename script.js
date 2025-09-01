async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) {
    alert("Please enter a city");
    return;
  }

  const apiKey = "5637b6c73889451c91f182721253108"; // your key
  const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    document.getElementById("weatherResult").style.display = "block";
    document.getElementById("temp").textContent = `${data.current.temp_c}°C`;
    document.getElementById("condition").textContent = data.current.condition.text;
    document.getElementById("feels").textContent = `${data.current.feelslike_c}°C`;
    document.getElementById("humidity").textContent = `${data.current.humidity}%`;
    document.getElementById("wind").textContent = `${data.current.wind_kph} kph`;
    document.getElementById("icon").src = "https:" + data.current.condition.icon;

  } catch (error) {
    alert("City not found 😢");
    console.error(error);
  }
}
