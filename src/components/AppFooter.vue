<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-logo">
        LUXE<span>DRIVE</span>
        <p>Учебный сервис учета автомобилей для аренды</p>
      </div>
      <div>
        <h4>Навигация</h4>
        <ul>
          <li><router-link to="/">Каталог</router-link></li>
          <li><router-link to="/archive">Архив</router-link></li>
          <li><router-link to="/settings">Настройки</router-link></li>
        </ul>
      </div>
      <div>
        <h4>Контакты</h4>
        <p>г. Алматы, пр. Аль-Фараби, 7</p>
        <p>+7 (777) 000-00-00</p>
      </div>
    </div>
    <div class="footer-bottom">
      &copy; 2026 LuxeDrive. Курсовая работа на Vue 3.
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--surface);
  border-top: 1px solid var(--border);
  margin-top: 60px;
  padding: 40px 5% 20px;
}

.footer-content {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  justify-content: space-between;
  text-align: left;
}

.footer-logo {
  font-size: 1.2rem;
  font-weight: 800;
}

.footer-logo span,
h4 {
  color: var(--accent);
}

.footer-logo p,
.footer-bottom,
p {
  color: var(--muted);
}

ul {
  list-style: none;
  padding: 0;
}

li {
  margin-bottom: 8px;
}

a {
  color: var(--muted);
  text-decoration: none;
}

a:hover {
  color: var(--accent);
}

.footer-bottom {
  border-top: 1px solid var(--border);
  font-size: 0.85rem;
  margin-top: 32px;
  padding-top: 18px;
}
</style>
