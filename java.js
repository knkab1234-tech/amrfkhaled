function getWeather() {

  let city = document.getElementById("cityInput").value;

  if(city === ""){
    alert("Please enter a city name");
    return;
  }

  // بيانات وهمية للتجربة
  document.getElementById("cityName").innerHTML = city;

  let temp = Math.floor(Math.random() * 15) + 20;
  document.getElementById("temperature").innerHTML = temp + "°C";

  let weatherTypes = ["Sunny ☀", "Cloudy ☁", "Rainy 🌧", "Windy 🌪"];
  let randomWeather =
    weatherTypes[Math.floor(Math.random() * weatherTypes.length)];

  document.getElementById("description").innerHTML = randomWeather;
}