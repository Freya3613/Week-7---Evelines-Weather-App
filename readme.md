# Eveline's Weather App 🌦️

Weather app built during the **SheCodes Plus** course (Week 7 – Vanilla Weather Search).

🔗 **Live demo:** <https://evelines-weather-app.netlify.app/>
📁 **Source code:** https://github.com/Freya3613/Week-7---Evelines-Weather-App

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

### Design draft

Background: the Bernese Alps (Eiger, Mönch, Jungfrau) as seen from Thun,
traced from my own photo and drawn as SVG. The meadow and sky change
with the weather: sunny, cloudy, rain, snow, alpenglow and night.

![Design preview – six weather variants](docs/design preview/design-preview.png)

🔗 Interactive draft: https://claude.ai/artifact/3wLAGMTvL9tgCLFCu6vAib

**Layout (portrait, mobile first)**
- Search field for the city at the top
- Current weather: city, temperature, date/time, humidity, wind, description
- 5-day forecast panel at the bottom
- Footer with credits (GitHub, Netlify)

**How the weather switch works**
- Each weather is a CSS class on the SVG (`.scene.sun`, `.scene.rain`, …)
- The class only changes CSS variables (colours) and shows/hides layers (sun, moon, rain, snow)
- Later, JavaScript will set the class based on the API response
