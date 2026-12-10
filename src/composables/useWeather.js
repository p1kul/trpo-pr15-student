import { ref } from 'vue'
import fields from '../data/api_fields.json'
import codes from '../data/weather_codes.json'
import mock from '../data/mock_forecast.json'
import { fetchForecast, normalizeForecast } from '../weather.js'

export function useWeather() {
  const data = ref(null)
  const loading = ref(false)
  const error = ref('')
  const updatedAt = ref('')
  const isDemo = ref(false)
  async function load(city, demo) {
    if (loading.value) return
    data.value = null
    error.value = ''
    if (!city) { error.value = 'Выберите город'; return }
    loading.value = true
    try {
      if (demo) data.value = normalizeForecast(mock, fields, codes)
      else data.value = await fetchForecast(city, fields, codes)
      isDemo.value = demo
      updatedAt.value = new Date().toLocaleString('ru-RU')
    } catch (e) {
      error.value = 'Не удалось загрузить погоду: ' + e.message
    } finally { loading.value = false }
  }
  function clear() { data.value = null; error.value = '' }
  return { data, loading, error, updatedAt, isDemo, load, clear }
}
