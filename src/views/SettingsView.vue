<script setup>
import { useSettings } from '../composables/useSettings';

const { settings } = useSettings();
const schemes = [
  { value: 'orange', label: 'Оранжевый' },
  { value: 'blue', label: 'Синий' },
  { value: 'green', label: 'Зеленый' },
  { value: 'red', label: 'Красный' },
];
</script>

<template>
  <section class="content-page settings-page">
    <p class="eyebrow">LocalStorage</p>
    <h1>Настройки</h1>

    <label>
      Тема
      <select v-model="settings.theme">
        <option value="dark">Темная</option>
        <option value="light">Светлая</option>
      </select>
    </label>

    <label>
      Цветовая схема
      <select v-model="settings.colorScheme">
        <option v-for="scheme in schemes" :key="scheme.value" :value="scheme.value">
          {{ scheme.label }}
        </option>
      </select>
    </label>

    <label>
      Вид каталога
      <select v-model="settings.viewMode">
        <option value="cards">Карточки</option>
        <option value="table">Таблица</option>
      </select>
    </label>

    <label class="check-row">
      <input v-model="settings.confirmDelete" type="checkbox">
      Подтверждать удаление
    </label>
  </section>
</template>
