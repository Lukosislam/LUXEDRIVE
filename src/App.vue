<script setup>
import HeaderNav from './components/HeaderNav.vue';
import AppFooter from './components/AppFooter.vue';
import AppLoader from './components/AppLoader.vue';
import { useSettings } from './composables/useSettings';

const { settings } = useSettings();
</script>

<template>
  <div class="app" :class="[`theme-${settings.theme}`, `scheme-${settings.colorScheme}`]">
    <HeaderNav />
    <AppLoader />
    <main class="page-shell">
      <router-view />
    </main>
    <AppFooter />
  </div>
</template>
