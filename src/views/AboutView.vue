<template>
  <section class="content-page">
    <p class="eyebrow">О проекте</p>
    <h1>LuxeDrive</h1>
    <p>
      Одностраничное веб-приложение для учета автомобилей в аренде. Проект сделан на Vue 3,
      Composition API, Vue Router и Vite, а данные сохраняются в LocalStorage через отдельный сервис.
    </p>
    <div class="info-grid">
      <div>
        <h2>Реализовано</h2>
        <ul>
          <li>CRUD-операции с автомобилями</li>
          <li>Мягкое удаление и архив</li>
          <li>Статистика через computed</li>
          <li>Настройки темы, цвета и вида каталога</li>
        </ul>
      </div>
      <div>
        <h2>Технологии</h2>
        <ul>
          <li>Vue 3 + script setup</li>
          <li>Singleton composables</li>
          <li>Vue Router guards + loader</li>
          <li>Адаптивная верстка от 320px</li>
        </ul>
      </div>
    </div>
  </section>
</template>
