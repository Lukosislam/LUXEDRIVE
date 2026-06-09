<script setup>
import { useRouter } from 'vue-router';
import ItemForm from '../components/ItemForm.vue';
import { useItems } from '../composables/useItems';

const router = useRouter();
const { addItem } = useItems();

function createItem(payload) {
  addItem(payload);
  router.push('/');
}
</script>

<template>
  <section class="form-page">
    <div class="page-title">
      <p class="eyebrow">Новая запись</p>
      <h1>Добавить автомобиль</h1>
    </div>
    <ItemForm submit-label="Добавить авто" @submit="createItem" />
  </section>
</template>
