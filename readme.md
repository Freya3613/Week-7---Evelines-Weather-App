# Eveline's Weather App 🌦️🐱

Weather app built during the **SheCodes Plus** course (Week 7 – Vanilla Weather Search).
A cheeky cartoon cat in the middle of the app shows the weather and the season at a glance.

🔗 **Live demo:** https://evelines-weather-app.netlify.app/
📁 **Source code:** https://github.com/Freya3613/Week-7---Evelines-Weather-App

---

## Progress

- [x] Setup
- [x] Design
- [ ] HTML
- [ ] CSS
- [ ] Search engine (Basic JavaScript)
- [ ] API Integration
- [ ] Forecast
- [ ] Weather cat (dynamic image)

---

## Project Setup

1. Created a local project folder and opened it in VS Code
2. Created a repository on GitHub (**must be public** so Netlify can access it)
3. Added `index.html` with an `<h1>` heading and a `<footer>`
4. Pushed the first version to GitHub
5. Created a new site on Netlify and connected it to the GitHub repository (Netlify ↔ GitHub)
6. Gave the website a custom name on Netlify
7. Added credits to the footer in `index.html`:
   - *Coded by* Eveline Gloor → link to my GitHub profile
   - *open-sourced on GitHub* → link to this repository
   - *hosted on Netlify* → link to the Netlify site

> Every push to `main` is automatically redeployed by Netlify.

---

## Design

### Inspiration

- Searched online for "weather application" designs – many are made by professional designers and hard to build at this stage
- Google Weather as a simple, clear reference
- The SheCodes demo weather app as the main reference for the layout
- Wireframing options: pen and paper, Figma

Goal: **keep it simple**, but give the app its own personality.

### How the concept evolved

| Draft | Idea | Why I moved on |
|---|---|---|
| 1 | Full-screen landscape of Eiger, Mönch and Jungfrau (traced from my own photo), sky and meadow change with the weather | Beautiful, but the Bernese Alps would also show for Paris or Tokyo, text readability changes with every background, and a large inline SVG makes the code complex |
| 2 | A bouquet of flowers that changes with weather and season | Did not match the glossy 3D style of the weather icons |
| 3 ✅ | **A cartoon cat in a soft clay / glossy look** that matches the weather icons | Works for every city in the world, small image, fun to look at |

🔗 Interactive drafts: [Cat (final)](https://claude.ai/artifact/3XZK4DnZTQdeDwqjRTSbEL) · [Alps (draft 1)](https://claude.ai/artifact/3wLAGMTvL9tgCLFCu6vAib)

### Colour palette

Background and accents from [Color Hunt](https://colorhunt.co/palette/1c0c5b3d2c8d916bbfc996cc):

| Colour | Hex | Use |
|---|---|---|
| Midnight violet | `#1C0C5B` | Page background (top) |
| Deep violet | `#3D2C8D` | Page background (bottom), card |
| Lavender | `#916BBF` | Buttons, accents |
| Soft pink | `#C996CC` | Highlights, temperatures, links |

### Layout (like the SheCodes app, plus a cat)

```
┌─────────────────────────────────────────────┐
│ [ Enter a city…              ] [ Search ]   │
├─────────────────────────────────────────────┤
│ Thun            │   🐱 weather   │ ☀️ 24 °C │
│ Saturday 15:20  │      cat       │          │
│ Humidity, Wind  │                │          │
├─────────────────────────────────────────────┤
│  Sun   Mon   Tue   Wed   Thu   (5 days)     │
├─────────────────────────────────────────────┤
│ Coded by … · GitHub · Netlify               │
└─────────────────────────────────────────────┘
```

- **Left:** city, date/time, description, humidity, wind
- **Middle:** the weather cat
- **Right:** weather icon and current temperature
- **Below:** 5-day forecast and footer
- On mobile the cat moves below city and temperature

---

## The weather cats 🐱

A round, cream-coloured cat with orange tabby stripes, big shiny eyes and pink cheeks.
Style: soft clay / glossy look with light from the top left, matching the 3D weather icons.

| Image | Motif | When | What it looks like |
|---|---|---|---|
| `katze-fruehling` | Spring | March – May | Happy, flower on its ear, butterfly |
| `katze-sommer` | Summer | June – August, below 30 °C | Sunglasses with pink frame, mouth open with joy |
| `katze-hitze` | Heat | 30 °C and above | Tired eyes, tongue out, sweat drops, melting ice cream |
| `katze-regen` | Rain | rain, shower, thunderstorm | Holds a striped umbrella over its shoulder |
| `katze-nebel` | Fog | mist / fog | Pink knitted scarf, fog around the paws, glowing lantern |
| `katze-herbst` | Autumn | September – November | Striped knitted scarf, leaf on its head, falling leaves |
| `katze-winter` | Winter | snow, or December – February | Knitted beanie with pompom and snow, scarf |
| `katze-frost` | Frost | −8 °C and colder | Wrapped in a quilted blanket, hot chocolate, icicles on its ears |
| `katze-nacht` | Night | icon ends with `-night` | Curled up asleep on a cushion, nightcap with stars and moons |

All cats are available as **SVG** (for the website) and **PNG** with transparent background (for docs).
Planned location in the project: `images/katze-….svg`

### How the app picks the cat

The rules are checked from top to bottom – the first match wins:

1. Temperature **30 °C or more** → Heat
2. Temperature **−8 °C or less** → Frost
3. Condition contains `snow` → Winter
4. Condition contains `rain`, `shower` or `thunderstorm` → Rain
5. Condition contains `mist` or `fog` → Fog
6. Icon ends with `-night` → Night
7. Otherwise by month → Spring, Summer, Autumn or Winter

```js
function getCat(temperature, icon) {
  if (temperature >= 30) return "hitze";
  if (temperature <= -8) return "frost";
  if (icon.includes("snow")) return "winter";
  if (icon.includes("rain") || icon.includes("shower") || icon.includes("thunderstorm")) return "regen";
  if (icon.includes("mist") || icon.includes("fog")) return "nebel";
  if (icon.endsWith("-night")) return "nacht";
  let month = new Date().getMonth(); // 0 = January
  if (month >= 2 && month <= 4) return "fruehling";
  if (month >= 5 && month <= 7) return "sommer";
  if (month >= 8 && month <= 10) return "herbst";
  return "winter";
}

// after the API response:
let catImage = document.querySelector("#weather-cat");
catImage.src = `images/katze-${getCat(temperature, icon)}.svg`;
```

> The condition names (`clear-sky-day`, `rain-night`, `mist-day`, …) still need to be checked against the real API response in the API lesson (`console.log(response.data)`).

---

## Challenges to keep in mind

- **Mapping:** the API knows more weather conditions than there are cats → a default is needed
- **Day / night:** use the `-day` / `-night` part of the API icon, not the local time of my computer (Tokyo can be at night while it is day in Thun)
- **Seasons:** based on the month; this is a simplification (in the southern hemisphere the seasons are reversed)
- **Testing:** I cannot wait for snow 😉 → test with cities that have different weather or with a temporary test value
- **Plan:** build the app exactly like the SheCodes lessons first, add the cat as the last step
