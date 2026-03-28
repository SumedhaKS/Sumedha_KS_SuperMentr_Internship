// Uses Open-Meteo (free, no API key) + geocoding API

const geocodeUrl = 'https://geocoding-api.open-meteo.com/v1/search';
const weatherUrl = 'https://api.open-meteo.com/v1/forecast';

function showLoading() {
    document.getElementById('loading').style.display = 'block';
    document.getElementById('errorMsg').style.display = 'none';
    document.getElementById('weatherCard').style.display = 'none';
}

function showError(message) {
    document.getElementById('loading').style.display = 'none';
    document.getElementById('errorMsg').style.display = 'block';
    document.getElementById('errorMsg').textContent = message;
    document.getElementById('weatherCard').style.display = 'none';
}

function showWeather(data) {
    document.getElementById('loading').style.display = 'none';
    document.getElementById('errorMsg').style.display = 'none';
    document.getElementById('weatherCard').style.display = 'block';

    document.getElementById('cityName').textContent = data.city;
    document.getElementById('weatherDesc').textContent = getWeatherDescription(data.weatherCode);
    document.getElementById('temperature').textContent = Math.round(data.temperature);
    document.getElementById('feelsLike').textContent = Math.round(data.feelsLike) + '°C';
    document.getElementById('humidity').textContent = data.humidity + '%';
    document.getElementById('windSpeed').textContent = data.windSpeed + ' km/h';
    document.getElementById('tempMax').textContent = Math.round(data.tempMax) + '°C';
    document.getElementById('tempMin').textContent = Math.round(data.tempMin) + '°C';
    document.getElementById('uvIndex').textContent = data.uvIndex;
}

function getWeatherDescription(code) {
    const codes = {
        0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
        45: 'Foggy', 48: 'Icy fog', 51: 'Light drizzle', 53: 'Drizzle',
        55: 'Heavy drizzle', 61: 'Slight rain', 63: 'Rain', 65: 'Heavy rain',
        71: 'Slight snow', 73: 'Snow', 75: 'Heavy snow', 80: 'Slight showers',
        81: 'Showers', 82: 'Heavy showers', 95: 'Thunderstorm', 99: 'Heavy thunderstorm'
    };
    return codes[code] || 'Unknown';
}

async function searchWeather() {
    const city = document.getElementById('cityInput').value.trim();

    if (!city) {
        showError('Please enter a city name.');
        return;
    }

    showLoading();

    try {
        // Step 1: Geocode the city
        const geoRes = await fetch(`${geocodeUrl}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            showError(`City "${city}" not found. Please try another name.`);
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // Step 2: Fetch weather
        const params = new URLSearchParams({
            latitude,
            longitude,
            current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,uv_index',
            daily: 'temperature_2m_max,temperature_2m_min',
            timezone: 'auto',
            forecast_days: 1
        });

        const weatherRes = await fetch(`${weatherUrl}?${params}`);
        const weatherData = await weatherRes.json();

        const current = weatherData.current;

        showWeather({
            city: `${name}, ${country}`,
            temperature: current.temperature_2m,
            feelsLike: current.apparent_temperature,
            humidity: current.relative_humidity_2m,
            windSpeed: current.wind_speed_10m,
            weatherCode: current.weather_code,
            uvIndex: current.uv_index,
            tempMax: weatherData.daily.temperature_2m_max[0],
            tempMin: weatherData.daily.temperature_2m_min[0]
        });

    } catch (error) {
        showError('Failed to fetch weather data. Please check your connection and try again.');
        console.error(error);
    }
}

// Allow pressing Enter to search
document.getElementById('cityInput').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') searchWeather();
});

// Load default city on page open
window.addEventListener('load', () => {
    document.getElementById('cityInput').value = 'Bangalore';
    searchWeather();
});
