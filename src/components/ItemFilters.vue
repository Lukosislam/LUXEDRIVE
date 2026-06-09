<script setup>
defineProps({
  search: String,
  category: String,
  status: String,
  categories: {
    type: Array,
    default: () => [],
  },
});

defineEmits(['update:search', 'update:category', 'update:status']);
</script>

<template>
  <section class="filters">
    <input
      :value="search"
      type="search"
      placeholder="Поиск по названию или описанию"
      @input="$emit('update:search', $event.target.value)"
    >
    <select :value="category" @change="$emit('update:category', $event.target.value)">
      <option value="all">Все категории</option>
      <option v-for="itemCategory in categories" :key="itemCategory" :value="itemCategory">
        {{ itemCategory }}
      </option>
    </select>
    <select :value="status" @change="$emit('update:status', $event.target.value)">
      <option value="all">Любой статус</option>
      <option value="active">Свободные</option>
      <option value="done">В аренде</option>
    </select>
  </section>
</template>

<style scoped>
.filters {
  display: grid;
  gap: 12px;
  grid-template-columns: minmax(180px, 1fr) 180px 180px;
  margin: 28px 0;
}

input,
select {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text);
  font: inherit;
  min-width: 0;
  padding: 12px 14px;
}

input:focus,
select:focus {
  border-color: var(--accent);
  outline: none;
}

@media (max-width: 720px) {
  .filters {
    grid-template-columns: 1fr;
  }
}
</style>
