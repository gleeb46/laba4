const API_URL = 'https://api.open-meteo.com/v1/forecast?latitude=54.9885&longitude=73.3242&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m&timezone=Asia%2FOmsk';

const loadBtn = document.getElementById('loadBtn');
const statusEl = document.getElementById('status');
const cardsEl = document.getElementById('cards');

async function loadData() {
    statusEl.textContent = 'Загрузка...';
    cardsEl.innerHTML = '';

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error('Ошибка запроса: ' + response.status);
        }

        const data = await response.json();
        const current = data.current;

        const temperature = document.createElement('h2');
        temperature.textContent = 'Температура: ' + current.temperature_2m + ' °C';

        const feelsLike = document.createElement('p');
        feelsLike.textContent = 'Ощущается как: ' + current.apparent_temperature + ' °C';

        const humidity = document.createElement('p');
        humidity.textContent = 'Влажность: ' + current.relative_humidity_2m + '%';

        const wind = document.createElement('p');
        wind.textContent = 'Скорость ветра: ' + current.wind_speed_10m + ' км/ч';

        const time = document.createElement('p');
        time.textContent = 'Время: ' + current.time.replace('T', ' ');

        cardsEl.appendChild(temperature);
        cardsEl.appendChild(feelsLike);
        cardsEl.appendChild(humidity);
        cardsEl.appendChild(wind);
        cardsEl.appendChild(time);

        statusEl.textContent = 'Текущая погода';
    } catch (error) {
        statusEl.textContent = 'Ошибка: ' + error.message;
    }
}

loadBtn.addEventListener('click', loadData);