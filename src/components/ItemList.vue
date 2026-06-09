<script setup>
import { computed } from 'vue';
import { useSettings } from '../composables/useSettings';
import ItemCard from './ItemCard.vue';

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
});

defineEmits(['toggle', 'delete']);

const { settings } = useSettings();
const isTable = computed(() => settings.viewMode === 'table');
</script>

<template>
  <div v-if="items.length === 0" class="empty-state">
    <h2>Автомобили не найдены</h2>
    <p>Измените фильтры или добавьте новую машину в каталог.</p>
    <router-link to="/create">Добавить авто</router-link>
  </div>

  <div v-else-if="isTable" class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Авто</th>
          <th>Категория</th>
          <th>Статус</th>
          <th>Действия</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in props.items" :key="item.id" :class="{ done: item.isDone }">
          <td>
            <strong>{{ item.title }}</strong>
            <span>{{ item.description }}</span>
          </td>
          <td>{{ item.category }}</td>
          <td>{{ item.isDone ? 'В аренде' : 'Свободно' }}</td>
          <td class="row-actions">
            <button type="button" @click="$emit('toggle', item.id)">
              {{ item.isDone ? 'Вернуть' : 'Выдать' }}
            </button>
            <router-link :to="`/edit/${item.id}`">Править</router-link>
            <button type="button" class="danger" @click="$emit('delete', item.id)">Архив</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <div v-else class="item-grid">
    <ItemCard
      v-for="item in props.items"
      :key="item.id"
      :item="item"
      @toggle="$emit('toggle', $event)"
      @delete="$emit('delete', $event)"
    />
  </div>
</template>

<style scoped>
.item-grid {
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
}

.empty-state {
  background: var(--surface);
  border: 1px dashed var(--border);
  border-radius: 8px;
  padding: 48px 20px;
  text-align: center;
}

.empty-state p {
  color: var(--muted);
}

.empty-state a {
  color: var(--accent);
  font-weight: 700;
}

.table-wrap {
  overflow-x: auto;
}

table {
  border-collapse: collapse;
  min-width: 760px;
  width: 100%;
}

th,
td {
  border-bottom: 1px solid var(--border);
  padding: 14px;
  text-align: left;
}

th {
  color: var(--muted);
  font-size: 0.82rem;
  text-transform: uppercase;
}

td span {
  color: var(--muted);
  display: block;
  font-size: 0.88rem;
  margin-top: 4px;
}

tr.done {
  opacity: 0.7;
}

.row-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

button,
a {
  background: var(--button);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text);
  cursor: pointer;
  font: inherit;
  padding: 8px 10px;
  text-decoration: none;
}

.danger {
  color: #ff8a8a;
}
</style>
