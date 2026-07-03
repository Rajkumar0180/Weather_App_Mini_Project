# 🌤️ Weather Now — Real-Time Weather App

A beginner-friendly weather app built with **HTML, CSS, and JavaScript** that fetches
live weather data and updates the UI dynamically.

## ✅ Topics Covered
- Fetching data from a weather API (`fetch` + `async/await`)
- Updating the UI dynamically based on API responses
- Styling with CSS (glassmorphism, gradients, animations) for a sleek design
- Handling user input for city search (button click + Enter key)

## 🔌 API Used
This project uses the **[Open-Meteo API](https://open-meteo.com/)** — it's completely
free and requires **no API key or sign-up**, which makes it perfect for learning.

1. **Geocoding API** — converts the city name you type into latitude/longitude
   `https://geocoding-api.open-meteo.com/v1/search?name=CITY`
2. **Forecast API** — fetches current temperature, humidity, wind speed, and
   weather condition for those coordinates
   `https://api.open-meteo.com/v1/forecast?latitude=..&longitude=..&current=...`

> 💡 Want to use OpenWeatherMap instead? Just swap out the two fetch URLs in
> `script.js` with OpenWeatherMap's endpoints and add your API key — the rest
> of the app (UI updates, search handling) works the same way.

## 📁 Project Structure
```
weather-app/
├── index.html    # Page structure & layout
├── style.css     # Styling (gradients, glass card, responsive design)
├── script.js     # API calls + dynamic DOM updates
└── README.md     # This file
```

## 🚀 How to Run
1. Unzip the folder.
2. Open `index.html` directly in your browser (double-click it), OR
3. Serve it locally for best results:
   ```bash
   npx serve .
   # or
   python3 -m http.server 8000
   ```
4. Type a city name (e.g. `Hyderabad`, `London`, `Tokyo`) and hit **Enter**
   or click the search button.

## 🧠 How It Works (Beginner Notes)
- `script.js` first calls the **geocoding API** to turn the city name into
  coordinates (`latitude`, `longitude`).
- It then calls the **forecast API** with those coordinates to get the
  current weather.
- The weather code returned by the API (a number like `0`, `61`, `95`) is
  mapped to a human-readable label and emoji icon using the `WEATHER_CODES`
  object.
- The DOM elements (temperature, humidity, wind, condition, icon) are updated
  using `textContent`, so the page never needs to reload.
- Three UI states are handled: **loading** (spinner), **error** (invalid
  city), and **weather** (successful result) — toggled by simply
  showing/hiding elements with a `hidden` CSS class.

## 🎨 Customize It Further (Ideas to Practice)
- Add a **5-day forecast** using Open-Meteo's `daily` parameters.
- Add **°C / °F toggle** switch.
- Save the **last searched city** to `localStorage` so it loads automatically.
- Add a **background image/animation** that changes based on weather condition.
- Add **geolocation support** (`navigator.geolocation`) to auto-detect the
  user's current location on page load.

Enjoy building! 🚀
