<script setup>
import { ref } from 'vue'
import CitySelector from './components/CitySelector.vue'
import CurrentWeather from './components/CurrentWeather.vue'
import ForecastList from './components/ForecastList.vue'
import csv from './data/cities.csv?raw'
import { parseCities } from './weather.js'
import { useWeather } from './composables/useWeather.js'

const cities = parseCities(csv)
const city = ref(null)
const demo = ref(false)
const { data, loading, error, updatedAt, isDemo, load, clear } = useWeather()
function select(value) { city.value = value; clear() }
function update() { load(city.value, demo.value) }
</script>
<template>
  <header><h1>Погодный менеджер — практическая №15</h1></header>
  <main>
    <div class="panel controls">
      <CitySelector :cities="cities" :selected="city?.name ?? ''" :disabled="loading" @select="select" />
      <label>Источник
        <select v-model="demo" :disabled="loading" @change="clear">
          <option :value="false">Open-Meteo</option>
          <option :value="true">Offline-demo</option>
        </select>
      </label>
      <button :disabled="loading" @click="update">{{ updatedAt ? 'Обновить' : 'Загрузить' }}</button>
    </div>
    <p v-if="updatedAt" class="muted">Последнее успешное обновление: {{ updatedAt }}</p>
    <p v-if="loading" class="panel" role="status">Загрузка...</p>
    <p v-else-if="error" class="panel error" role="alert">{{ error }}</p>
    <template v-else-if="data">
      <h2>{{ city.name }}</h2>
      <p v-if="isDemo" class="panel">Демонстрационные данные из mock_forecast.json. Не реальная погода выбранного города.</p>
      <CurrentWeather :current="data.current" />
      <ForecastList :days="data.days" />
    </template>
    <p v-else class="panel">Выберите город и нажмите «Загрузить».</p>
  </main>
</template>
