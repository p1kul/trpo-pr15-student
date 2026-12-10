<script setup>
const props = defineProps({ cities: Array, selected: String, disabled: Boolean })
const emit = defineEmits(['select'])
function choose(event) {
  emit('select', props.cities.find(city => city.name === event.target.value) ?? null)
}
</script>
<template>
  <label>Город
    <select :value="selected" :disabled="disabled" @change="choose">
      <option value="">Выберите город</option>
      <option v-for="city in cities" :key="city.name" :value="city.name">{{ city.name }}</option>
    </select>
  </label>
</template>
