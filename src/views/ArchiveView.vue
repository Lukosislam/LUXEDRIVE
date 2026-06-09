<script setup>
import { useItems } from '../composables/useItems';
import { useSettings } from '../composables/useSettings';

const { deletedItems, restoreItem, deleteForever } = useItems();
const { settings } = useSettings();

function removeForever(id) {
  if (settings.confirmDelete && !confirm('Удалить запись навсегда?')) return;
  deleteForever(id);
}
</script>

<template>
  <section class="content-page">
    <p class="eyebrow">Soft delete</p>
    <h1>Архив</h1>
    <div v-if="deletedItems.length === 0" class="message-page compact">
      <h2>Архив пуст</h2>
      <p>Удаленные автомобили будут появляться здесь.</p>
    </div>
    <div v-else class="archive-list">
      <article v-for="item in deletedItems" :key="item.id">
        <div>
          <h2>{{ item.title }}</h2>
          <p>{{ item.category }} · удалено {{ new Date(item.deletedAt).toLocaleDateString('ru-RU') }}</p>
        </div>
        <div class="actions">
          <button type="button" @click="restoreItem(item.id)">Восстановить</button>
          <button type="button" class="danger" @click="removeForever(item.id)">Удалить навсегда</button>
        </div>
      </article>
    </div>
  </section>
</template>
