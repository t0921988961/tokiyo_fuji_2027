<script setup lang="ts">
import SiteNav from '@/components/SiteNav.vue'
</script>

<template>
  <header class="header">
    <div class="header__inner">
      <RouterLink class="header__title" to="/">東京富士山 8 日遊</RouterLink>
      <SiteNav />
    </div>
  </header>
  <main class="main">
    <RouterView />
  </main>
</template>

<style scoped>
.header {
  background: var(--color-navy);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 var(--space-4);
}

.header__title {
  display: flex;
  align-items: center;
  min-height: 52px;
  color: #fff;
  font-size: var(--text-lg);
  font-weight: 700;
  text-decoration: none;
}

.header__title:focus-visible {
  outline-color: var(--color-accent);
}

.main {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 var(--space-4) calc(var(--nav-height) + env(safe-area-inset-bottom) + var(--space-5));
}

@media (min-width: 768px) {
  .main {
    padding: var(--space-5) var(--space-4) var(--space-6);
  }
}
</style>
