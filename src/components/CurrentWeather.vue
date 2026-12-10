<script setup>
defineProps({ current: Object })
</script>
<template>
  <section class="panel">
    <h2>Текущая погода</h2>
    <div class="temperature">{{ current.temperature }} °C</div>
    <p>{{ current.description }}</p>
    <p>Ветер: {{ current.wind }} м/с</p>
  </section>
</template>
