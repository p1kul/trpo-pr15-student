export function parseCities(csv) {
  return csv.trim().split(/\r?\n/).slice(1).map(line => {
    const [name, latitude, longitude, timezone] = line.split(';')
    return { name, latitude: Number(latitude), longitude: Number(longitude), timezone }
  })
}

export function forecastUrl(city, fields) {
  const url = new URL('https://api.open-meteo.com/v1/forecast')
  url.searchParams.set('latitude', city.latitude)
  url.searchParams.set('longitude', city.longitude)
  url.searchParams.set('timezone', city.timezone)
  url.searchParams.set('current', fields.current.join(','))
  url.searchParams.set('daily', fields.daily.join(','))
  url.searchParams.set('forecast_days', '3')
  url.searchParams.set('wind_speed_unit', 'ms')
  return url
}

export function weatherLabel(code, codes) {
  const icons = { 0: '☀', 1: '🌤', 2: '⛅', 3: '☁', 61: '🌧' }
  return (icons[code] ?? '—') + ' ' + (codes[code] ?? `Неизвестный код (${code})`)
}

export function normalizeForecast(raw, fields, codes) {
  if (!raw?.current || !raw?.daily || !Array.isArray(raw.daily.time)) throw new Error('Некорректный ответ API')
  for (const key of fields.current) {
    if (!Number.isFinite(raw.current[key])) throw new Error('Некорректное поле: ' + key)
  }
  for (const key of fields.daily) {
    if (!Array.isArray(raw.daily[key]) || raw.daily[key].length !== raw.daily.time.length || !raw.daily[key].every(Number.isFinite)) {
      throw new Error('Некорректный прогноз: ' + key)
    }
  }
  if (!raw.daily.time.every(date => typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date))) throw new Error('Некорректные даты прогноза')
  return {
    current: { temperature: raw.current.temperature_2m, wind: raw.current.wind_speed_10m, description: weatherLabel(raw.current.weather_code, codes) },
    days: raw.daily.time.map((date, index) => ({ date, max: raw.daily.temperature_2m_max[index], min: raw.daily.temperature_2m_min[index], description: weatherLabel(raw.daily.weather_code[index], codes) }))
  }
}

export async function fetchForecast(city, fields, codes, fetcher = fetch) {
  if (!city) throw new Error('Выберите город')
  const response = await fetcher(forecastUrl(city, fields))
  if (!response.ok) throw new Error('Ошибка HTTP ' + response.status)
  return normalizeForecast(await response.json(), fields, codes)
}
