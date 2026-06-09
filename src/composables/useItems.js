import { computed, ref } from 'vue';
import { getItems, initDataIfEmpty, saveItems } from '../services/storage';

const initialItems = getItems();
const items = ref(initialItems.length ? initialItems : initDataIfEmpty());

function persistItems() {
  // Все изменения синхронизируются с localStorage сразу после мутации.
  saveItems(items.value);
}

function createId() {
  return crypto?.randomUUID ? crypto.randomUUID() : Date.now().toString();
}

export function useItems() {
  const visibleItems = computed(() => items.value.filter((item) => item.deletedAt === null));
  const deletedItems = computed(() => items.value.filter((item) => item.deletedAt !== null));

  const addItem = (payload) => {
    items.value.unshift({
      id: createId(),
      title: payload.title.trim(),
      description: payload.description.trim(),
      category: payload.category,
      createdAt: Date.now(),
      isDone: false,
      deletedAt: null,
    });
    persistItems();
  };

  const updateItem = (id, payload) => {
    const item = items.value.find((currentItem) => currentItem.id === id);
    if (!item) return false;
    item.title = payload.title.trim();
    item.description = payload.description.trim();
    item.category = payload.category;
    persistItems();
    return true;
  };

  const toggleDone = (id) => {
    const item = items.value.find((currentItem) => currentItem.id === id);
    if (!item) return;
    item.isDone = !item.isDone;
    persistItems();
  };

  const softDelete = (id) => {
    const item = items.value.find((currentItem) => currentItem.id === id);
    if (!item) return;
    item.deletedAt = Date.now();
    persistItems();
  };

  const restoreItem = (id) => {
    const item = items.value.find((currentItem) => currentItem.id === id);
    if (!item) return;
    item.deletedAt = null;
    persistItems();
  };

  const deleteForever = (id) => {
    items.value = items.value.filter((item) => item.id !== id);
    persistItems();
  };

  const getItemById = (id) => items.value.find((item) => item.id === id && item.deletedAt === null);

  return {
    items,
    visibleItems,
    deletedItems,
    addItem,
    updateItem,
    toggleDone,
    softDelete,
    restoreItem,
    deleteForever,
    getItemById,
    totalCount: computed(() => visibleItems.value.length),
    activeCount: computed(() => visibleItems.value.filter((item) => !item.isDone).length),
    doneCount: computed(() => visibleItems.value.filter((item) => item.isDone).length),
    deletedCount: computed(() => deletedItems.value.length),
  };
}
