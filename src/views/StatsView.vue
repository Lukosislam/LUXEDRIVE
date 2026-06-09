<script setup>
import { computed } from 'vue';
import { useItems } from '../composables/useItems';

const { visibleItems, totalCount, activeCount, doneCount, deletedCount } = useItems();

const categoryStats = computed(() => {
  return visibleItems.value.reduce((result, item) => {
    result[item.category] = (result[item.category] || 0) + 1;
    return result;
  }, {});
});
</script>

<template>
  <section class="content-page">
    <p class="eyebrow">Computed</p>
    <h1>Статистика</h1>
    <div class="stats-row page-stats">
      <div><strong>{{ totalCount }}</strong><span>в каталоге</span></div>
      <div><strong>{{ activeCount }}</strong><span>свободно</span></div>
      <div><strong>{{ doneCount }}</strong><span>в аренде</span></div>
      <div><strong>{{ deletedCount }}</strong><span>в архиве</span></div>
    </div>
    <div class="info-grid">
      <div v-for="(count, category) in categoryStats" :key="category">
        <h2>{{ category }}</h2>
        <p>{{ count }} авто</p>
      </div>
    </div>
  </section>
</template>
