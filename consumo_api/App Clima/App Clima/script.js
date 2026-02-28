// Elementos del DOM
const inputBox = document.querySelector(".search-bar input");
const searchBtn = document.querySelector(".search-bar button");
const weatherIcon = document.querySelector(".weather-icon");
const weatherContainer = document.querySelector(".weather");
const errorMessage = document.querySelector(".error");
const tempElement = document.querySelector(".temp");
const cityElement = document.querySelector(".city");
const humidityElement = document.querySelector(".humidity");
const windElement = document.querySelector(".wind");

// Configuración
const API_KEY = "3024b860122215e49ded576b3ab535be";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

// Mapeo de iconos según condiciones climáticas
const weatherIcons = {
    "Clear": "images/clear.png",
    "Clouds": "images/clouds.png",
    "Rain": "images/rain.png",
    "Drizzle": "images/drizzle.png",
    "Mist": "images/mist.png",
    "Smoke": "images/rain.png", // fallback
    "Haze": "images/mist.png", // fallback
    "Dust": "images/rain.png", // fallback
    "Fog": "images/mist.png", // fallback
    "Sand": "images/rain.png", // fallback
    "Ash": "images/rain.png", // fallback
    "Squall": "images/rain.png", // fallback
    "Tornado": "images/rain.png", // fallback
    "Thunderstorm": "images/rain.png",
    "Snow": "images/snow.png"
};

/**
 * Obtiene los datos del clima de OpenWeatherMap y actualiza la UI
 * @param {string} city - Nombre de la ciudad a buscar
 */
async function checkWeather(city) {
    // Validación: ciudad no puede estar vacía
    if (!city.trim()) {
        showError("Por favor, ingresa el nombre de una ciudad");
        return;
    }

    try {
        // Realizar la petición a la API
        const response = await fetch(
            `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
        );

        // Validar que la respuesta sea exitosa
        if (!response.ok) {
            if (response.status === 404) {
                showError("Ciudad no encontrada");
            } else {
                showError("Error al obtener datos del clima");
            }
            return;
        }

        const data = await response.json();
        
        // Actualizar la interfaz con los datos obtenidos
        updateWeatherUI(data);
        hideError();
        clearInput();

    } catch (error) {
        console.error("Error en la petición:", error);
        showError("Error de conexión. Intenta más tarde");
    }
}

/**
 * Actualiza la interfaz de usuario con los datos del clima
 * @param {Object} data - Datos del clima desde la API
 */
function updateWeatherUI(data) {
    // Extraer datos principales
    const { main, weather, wind, name, sys } = data;

    // Actualizar temperatura
    tempElement.textContent = `${Math.round(main.temp)}°C`;

    // Actualizar nombre de la ciudad y país
    cityElement.textContent = `${name}, ${sys.country}`;

    // Actualizar humedad
    humidityElement.textContent = `${main.humidity}%`;

    // Actualizar velocidad del viento (convertir de m/s a km/h)
    windElement.textContent = `${Math.round(wind.speed * 3.6)} km/h`;

    // Cambiar icono según condición climática
    const weatherMain = weather[0].main;
    weatherIcon.src = weatherIcons[weatherMain] || "images/rain.png";
    weatherIcon.alt = weather[0].description;

    // Mostrar container del clima
    weatherContainer.style.display = "block";
}

/**
 * Muestra un mensaje de error en la interfaz
 * @param {string} message - Mensaje de error a mostrar
 */
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = "block";
    weatherContainer.style.display = "none";
}

/**
 * Oculta el mensaje de error
 */
function hideError() {
    errorMessage.style.display = "none";
}

/**
 * Limpia el campo de entrada
 */
function clearInput() {
    inputBox.value = "";
}

/**
 * Event listener para el botón de búsqueda
 */
searchBtn.addEventListener("click", () => {
    checkWeather(inputBox.value);
});

/**
 * Event listener para búsqueda con la tecla Enter
 */
inputBox.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        checkWeather(inputBox.value);
    }
});