import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parseCities, forecastUrl, normalizeForecast, fetchForecast, weatherLabel } from '../src/weather.js'
const read = name => readFileSync(new URL('../src/data/' + name, import.meta.url), 'utf8')
const cities = parseCities(read('cities.csv'))
const fields = JSON.parse(read('api_fields.json'))
const codes = JSON.parse(read('weather_codes.json'))
const mock = JSON.parse(read('mock_forecast.json'))
test('6 городов и параметры запроса', () => {
  assert.equal(cities.length, 6)
  const url = forecastUrl(cities[0], fields)
  assert.equal(url.searchParams.get('latitude'), '55.7558')
  assert.equal(url.searchParams.get('current'), fields.current.join(','))
  assert.equal(url.searchParams.get('daily'), fields.daily.join(','))
  assert.equal(url.searchParams.get('wind_speed_unit'), 'ms')
})
test('Offline mock', () => {
  const data = normalizeForecast(mock, fields, codes)
  assert.equal(data.current.temperature, 12.4)
  assert.equal(data.days.length, 3)
  assert.equal(data.days[1].max, 16)
  assert.match(data.current.description, /Пасмурно/)
})
test('Неизвестный код', () => assert.match(weatherLabel(95, codes), /95/))
test('Нет города', async () => assert.rejects(() => fetchForecast(null, fields, codes), /Выберите город/))
test('Недоступная сеть', async () => assert.rejects(() => fetchForecast(cities[0], fields, codes, async () => { throw new Error('Network error') }), /Network error/))
test('HTTP ошибка до JSON', async () => assert.rejects(() => fetchForecast(cities[0], fields, codes, async () => ({ ok: false, status: 503 })), /503/))
test('Некорректный ответ', async () => assert.rejects(() => fetchForecast(cities[0], fields, codes, async () => ({ ok: true, json: async () => ({ current: {} }) })), /Некорректный/))
test('Успех через имитацию fetch', async () => assert.equal((await fetchForecast(cities[0], fields, codes, async () => ({ ok: true, json: async () => mock }))).days.length, 3))
test('Пустой прогноз', () => {
  const empty = { current: mock.current, daily: { time: [], weather_code: [], temperature_2m_max: [], temperature_2m_min: [] } }
  assert.equal(normalizeForecast(empty, fields, codes).days.length, 0)
})
