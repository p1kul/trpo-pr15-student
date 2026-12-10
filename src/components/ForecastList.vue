<script setup>
defineProps({ days: Array })
</script>
<template>
  <section>
    <h2>Прогноз на 3 дня</h2>
    <p v-if="days.length === 0" class="panel">Нет данных прогноза</p>
    <div v-else class="grid">
      <article v-for="day in days" :key="day.date" class="card">
        <h3>{{ day.date }}</h3>
        <p>{{ day.description }}</p>
        <p>Макс.: {{ day.max }} °C</p>
        <p>Мин.: {{ day.min }} °C</p>
      </article>
    </div>
  </section>
</template>
