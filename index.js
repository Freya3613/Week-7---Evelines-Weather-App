let apiKey = "bbe402o4bc5ffbaabb00b06ata7b9493";

// ========== Datum und Uhrzeit formatieren ==========
// Macht aus einem Datum z.B. "Monday 12:19 p.m."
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
  let hours = date.getHours();
  let minutes = String(date.getMinutes()).padStart(2, "0");
  let ampm = hours >= 12 ? "p.m." : "a.m.";
  hours = hours % 12 || 12; // 0 Uhr wird zu 12, 13 Uhr zu 1
  return `${days[date.getDay()]} ${hours}:${minutes} ${ampm}`;
}

// Kurzer Wochentag für die Vorhersage, z.B. "Tue"
function formatDay(timestamp) {
  let days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return days[new Date(timestamp * 1000).getDay()];
}

// Datum für die Vorhersage, z.B. "29.12."
function formatForecastDate(timestamp) {
  let date = new Date(timestamp * 1000);
  let day = String(date.getDate()).padStart(2, "0");
  let month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}.${month}.`;
}

// ========== Passende Katze wählen ==========
// Funktioniert weltweit: Ortszeit, Halbkugel und Tropen werden berücksichtigt
function getCat(temperature, icon, timestamp, latitude, longitude) {
  // Ortszeit der Stadt ungefähr aus dem Längengrad: 15° = 1 Stunde
  let localDate = new Date((timestamp + (longitude / 15) * 3600) * 1000);
  let hour = localDate.getUTCHours();
  let month = localDate.getUTCMonth(); // 0 = Januar

  // 1. Extremtemperaturen und Niederschlag gelten überall gleich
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

  // 2. Schlafen nur, wenn es dunkel ist UND vor Ort zwischen 22 und 6 Uhr
  if (icon.endsWith("-night") && (hour >= 22 || hour < 6)) return "nacht";

  // 3. Tropen (nahe am Äquator): keine echten Jahreszeiten, die Temperatur entscheidet
  if (Math.abs(latitude) < 23.5) {
    return temperature >= 20 ? "sommer" : "fruehling";
  }

  // 4. Südhalbkugel: Jahreszeiten um 6 Monate verschoben
  if (latitude < 0) {
    month = (month + 6) % 12;
  }

  // 5. Jahreszeit nach Monat
  if (month >= 2 && month <= 4) return "fruehling";
  if (month >= 5 && month <= 7) return "sommer";
  if (month >= 8 && month <= 10) return "herbst";
  return "winter";
}

// ========== Eigenes Wettericon wählen ==========
// Zuerst die genauere Beschreibung prüfen, dann den Icon-Namen der API
function getWeatherIcon(icon, description) {
  if (
    description.includes("thunderstorm") &&
    (description.includes("rain") || description.includes("drizzle"))
  ) {
    return "images/Weather/thunder-rain.png";
  }
  if (description.includes("thunderstorm")) {
    return "images/Weather/thunder.png";
  }
  if (
    description.includes("sleet") ||
    (description.includes("snow") && description.includes("rain"))
  ) {
    return "images/Weather/sleet.png";
  }
  if (description.includes("drizzle") || description.includes("light rain")) {
    return "images/Weather/drizzle.png";
  }
  if (description.includes("heavy") && description.includes("rain")) {
    return "images/Weather/heavy-rain.png";
  }

  let icons = {
    "clear-sky-day": "sun",
    "clear-sky-night": "moon",
    "few-clouds-day": "sun-clouds",
    "few-clouds-night": "clouds",
    "scattered-clouds-day": "clouds",
    "scattered-clouds-night": "clouds",
    "broken-clouds-day": "clouds",
    "broken-clouds-night": "clouds",
    "shower-rain-day": "sun-rain",
    "shower-rain-night": "heavy-rain",
    "rain-day": "heavy-rain",
    "rain-night": "heavy-rain",
    "thunderstorm-day": "thunder",
    "thunderstorm-night": "thunder",
    "snow-day": "snow",
    "snow-night": "snow",
    "mist-day": "clouds",
    "mist-night": "clouds",
  };

  let name = icons[icon] || "clouds"; // falls die API etwas Unbekanntes liefert
  return `images/Weather/${name}.png`;
}

// ========== Aktuelles Wetter anzeigen ==========
function showWeather(response) {
  let data = response.data;

  // Unbekannte Stadt: Die Antwort enthält keine Wetterdaten
  if (!data.temperature) {
    alert("City not found. Please try again.");
    return;
  }

  let description = data.condition.description;

  document.querySelector("#city").innerHTML = data.city;
  document.querySelector("#time").innerHTML = formatDate(
    new Date(data.time * 1000),
  );
  document.querySelector("#description").innerHTML = description;
  document.querySelector("#humidity").innerHTML =
    `${data.temperature.humidity}%`;
  document.querySelector("#wind-speed").innerHTML = `${data.wind.speed} m/s`;
  document.querySelector("#temperature").innerHTML = Math.round(
    data.temperature.current,
  );
  document.querySelector("#icon").innerHTML =
    `<img src="${getWeatherIcon(data.condition.icon, description)}" alt="${description}" class="weather-icon" />`;

  // Katze für jede Stadt der Welt
  let cat = getCat(
    data.temperature.current,
    data.condition.icon,
    data.time,
    data.coordinates.latitude,
    data.coordinates.longitude,
  );
  document.querySelector("#weather-cat").src = `images/Cat/katze-${cat}.svg`;

  // Vorhersage für die gleiche Stadt laden
  getForecast(data.city);
}

// ========== Vorhersage anzeigen ==========
// Zeigt die nächsten 5 Tage (Tag 0 = heute wird übersprungen)
function showForecast(response) {
  let forecastHtml = "";

  response.data.daily.forEach(function (day, index) {
    if (index > 0 && index < 6) {
      forecastHtml += `
        <div class="forecast-day">
          <div class="forecast-weekday">${formatDay(day.time)}</div>
          <div class="forecast-date">${formatForecastDate(day.time)}</div>
          <img src="${getWeatherIcon(day.condition.icon, day.condition.description)}" alt="${day.condition.description}" class="forecast-icon" />
          <div class="forecast-temperatures">
            <span class="forecast-max">${Math.round(day.temperature.maximum)}°</span>
            <span class="forecast-min">${Math.round(day.temperature.minimum)}°</span>
          </div>
        </div>`;
    }
  });

  document.querySelector("#forecast").innerHTML = forecastHtml;
}

// ========== API-Abfragen ==========
function searchCity(city) {
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${encodeURIComponent(city)}&key=${apiKey}&units=metric`;
  axios
    .get(apiUrl)
    .then(showWeather)
    .catch((error) => console.error("API-Fehler:", error));
}

function getForecast(city) {
  let apiUrl = `https://api.shecodes.io/weather/v1/forecast?query=${encodeURIComponent(city)}&key=${apiKey}&units=metric`;
  axios
    .get(apiUrl)
    .then(showForecast)
    .catch((error) => console.error("Forecast-Fehler:", error));
}

// ========== Suchformular abschicken ==========
function handleSearch(event) {
  event.preventDefault(); // verhindert, dass die Seite neu lädt
  searchCity(document.querySelector("#search-input").value.trim());
}

document.querySelector("#search-form").addEventListener("submit", handleSearch);

// Beim Öffnen der Seite gleich Thun anzeigen
searchCity("Thun");
