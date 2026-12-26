let apiKey = "bbe402o4bc5ffbaabb00b06ata7b9493";

function formatDate(date) {
  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  let hours = String(date.getHours()).padStart(2, "0");
  let minutes = String(date.getMinutes()).padStart(2, "0");
  return `${days[date.getDay()]} ${hours}:${minutes}`;
}

function showWeather(response) {
  let data = response.data;

  // Unbekannte Stadt: Die Antwort enthält keine Wetterdaten
  if (!data.temperature) {
    alert("City not found. Please try again.");
    return;
  }

  let iconUrl = data.condition.icon_url.replace("http://", "https://");

  document.querySelector("#city").innerHTML = data.city;
  document.querySelector("#time").innerHTML = formatDate(
    new Date(data.time * 1000),
  );
  document.querySelector("#description").innerHTML = data.condition.description;
  document.querySelector("#humidity").innerHTML =
    `${data.temperature.humidity}%`;
  document.querySelector("#wind-speed").innerHTML = `${data.wind.speed} m/s`;
  document.querySelector("#temperature").innerHTML = Math.round(
    data.temperature.current,
  );
  document.querySelector("#icon").innerHTML =
    `<img src="${iconUrl}" alt="${data.condition.description}" />`;
}

function searchCity(city) {
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${encodeURIComponent(city)}&key=${apiKey}&units=metric`;
  axios
    .get(apiUrl)
    .then(showWeather)
    .catch((error) => console.error("API-Fehler:", error));
}

function handleSearch(event) {
  event.preventDefault();
  searchCity(document.querySelector("#search-input").value.trim());
}

document.querySelector("#search-form").addEventListener("submit", handleSearch);
searchCity("Thun");
