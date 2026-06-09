<template>
  <header class="header">
    <router-link class="logo" to="/">LUXE<span>DRIVE</span></router-link>
    <nav>
      <ul>
        <li><router-link to="/">Каталог</router-link></li>
        <li><router-link to="/create">Добавить</router-link></li>
        <li><router-link to="/archive">Архив</router-link></li>
        <li><router-link to="/stats">Статистика</router-link></li>
        <li><router-link to="/settings">Настройки</router-link></li>
        <li><router-link to="/about">О проекте</router-link></li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.header {
  align-items: center;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  display: flex;
  gap: 20px;
  justify-content: space-between;
  padding: 18px 5%;
  position: sticky;
  top: 0;
  z-index: 10;
}

.logo {
  color: var(--text);
  font-size: 1.4rem;
  font-weight: 800;
  text-decoration: none;
  white-space: nowrap;
}

.logo span {
  color: var(--accent);
}

nav ul {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: flex-end;
  list-style: none;
  margin: 0;
  padding: 0;
}

nav a {
  border-radius: 8px;
  color: var(--muted);
  display: inline-flex;
  font-weight: 600;
  padding: 8px 10px;
  text-decoration: none;
  transition: 0.2s;
}

nav a:hover {
  background: var(--hover);
  color: var(--text);
}

.router-link-active {
  background: var(--accent-soft);
  color: var(--accent) !important;
}

@media (max-width: 720px) {
  .header {
    align-items: flex-start;
    flex-direction: column;
  }

  nav ul {
    justify-content: flex-start;
  }
}
</style>
