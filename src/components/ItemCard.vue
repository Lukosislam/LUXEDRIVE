<script setup>
defineProps({
  item: {
    type: Object,
    required: true,
  },
});

defineEmits(['toggle', 'delete']);
</script>

<template>
  <article class="item-card" :class="{ done: item.isDone }">
    <div class="card-media">
      <span>{{ item.category }}</span>
    </div>
    <div class="card-body">
      <div class="card-head">
        <h3>{{ item.title }}</h3>
        <span class="status">{{ item.isDone ? 'В аренде' : 'Свободно' }}</span>
      </div>
      <p>{{ item.description }}</p>
      <div class="card-meta">
        Создано: {{ new Date(item.createdAt).toLocaleDateString('ru-RU') }}
      </div>
      <div class="card-actions">
        <button type="button" @click="$emit('toggle', item.id)">
          {{ item.isDone ? 'Вернуть' : 'Выдать' }}
        </button>
        <router-link :to="`/edit/${item.id}`">Редактировать</router-link>
        <button type="button" class="danger" @click="$emit('delete', item.id)">В архив</button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.item-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s, border-color 0.2s;
}

.item-card:hover {
  border-color: var(--accent);
  transform: translateY(-3px);
}

.item-card.done {
  opacity: 0.72;
}

.card-media {
  align-items: flex-end;
  aspect-ratio: 16 / 8;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.14), transparent 40%),
    linear-gradient(135deg, var(--accent), #213547);
  display: flex;
  padding: 16px;
}

.card-media span {
  background: rgba(0, 0, 0, 0.45);
  border-radius: 999px;
  color: white;
  font-size: 0.82rem;
  font-weight: 700;
  padding: 6px 10px;
}

.card-body {
  padding: 18px;
}

.card-head {
  align-items: flex-start;
  display: flex;
  gap: 12px;
  justify-content: space-between;
}

h3 {
  font-size: 1.15rem;
  margin: 0;
}

p {
  color: var(--muted);
  line-height: 1.55;
  min-height: 72px;
}

.status {
  color: var(--accent);
  font-size: 0.82rem;
  font-weight: 700;
  white-space: nowrap;
}

.card-meta {
  color: var(--muted);
  font-size: 0.82rem;
  margin-bottom: 16px;
}

.card-actions {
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
  font-size: 0.9rem;
  padding: 9px 11px;
  text-decoration: none;
}

button:hover,
a:hover {
  border-color: var(--accent);
}

.danger {
  color: #ff8a8a;
}
</style>
