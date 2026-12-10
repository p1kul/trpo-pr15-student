# Практическая работа №15 — погодный менеджер
Vue 3 Composition API, Vite, JS, CSS, Open-Meteo. 6 городов из cities.csv, текущая погода и прогноз на 3 дня. `useWeather` хранит data/loading/error и время обновления; `weather.js` формирует URL, проверяет ответ, преобразует коды; компоненты показывают данные. Offline-demo использует оригинальный mock, это не актуальная погода.

Node.js 22.12+ и npm. Из корня проекта:

```bash
npm install
npm run dev
```
Открыть адрес из терминала (обычно http://localhost:5173). Сборка: `npm run build`.

Пример URL:
`https://api.open-meteo.com/v1/forecast?latitude=55.7558&longitude=37.6176&timezone=Europe%2FMoscow&current=temperature_2m%2Cweather_code%2Cwind_speed_10m&daily=weather_code%2Ctemperature_2m_max%2Ctemperature_2m_min&forecast_days=3&wind_speed_unit=ms`
Поля current/daily из api_fields.json; daily.time — даты, остальные daily — параллельные массивы; единицы °C и м/с. weather_codes.json даёт подписи, неизвестный код показывает запасную подпись.

Проверка: выбрать город → загрузить → обновить; без города — сообщение; DevTools Network Offline → ошибка; некорректный JSON → ошибка (автотест); Offline-demo → 12.4 °C и 3 карточки. `npm test` проверяет URL, mock, ошибочный HTTP, сеть, пустой город и структуру ответа через имитацию fetch.
Проверка сборки и Console требует установки npm-зависимостей: в среде подготовки реестр npm недоступен. Сборка/браузер не проверены.
Реальный запрос к Open-Meteo в этой среде не проверен; на Mac проверить Network при обычном интернете.
