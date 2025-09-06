const API_KEY = '1ef2055b83e7f9c528fa25e3c3a09097';

function getWeatherIcon(iconCode) {
    if (iconCode === '01d') return '☀️';
    if (iconCode === '01n') return '🌙';
    if (iconCode === '02d') return '⛅';
    if (iconCode === '02n') return '☁️';
    if (iconCode === '03d' || iconCode === '03n') return '☁️';
    if (iconCode === '04d' || iconCode === '04n') return '☁️';
    if (iconCode === '09d' || iconCode === '09n') return '🌧️';
    if (iconCode === '10d') return '🌦️';
    if (iconCode === '10n') return '🌧️';
    if (iconCode === '11d' || iconCode === '11n') return '⛈️';
    if (iconCode === '13d' || iconCode === '13n') return '❄️';
    if (iconCode === '50d' || iconCode === '50n') return '🌫️';
    return '🌤️';
}

function showLoading() {
    const result = document.getElementById('result');
    result.innerHTML = `
        <div class="loading">
            <div style="animation: pulse 1.5s infinite;">🔄 Տվյալները բեռնվում են...</div>
        </div>
    `;
}

function showError(message) {
    const result = document.getElementById('result');
    result.innerHTML = `
        <div class="error">
            ❌ ${message}
        </div>
    `;
}

function displayWeather(data) {
    const result = document.getElementById('result');
    const icon = getWeatherIcon(data.weather[0].icon);

    result.innerHTML = `
        <div class="weather-result">
            <div class="weather-icon">${icon}</div>
            <div class="city-name">${data.name}, ${data.sys.country}</div>
            <div class="temperature">${Math.round(data.main.temp)}°C</div>
            <div class="weather-description">${data.weather[0].description}</div>
            
            <div class="weather-details">
                <div class="detail-item">
                    <div class="detail-label">🌡️ Զգացվող</div>
                    <div class="detail-value">${Math.round(data.main.feels_like)}°C</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">💧 Խոնավություն</div>
                    <div class="detail-value">${data.main.humidity}%</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">💨 Քամի</div>
                    <div class="detail-value">${data.wind.speed} մ/վ</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">📊 Ճնշում</div>
                    <div class="detail-value">${data.main.pressure} hPa</div>
                </div>
            </div>
        </div>
    `;

  
    setTimeout(() => {
        const weatherResult = document.querySelector('.weather-result');
        if (weatherResult) {
            weatherResult.classList.add('show');
        }
    }, 100);
}

function getWeather() {
    
    const city = document.getElementById('cityInput').value.trim();

    
    if (!city) {
        showError('Խնդրում եմ մուտքագրեք քաղաքի անունը');
        return;
    }
    
    showLoading();

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=hy`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Քաղաքը չգտնվեց');
            }
            return response.json();
        })
        .then(data => {
            displayWeather(data);
        })
        .catch(error => {
            showError('Սխալ՝ ' + error.message);
        });
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        getWeather();
    }
}

window.onload = function() {
    document.getElementById('cityInput').value = 'Yerevan';
};