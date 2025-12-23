// Datos estáticos simulados para demostración
const WEATHER_DATA = {
    'bolivia': {
        id: 3923057,
        name: 'La Paz',
        sys: { country: 'BO' },
        coord: { lat: -16.5, lon: -68.15 },
        weather: [{ description: 'parcialmente nublado', icon: '02d' }],
        main: { temp: 18, feels_like: 16, humidity: 65, pressure: 1013 },
        wind: { speed: 12 }
    },
    'la paz': {
        id: 3923057,
        name: 'La Paz',
        sys: { country: 'BO' },
        coord: { lat: -16.5, lon: -68.15 },
        weather: [{ description: 'parcialmente nublado', icon: '02d' }],
        main: { temp: 18, feels_like: 16, humidity: 65, pressure: 1013 },
        wind: { speed: 12 }
    },
    'santa cruz': {
        id: 3621607,
        name: 'Santa Cruz',
        sys: { country: 'BO' },
        coord: { lat: -17.8, lon: -63.17 },
        weather: [{ description: 'soleado', icon: '01d' }],
        main: { temp: 28, feels_like: 30, humidity: 70, pressure: 1012 },
        wind: { speed: 8 }
    },
    'cochabamba': {
        id: 3919968,
        name: 'Cochabamba',
        sys: { country: 'BO' },
        coord: { lat: -17.39, lon: -66.16 },
        weather: [{ description: 'cielo despejado', icon: '01d' }],
        main: { temp: 22, feels_like: 21, humidity: 55, pressure: 1014 },
        wind: { speed: 10 }
    },
    'madrid': {
        id: 3117735,
        name: 'Madrid',
        sys: { country: 'ES' },
        coord: { lat: 40.42, lon: -3.7 },
        weather: [{ description: 'lluvia ligera', icon: '10d' }],
        main: { temp: 12, feels_like: 10, humidity: 75, pressure: 1015 },
        wind: { speed: 15 }
    },
    'new york': {
        id: 5128581,
        name: 'New York',
        sys: { country: 'US' },
        coord: { lat: 40.71, lon: -74.01 },
        weather: [{ description: 'nublado', icon: '03d' }],
        main: { temp: 5, feels_like: 2, humidity: 60, pressure: 1018 },
        wind: { speed: 20 }
    },
    'tokyo': {
        id: 1850144,
        name: 'Tokyo',
        sys: { country: 'JP' },
        coord: { lat: 35.69, lon: 139.69 },
        weather: [{ description: 'parcialmente nublado', icon: '02d' }],
        main: { temp: 15, feels_like: 14, humidity: 68, pressure: 1016 },
        wind: { speed: 18 }
    },
    'london': {
        id: 2643743,
        name: 'London',
        sys: { country: 'GB' },
        coord: { lat: 51.51, lon: -0.13 },
        weather: [{ description: 'lluvia moderada', icon: '10d' }],
        main: { temp: 8, feels_like: 6, humidity: 80, pressure: 1010 },
        wind: { speed: 22 }
    },
    'paris': {
        id: 2988507,
        name: 'Paris',
        sys: { country: 'FR' },
        coord: { lat: 48.85, lon: 2.35 },
        weather: [{ description: 'nublado', icon: '04d' }],
        main: { temp: 10, feels_like: 8, humidity: 72, pressure: 1013 },
        wind: { speed: 16 }
    },
    'buenos aires': {
        id: 3435910,
        name: 'Buenos Aires',
        sys: { country: 'AR' },
        coord: { lat: -34.61, lon: -58.38 },
        weather: [{ description: 'soleado', icon: '01d' }],
        main: { temp: 26, feels_like: 28, humidity: 65, pressure: 1012 },
        wind: { speed: 14 }
    }
};

// Estado de la aplicación
let currentUnit = 'metric'; // metric = Celsius, imperial = Fahrenheit
let favorites = JSON.parse(localStorage.getItem('weatherFavorites')) || [];

// Elementos DOM
const currentWeatherDiv = document.getElementById('currentWeather');
const forecastGrid = document.getElementById('forecastGrid');
const favoritesList = document.getElementById('favoritesList');
const citySearch = document.getElementById('citySearch');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const unitToggle = document.getElementById('unitToggle');
const errorModal = document.getElementById('errorModal');
const errorMessage = document.getElementById('errorMessage');
const toastContainer = document.getElementById('toastContainer');

/**
 * Función para mostrar notificaciones flotantes
 */
function showNotification(message, type = 'info', duration = 3000) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast ' + (type === 'success' ? 'success' : type === 'warning' ? 'warning' : type === 'error' ? 'error' : '');
    toast.setAttribute('role', 'status');
    toast.innerHTML = `<div class="toast-message">${message}</div>`;
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 220);
    }, duration);
    
    toast.addEventListener('click', () => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 220);
    });
}

/**
 * Obtener clima por ciudad (datos estáticos)
 */
async function getWeatherByCity(city) {
    try {
        showLoading();
        showNotification(`Buscando clima de ${city}...`, 'info', 2000);
        
        // Simular delay de red
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const cityKey = city.toLowerCase();
        const data = WEATHER_DATA[cityKey];
        
        if (!data) {
            throw new Error('Ciudad no encontrada. Prueba con: La Paz, Santa Cruz, Cochabamba, Madrid, New York, Tokyo, London, Paris, Buenos Aires');
        }
        
        // Convertir temperatura si es necesario
        const weatherData = convertTemperature(data);
        
        displayCurrentWeather(weatherData);
        getForecast(weatherData.coord.lat, weatherData.coord.lon);
        showNotification(`✓ Clima de ${weatherData.name} cargado`, 'success');
    } catch (error) {
        showError(error.message);
        showNotification(`Error: ${error.message}`, 'error', 5000);
    }
}

/**
 * Obtener clima por coordenadas (simulado con La Paz)
 */
async function getWeatherByCoords(lat, lon) {
    try {
        showLoading();
        showNotification('Obteniendo clima de tu ubicación...', 'info', 2000);
        
        // Simular delay de red
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Por defecto usar La Paz para geolocalización simulada
        const data = convertTemperature(WEATHER_DATA['la paz']);
        
        displayCurrentWeather(data);
        getForecast(lat, lon);
        showNotification(`✓ Clima de ${data.name} obtenido`, 'success');
    } catch (error) {
        showError(error.message);
        showNotification(`Error: ${error.message}`, 'error');
    }
}

/**
 * Convertir temperatura según unidad actual
 */
function convertTemperature(data) {
    const converted = JSON.parse(JSON.stringify(data)); // Deep copy
    
    if (currentUnit === 'imperial') {
        converted.main.temp = (data.main.temp * 9/5) + 32;
        converted.main.feels_like = (data.main.feels_like * 9/5) + 32;
        converted.wind.speed = data.wind.speed * 0.621371; // km/h to mph
    }
    
    return converted;
}

/**
 * Obtener pronóstico de 5 días (datos estáticos)
 */
async function getForecast(lat, lon) {
    try {
        // Simular delay
        await new Promise(resolve => setTimeout(resolve, 300));
        
        // Generar pronóstico simulado para 5 días
        const forecast = {
            list: []
        };
        
        const baseTemp = 20;
        const days = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'];
        const icons = ['01d', '02d', '03d', '04d', '10d'];
        const descriptions = ['cielo despejado', 'parcialmente nublado', 'nublado', 'muy nublado', 'lluvia ligera'];
        
        for (let i = 0; i < 5; i++) {
            const date = new Date();
            date.setDate(date.getDate() + i);
            date.setHours(12, 0, 0);
            
            let temp = baseTemp + Math.random() * 10 - 5;
            if (currentUnit === 'imperial') {
                temp = (temp * 9/5) + 32;
            }
            
            forecast.list.push({
                dt: date.getTime() / 1000,
                dt_txt: date.toISOString().replace('T', ' ').substring(0, 19),
                main: {
                    temp: temp
                },
                weather: [{
                    icon: icons[i],
                    description: descriptions[i]
                }]
            });
        }
        
        displayForecast(forecast);
    } catch (error) {
        console.error('Error al obtener pronóstico:', error);
    }
}

/**
 * Mostrar clima actual
 */
function displayCurrentWeather(data) {
   const isFavorite = favorites.some(fav => fav.id === data.id);
    const unitSymbol = currentUnit === 'metric' ? '°C' : '°F';
    const speedUnit = currentUnit === 'metric' ? 'km/h' : 'mph';
    
    currentWeatherDiv.innerHTML = `
        <div class="weather-main">
            <div class="weather-info">
                <h2>${data.name}, ${data.sys.country}</h2>
                <div class="weather-temp">${Math.round(data.main.temp)}${unitSymbol}</div>
                <div class="weather-description">${data.weather[0].description}</div>
                <button class="fav-btn" onclick="toggleFavorite(${data.id}, '${data.name}')">
                    ${isFavorite ? '⭐ Eliminar de favoritos' : '☆ Añadir a favoritos'}
                </button>
            </div>
            <div class="weather-icon">
                <img src="http://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png" 
                     alt="${data.weather[0].description}">
            </div>
        </div>
        <div class="weather-details">
            <div class="detail-item">
                <strong>Sensación térmica</strong>
                ${Math.round(data.main.feels_like)}${unitSymbol}
            </div>
            <div class="detail-item">
                <strong>Humedad</strong>
                ${data.main.humidity}%
            </div>
            <div class="detail-item">
                <strong>Viento</strong>
                ${Math.round(data.wind.speed)} ${speedUnit}
            </div>
            <div class="detail-item">
                <strong>Presión</strong>
                ${data.main.pressure} hPa
            </div>
        </div>
    `;
}

/**
 * Mostrar pronóstico
 */
function displayForecast(data) {
    // Obtener un pronóstico por día (mediodía)
    const dailyForecasts = data.list.filter(item => 
        item.dt_txt.includes('12:00:00')
    ).slice(0, 5);
    
    const unitSymbol = currentUnit === 'metric' ? '°C' : '°F';
    
    forecastGrid.innerHTML = dailyForecasts.map(day => {
        const date = new Date(day.dt * 1000);
        const dayName = date.toLocaleDateString('es', { weekday: 'short' });
        
        return `
            <div class="forecast-card">
                <div class="day">${dayName}</div>
                <img src="http://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png" 
                     alt="${day.weather[0].description}">
                <div class="temp">${Math.round(day.main.temp)}${unitSymbol}</div>
                <div class="description">${day.weather[0].description}</div>
            </div>
        `;
    }).join('');
}

/**
 * Usar geolocalización
 */
function useGeolocation() {
    if ('geolocation' in navigator) {
        showNotification('Solicitando tu ubicación...', 'info', 2000);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                getWeatherByCoords(
                    position.coords.latitude,
                    position.coords.longitude
                );
            },
            (error) => {
                const msg = 'No se pudo obtener la ubicación: ' + error.message;
                showError(msg);
                showNotification(msg, 'error');
            }
        );
    } else {
        const msg = 'Geolocalización no soportada en este navegador';
        showError(msg);
        showNotification(msg, 'warning');
   }
}

/**
 * Alternar favorito
 */
function toggleFavorite(id, name) {
    const index = favorites.findIndex(fav => fav.id === id);
    
    if (index > -1) {
        favorites.splice(index, 1);
        showNotification(`✓ ${name} eliminada de favoritos`, 'success', 2000);
    } else {
        favorites.push({ id, name });
        showNotification(`✓ ${name} añadida a favoritos`, 'success', 2000);
    }
    
    localStorage.setItem('weatherFavorites', JSON.stringify(favorites));
    displayFavorites();
    
    // Recargar clima actual para actualizar botón
    getWeatherByCity(name);
}

/**
 * Mostrar favoritos
 */
function displayFavorites() {
    if (favorites.length === 0) {
        favoritesList.innerHTML = '<p class="empty-state">No hay ciudades favoritas aún</p>';
        return;
    }
    
    favoritesList.innerHTML = favorites.map(fav => `
        <div class="favorite-item" onclick="getWeatherByCity('${fav.name}')">
            <span>${fav.name}</span>
            <button onclick="event.stopPropagation(); toggleFavorite(${fav.id}, '${fav.name}')">
                ✕
            </button>
        </div>
    `).join('');
}

/**
 * Cambiar unidades
 */
function toggleUnits() {
    currentUnit = currentUnit === 'metric' ? 'imperial' : 'metric';
    unitToggle.textContent = currentUnit === 'metric' ? '°C' : '°F';
    const unitName = currentUnit === 'metric' ? 'Celsius' : 'Fahrenheit';
    showNotification(`Unidades cambiadas a ${unitName}`, 'success', 2000);
    
    // Recargar clima si hay una ciudad buscada
    const cityName = currentWeatherDiv.querySelector('h2')?.textContent.split(',')[0];
    if (cityName) {
        getWeatherByCity(cityName);
    }
}

/**
 * Mostrar loading
 */
function showLoading() {
    currentWeatherDiv.innerHTML = '<div class="loading">Cargando...</div>';
}

/**
 * Mostrar error
 */
function showError(message) {
    errorMessage.textContent = message;
    errorModal.classList.add('active');
    currentWeatherDiv.innerHTML = '<div class="loading">❌ Error al cargar datos</div>';
}

// Event listeners
searchBtn.addEventListener('click', () => {
    const city = citySearch.value.trim();
    if (city) {
        getWeatherByCity(city);
    }
});

citySearch.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = citySearch.value.trim();
        if (city) {
            getWeatherByCity(city);
        }
    }
});

locationBtn.addEventListener('click', useGeolocation);
unitToggle.addEventListener('click', toggleUnits);

// Inicializar
displayFavorites();
showNotification('🌤️ App del Clima lista (modo demostración)', 'info', 3000);

// Cargar clima de una ciudad por defecto
if (favorites.length > 0) {
    getWeatherByCity(favorites[0].name);
} else {
    // Cargar La Paz por defecto
    getWeatherByCity('La Paz');
}
