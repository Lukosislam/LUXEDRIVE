<script setup>
import { reactive, ref } from 'vue';

const props = defineProps({
  initialValue: {
    type: Object,
    default: () => ({
      title: '',
      description: '',
      category: 'Эконом',
    }),
  },
  submitLabel: {
    type: String,
    default: 'Сохранить',
  },
});

const emit = defineEmits(['submit']);

const categories = ['Эконом', 'Комфорт', 'Бизнес', 'Кроссовер', 'Спорт'];
const form = reactive({
  title: props.initialValue.title,
  description: props.initialValue.description,
  category: props.initialValue.category || 'Эконом',
});
const errors = ref({});

function validate() {
  // Валидация обязательных полей перед сохранением.
  errors.value = {};
  if (form.title.trim().length < 3) errors.value.title = 'Введите название минимум из 3 символов';
  if (form.description.trim().length < 8) errors.value.description = 'Описание должно быть подробнее';
  if (!form.category) errors.value.category = 'Выберите категорию';

  if (Object.keys(errors.value).length) {
    alert('Проверьте обязательные поля формы');
    return false;
  }
  return true;
}

function submitForm() {
  if (!validate()) return;
  emit('submit', { ...form });
}
</script>

<template>
  <form class="item-form" @submit.prevent="submitForm">
    <label>
      Название автомобиля
      <input v-model="form.title" type="text" placeholder="Например: Hyundai Sonata">
      <span v-if="errors.title">{{ errors.title }}</span>
    </label>

    <label>
      Категория
      <select v-model="form.category">
        <option v-for="category in categories" :key="category" :value="category">{{ category }}</option>
      </select>
      <span v-if="errors.category">{{ errors.category }}</span>
    </label>

    <label>
      Описание
      <textarea v-model="form.description" rows="6" placeholder="Год, комплектация, условия аренды"></textarea>
      <span v-if="errors.description">{{ errors.description }}</span>
    </label>

    <div class="form-actions">
      <button type="submit">{{ submitLabel }}</button>
      <router-link to="/">Отмена</router-link>
    </div>
  </form>
</template>

<style scoped>
.item-form {
  display: grid;
  gap: 18px;
}

label {
  color: var(--muted);
  display: grid;
  font-weight: 700;
  gap: 8px;
}

input,
select,
textarea {
  background: var(--input);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text);
  font: inherit;
  padding: 12px 14px;
  resize: vertical;
}

input:focus,
select:focus,
textarea:focus {
  border-color: var(--accent);
  outline: none;
}

span {
  color: #ff8a8a;
  font-size: 0.84rem;
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

button,
a {
  background: var(--accent);
  border: 1px solid var(--accent);
  border-radius: 8px;
  color: white;
  cursor: pointer;
  font: inherit;
  font-weight: 700;
  padding: 12px 16px;
  text-decoration: none;
}

a {
  background: transparent;
  color: var(--text);
}
</style>
