<script setup>
import { useLoader } from '../composables/useLoader';

const { isLoading } = useLoader();
</script>

<template>
  <div v-if="isLoading" class="loader-overlay" aria-live="polite" aria-busy="true">
    <div class="spinner"></div>
    <p>Загружаем раздел...</p>
  </div>
</template>

<style scoped>
.loader-overlay {
  align-items: center;
  background: rgba(0, 0, 0, 0.82);
  display: flex;
  flex-direction: column;
  height: 100%;
  justify-content: center;
  left: 0;
  pointer-events: all;
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 9999;
}

.spinner {
  animation: spin 1s linear infinite;
  border: 5px solid #333;
  border-radius: 50%;
  border-top-color: var(--accent);
  height: 50px;
  width: 50px;
}

p {
  color: #f5f5f5;
  margin-top: 16px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
