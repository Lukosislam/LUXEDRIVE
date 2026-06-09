<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import ItemForm from '../components/ItemForm.vue';
import { useItems } from '../composables/useItems';

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
});

const router = useRouter();
const { getItemById, updateItem } = useItems();
const item = computed(() => getItemById(props.id));

function saveItem(payload) {
  const isUpdated = updateItem(props.id, payload);
  if (isUpdated) router.push('/');
}
</script>

<template>
  <section v-if="item" class="form-page">
    <div class="page-title">
      <p class="eyebrow">Редактирование</p>
      <h1>{{ item.title }}</h1>
    </div>
    <ItemForm :initial-value="item" submit-label="Сохранить изменения" @submit="saveItem" />
  </section>

  <section v-else class="message-page">
    <h1>Автомобиль не найден</h1>
    <p>Запись могла быть удалена или перемещена в архив.</p>
    <router-link to="/">На главную</router-link>
  </section>
</template>
