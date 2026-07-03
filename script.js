// ===== Weather Now — script.js =====
// Uses the free Open-Meteo API (no API key required):
// 1. Geocoding API -> converts a city name into latitude/longitude
// 2. Forecast API   -> fetches current weather for those coordinates

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');

const loader = document.getElementById('loader');
const errorMsg = document.getElementById('errorMsg');
const weatherCard = document.getElementById('weatherCard');
const welcomeMsg = document.getElementById('welcomeMsg');

const cityNameEl = document.getElementById('cityName');
const dateTimeEl = document.getElementById('dateTime');
const weatherIconEl = document.getElementById('weatherIcon');
const temperatureEl = document.getElementById('temperature');
const conditionEl = document.getElementById('condition');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');
const feelsLikeEl = document.getElementById('feelsLike');

const GEOCODE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

// WMO Weather interpretation codes -> [label, emoji icon]
const WEATHER_CODES = {
  0: ['Clear sky', '☀️'],
  1: ['Mainly clear', '🌤️'],
  2: ['Partly cloudy', '⛅'],
  3: ['Overcast', '☁️'],
  45: ['Fog', '🌫️'],
  48: ['Depositing rime fog', '🌫️'],
  51: ['Light drizzle', '🌦️'],
  53: ['Moderate drizzle', '🌦️'],
  55: ['Dense drizzle', '🌧️'],
  56: ['Light freezing drizzle', '🌧️'],
  57: ['Dense freezing drizzle', '🌧️'],
  61: ['Slight rain', '🌦️'],
  63: ['Moderate rain', '🌧️'],
  65: ['Heavy rain', '🌧️'],
  66: ['Light freezing rain', '🌧️'],
  67: ['Heavy freezing rain', '🌧️'],
  71: ['Slight snow fall', '🌨️'],
  73: ['Moderate snow fall', '🌨️'],
  75: ['Heavy snow fall', '❄️'],
  77: ['Snow grains', '❄️'],
  80: ['Slight rain showers', '🌦️'],
  81: ['Moderate rain showers', '🌧️'],
  82: ['Violent rain showers', '⛈️'],
  85: ['Slight snow showers', '🌨️'],
  86: ['Heavy snow showers', '❄️'],
  95: ['Thunderstorm', '⛈️'],
  96: ['Thunderstorm w/ hail', '⛈️'],
  99: ['Thunderstorm w/ heavy hail', '⛈️'],
};

function showState(state) {
  loader.classList.add('hidden');
  errorMsg.classList.add('hidden');
  weatherCard.classList.add('hidden');
  welcomeMsg.classList.add('hidden');

  if (state === 'loading') loader.classList.remove('hidden');
  if (state === 'error') errorMsg.classList.remove('hidden');
  if (state === 'weather') weatherCard.classList.remove('hidden');
  if (state === 'welcome') welcomeMsg.classList.remove('hidden');
}

function formatDateTime(date) {
  const options = {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  };
  return date.toLocaleString('en-US', options);
}

async function geocodeCity(city) {
  const url = `${GEOCODE_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Geocoding request failed');
  const data = await res.json();
  if (!data.results || data.results.length === 0) {
    throw new Error('City not found');
  }
  return data.results[0];
}

async function fetchWeather(lat, lon) {
  const url = `${FORECAST_URL}?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m` +
    `&timezone=auto`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Weather request failed');
  const data = await res.json();
  if (!data.current) throw new Error('No current weather data available');
  return data.current;
}

function renderWeather(place, current) {
  const [label, icon] = WEATHER_CODES[current.weather_code] || ['Unknown', '❔'];

  cityNameEl.textContent = `${place.name}${place.country ? ', ' + place.country : ''}`;
  dateTimeEl.textContent = formatDateTime(new Date());
  weatherIconEl.textContent = icon;
  temperatureEl.textContent = `${Math.round(current.temperature_2m)}°C`;
  conditionEl.textContent = label;
  humidityEl.textContent = `${Math.round(current.relative_humidity_2m)}%`;
  windEl.textContent = `${Math.round(current.wind_speed_10m)} km/h`;
  feelsLikeEl.textContent = `${Math.round(current.apparent_temperature)}°C`;

  showState('weather');
}

async function handleSearch() {
  const city = cityInput.value.trim();
  if (!city) return;

  showState('loading');

  try {
    const place = await geocodeCity(city);
    const current = await fetchWeather(place.latitude, place.longitude);
    renderWeather(place, current);
  } catch (err) {
    console.error(err);
    showState('error');
  }
}

searchBtn.addEventListener('click', handleSearch);

cityInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleSearch();
});

// Show the welcome state by default
showState('welcome');

// Optional: load a default city on first visit
// handleSearch() can be triggered manually by setting cityInput.value = 'Hyderabad'
