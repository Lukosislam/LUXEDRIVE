<script setup>
import { computed, ref } from 'vue';
import ItemFilters from '../components/ItemFilters.vue';
import ItemList from '../components/ItemList.vue';
import { useItems } from '../composables/useItems';
import { useSettings } from '../composables/useSettings';

const {
  visibleItems,
  totalCount,
  activeCount,
  doneCount,
  deletedCount,
  toggleDone,
  softDelete,
} = useItems();
const { settings } = useSettings();

const search = ref('');
const category = ref('all');
const status = ref('all');

const categories = computed(() => [...new Set(visibleItems.value.map((item) => item.category))]);
const filteredItems = computed(() => {
  const query = search.value.trim().toLowerCase();
  return visibleItems.value.filter((item) => {
    const matchesQuery =
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);
    const matchesCategory = category.value === 'all' || item.category === category.value;
    const matchesStatus =
      status.value === 'all' ||
      (status.value === 'done' && item.isDone) ||
      (status.value === 'active' && !item.isDone);
    return matchesQuery && matchesCategory && matchesStatus;
  });
});

function deleteItem(id) {
  if (settings.confirmDelete && !confirm('Переместить автомобиль в архив?')) return;
  softDelete(id);
}
</script>

<template>
  <section class="hero">
    <div>
      <p class="eyebrow">Каталог аренды</p>
      <h1>LuxeDrive</h1>
      <p class="lead">Учет автомобилей, статусов аренды и архива в одном SPA на Vue 3.</p>
    </div>
    <router-link to="/create">Добавить автомобиль</router-link>
  </section>

  <section class="stats-row">
    <div><strong>{{ totalCount }}</strong><span>в каталоге</span></div>
    <div><strong>{{ activeCount }}</strong><span>свободно</span></div>
    <div><strong>{{ doneCount }}</strong><span>в аренде</span></div>
    <div><strong>{{ deletedCount }}</strong><span>в архиве</span></div>
  </section>

  <ItemFilters
    v-model:search="search"
    v-model:category="category"
    v-model:status="status"
    :categories="categories"
  />

  <ItemList :items="filteredItems" @toggle="toggleDone" @delete="deleteItem" />
</template>

<style scoped>
.hero {
  align-items: end;
  background:
    linear-gradient(90deg, rgba(0, 0, 0, 0.74), rgba(0, 0, 0, 0.25)),
    url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=80');
  background-position: center;
  background-size: cover;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  min-height: 320px;
  padding: 42px;
}

.eyebrow {
  color: var(--accent);
  font-weight: 800;
  letter-spacing: 0;
  margin: 0 0 10px;
}

h1 {
  font-size: clamp(2.4rem, 8vw, 5.5rem);
  line-height: 0.95;
  margin: 0;
}

.lead {
  color: #f2f2f2;
  font-size: 1.08rem;
  max-width: 560px;
}

.hero a {
  background: var(--accent);
  border-radius: 8px;
  color: white;
  font-weight: 800;
  padding: 13px 16px;
  text-decoration: none;
  white-space: nowrap;
}

.stats-row {
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(4, 1fr);
  margin-top: 18px;
}

.stats-row div {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 18px;
}

.stats-row strong {
  color: var(--accent);
  display: block;
  font-size: 1.8rem;
}

.stats-row span {
  color: var(--muted);
}

@media (max-width: 760px) {
  .hero {
    align-items: flex-start;
    flex-direction: column;
    min-height: 360px;
    padding: 28px;
  }

  .stats-row {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 420px) {
  .stats-row {
    grid-template-columns: 1fr;
  }
}
</style>
