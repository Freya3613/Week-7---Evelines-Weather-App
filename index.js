let apiKey = "bbe402o4bc5ffbaabb00b06ata7b9493";

// ========== Datum und Uhrzeit formatieren ==========
// Macht aus einem Datum z.B. "Saturday 17:40"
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

// ========== Passende Katze wählen ==========
// Regeln von oben nach unten, die erste passende gewinnt
function getCat(temperature, icon, date) {
  let hour = date.getHours();

  if (temperature >= 30) return "hitze";
  if (temperature <= -8) return "frost";
  if (icon.includes("snow")) return "winter";
  if (
    icon.includes("rain") ||
    icon.includes("shower") ||
    icon.includes("thunderstorm")
  )
    return "regen";
  if (icon.includes("mist")) return "nebel";
  if (icon.endsWith("-night") && (hour >= 22 || hour < 6)) return "nacht";

  let month = date.getMonth(); // 0 = Januar
  if (month >= 2 && month <= 4) return "fruehling";
  if (month >= 5 && month <= 7) return "sommer";
  if (month >= 8 && month <= 10) return "herbst";
  return "winter";
}

// ========== Antwort der API anzeigen ==========
function showWeather(response) {
  let data = response.data;

  // Unbekannte Stadt: Die Antwort enthält keine Wetterdaten
  if (!data.temperature) {
    alert("City not found. Please try again.");
    return;
  }

  let date = new Date(data.time * 1000);
  let iconUrl = data.condition.icon_url.replace("http://", "https://");

  document.querySelector("#city").innerHTML = data.city;
  document.querySelector("#time").innerHTML = formatDate(date);
  document.querySelector("#description").innerHTML = data.condition.description;
  document.querySelector("#humidity").innerHTML =
    `${data.temperature.humidity}%`;
  document.querySelector("#wind-speed").innerHTML = `${data.wind.speed} m/s`;
  document.querySelector("#temperature").innerHTML = Math.round(
    data.temperature.current,
  );
  document.querySelector("#icon").innerHTML =
    `<img src="${iconUrl}" alt="${data.condition.description}" />`;

  // Katze nur für Orte in der Schweiz anzeigen
  let catImage = document.querySelector("#weather-cat");

  if (data.country === "Switzerland") {
    let cat = getCat(data.temperature.current, data.condition.icon, date);
    catImage.src = `images/Cat/katze-${cat}.svg`;
    catImage.style.display = "block";
  } else {
    catImage.style.display = "none";
  }
}

// ========== Wetter für eine Stadt abfragen ==========
function searchCity(city) {
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${encodeURIComponent(city)}&key=${apiKey}&units=metric`;
  axios
    .get(apiUrl)
    .then(showWeather)
    .catch((error) => console.error("API-Fehler:", error));
}

// ========== Suchformular abschicken ==========
function handleSearch(event) {
  event.preventDefault(); // verhindert, dass die Seite neu lädt
  searchCity(document.querySelector("#search-input").value.trim());
}

document.querySelector("#search-form").addEventListener("submit", handleSearch);

// Beim Öffnen der Seite gleich Thun anzeigen
searchCity("Thun");
