# Eveline's Weather App 🌦️🐱

Weather app built during the **SheCodes Plus** course (Week 7 – Vanilla Weather Search).
A cartoon cat next to the current weather shows the weather and the season at a glance – for every city in the world.

🔗 **Live demo:** https://evelines-weather-app.netlify.app/
📁 **Source code:** https://github.com/Freya3613/Week-7---Evelines-Weather-App

---

## Features

- 🔍 Search for any city (SheCodes Weather API)
- 🌡️ Current temperature, weather description, humidity and wind speed
- 🕐 Date and time with a.m. / p.m.
- 🖼️ Own glossy 3D weather icons instead of the default API icons
- 🐱 Weather cat with 9 motifs, depending on weather, temperature, season and local time
- 📅 5-day forecast as glossy tiles (weekday, date, icon, day | night temperature)
- 📱 Optimised for mobile
- ⚠️ Message when a city cannot be found

All values come from the API – no fake data.

---

## Progress

- [x] Setup
- [x] Design
- [x] HTML
- [x] CSS
- [x] Search engine
- [x] API integration
- [x] Forecast
- [x] Weather cat
- [x] Mobile layout

---

## Project Setup

1. Created a local project folder and opened it in VS Code
2. Created a repository on GitHub (**must be public** so Netlify can access it)
3. Added `index.html` with an `<h1>` heading and a `<footer>`
4. Pushed the first version to GitHub
5. Created a new site on Netlify and connected it to the GitHub repository (Netlify ↔ GitHub)
6. Gave the website a custom name on Netlify
7. Added credits to the footer: GitHub profile, repository and Netlify site

> Every push to `main` is automatically redeployed by Netlify.

### File structure

```
Week-7---Evelines-Weather-App/
├── index.html        ← structure
├── styles.css        ← design
├── index.js          ← logic (API, cat, icons, forecast)
├── images/
│   ├── Cat/          ← 9 weather cats (SVG)
│   └── Weather/      ← own weather icons (PNG)
├── docs/             ← images for the documentation
├── readme.md
└── netlify.toml
```

Rules: `index.html`, `styles.css` and `index.js` in the main folder, everything the website shows in `images/`, no spaces in file names, and the code must use exactly the same capitalisation as the files (Netlify is case-sensitive).

---

## Design

### How the concept evolved

| Draft | Idea | Why I moved on |
|---|---|---|
| 1 | Full-screen landscape of Eiger, Mönch and Jungfrau (traced from my own photo), sky and meadow change with the weather | Beautiful, but the Bernese Alps would also show for Paris or Tokyo, readability changes with every background, and a large inline SVG makes the code complex |
| 2 | A bouquet of flowers that changes with weather and season | Did not match the glossy 3D style of the weather icons |
| 3 ✅ | **A cartoon cat in a soft clay / glossy look** that matches the weather icons | Works for every city, small image, gives the app its own personality |

### Colour palette

| Name | Hex | Use |
|---|---|---|
| Navy dark | `#141B33` | App card (gradient) |
| Navy | `#1C2747` | |
| Indigo dark | `#2E2470` | App card (gradient) |
| Indigo | `#3D2D8E` | Page background, search field |
| Violet | `#6449A8` | Page background |
| Orchid | `#9B50AB` | Page background, button, field border |
| Yellow | `#DCB22F` | Highlights, max temperature, links |

- **Page:** gradient indigo → violet → orchid
- **App card:** dark, slightly transparent gradient with a fine light border and a soft shadow
- **Font:** [Quicksand](https://fonts.google.com/specimen/Quicksand) – round and soft, matching the clay style

### Layout

```
┌──────────────────────────────────────────────────┐
│ [ Enter a city – the cat shows you the weather ] [Search] │
├──────────────────────────────────────────────────┤
│ New York           ☁️ (large)     7°C     🐱     │
│ Monday 12:22 p.m.  Moderate Rain                 │
│ Humidity, Wind                                   │
├──────────────────────────────────────────────────┤
│ [Tue]  [Wed]  [Thu]  [Fri]  [Sat]                │
│ 29.12. 30.12. 31.12. 01.01. 02.01.               │
│  ☁️     ❄️     ☀️     🌧️     ☁️                   │
│ 10°|4° 5°|-1° …                                  │
├──────────────────────────────────────────────────┤
│ Coded by … · GitHub · Netlify                    │
└──────────────────────────────────────────────────┘
```

On mobile (below 600 px) the city moves to the top, with icon, temperature and cat in one row below, and the forecast tiles get smaller.

---

## The weather cats 🐱

A round, cream-coloured cat with orange tabby stripes, big shiny eyes and pink cheeks, in a soft clay / glossy look.

| File | Motif | What it looks like |
|---|---|---|
| `katze-fruehling.svg` | Spring | Happy, flower on its ear, butterfly |
| `katze-sommer.svg` | Summer | Sunglasses with pink frame |
| `katze-hitze.svg` | Heat | Tired, tongue out, sweat drops, melting ice cream |
| `katze-regen.svg` | Rain | Holds an umbrella over its shoulder |
| `katze-nebel.svg` | Fog | Knitted scarf, fog around the paws, lantern |
| `katze-herbst.svg` | Autumn | Striped scarf, falling leaves |
| `katze-winter.svg` | Winter | Beanie with pompom and snow, scarf |
| `katze-frost.svg` | Frost | Quilted blanket, hot chocolate, icicles |
| `katze-nacht.svg` | Night | Curled up asleep on a cushion, nightcap |

### How the app picks the cat (`getCat` in `index.js`)

The rules are checked from top to bottom – the first match wins:

1. Temperature **30 °C or more** → Heat
2. Temperature **−8 °C or less** → Frost
3. Condition contains `snow` → Winter
4. Condition contains `rain`, `shower` or `thunderstorm` → Rain
5. Condition contains `mist` → Fog
6. It is dark (icon ends with `-night`) **and** between 22:00 and 06:00 local time → Night
7. **Tropics** (latitude between −23.5° and 23.5°): no real seasons → 20 °C or more = Summer, otherwise Spring
8. **Southern hemisphere**: seasons shifted by 6 months
9. Otherwise by month → Spring (Mar–May), Summer (Jun–Aug), Autumn (Sep–Nov), Winter (Dec–Feb)

**Local time of the city:** the API does not return a time zone, so the local hour is estimated from the longitude (15° ≈ 1 hour). This is accurate to about one hour – good enough for the cat.

---

## Weather icons (`getWeatherIcon` in `index.js`)

Own glossy icons in `images/Weather/`. The function first checks the **description** (more precise) and then the **icon name** of the API:

| Icon file | Used for |
|---|---|
| `thunder-rain.png` | thunderstorm with rain or drizzle |
| `thunder.png` | thunderstorm |
| `sleet.png` | sleet, snow and rain |
| `drizzle.png` | drizzle, light rain |
| `heavy-rain.png` | heavy rain, rain, night showers |
| `sun-rain.png` | showers during the day |
| `snow.png` | snow |
| `sun.png` | clear sky (day) |
| `moon.png` | clear sky (night) |
| `sun-clouds.png` | few clouds (day) |
| `clouds.png` | clouds, mist, and default for unknown values |

---

## Lessons learned

- **Paths:** they are always read from `index.html`. Wrong folder names or capital letters break images and styles – on Netlify even when it works locally.
- **Hidden file extensions on Windows** can turn `clouds.png` into `clouds.png.png`.
- **Missing `<script>` tags** = no JavaScript at all, and no error in the console. The Network tab shows which files are really loaded.
- **Developer tools (F12):** Console for errors, Network for missing files, device toolbar (Ctrl+Shift+M) to test the mobile view.
