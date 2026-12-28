<script setup lang="ts">
import SiteNav from '@/components/SiteNav.vue'
import { buildTime, useSiteUpdate } from '@/composables/useSiteUpdate'

const { newVersion, update } = useSiteUpdate()
</script>

<template>
  <header class="header">
    <div class="header__inner">
      <RouterLink class="header__title" to="/overview">東京富士山 8 日遊</RouterLink>
      <RouterLink class="header__overview" to="/overview">8 天總覽</RouterLink>
      <SiteNav />
    </div>
  </header>
  <main class="main">
    <RouterView />
    <footer class="footer">
      網站更新於 {{ buildTime.slice(0, 16) }}（台灣時間）・部署流程測試 2026-12-28
    </footer>
  </main>
  <div class="update" role="status">
    <button v-if="newVersion" type="button" class="update__button" @click="update">
      網站有更新，按這裡看新版
    </button>
  </div>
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
  color: var(--color-on-navy);
  font-size: var(--text-lg);
  font-weight: 700;
  text-decoration: none;
}

.header__overview {
  display: flex;
  align-items: center;
  min-height: var(--tap);
  color: var(--color-on-navy-muted);
  font-weight: 600;
}

.header__title:focus-visible,
.header__overview:focus-visible {
  outline-color: var(--color-accent);
}

.main {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 var(--space-4) calc(var(--nav-height) + env(safe-area-inset-bottom) + var(--space-5));
}

.footer {
  margin-top: var(--space-6);
  color: var(--color-muted);
  font-size: var(--text-sm);
  text-align: center;
}

.update__button {
  position: fixed;
  z-index: 30;
  right: var(--space-4);
  bottom: calc(var(--nav-height) + env(safe-area-inset-bottom) + var(--space-3));
  left: var(--space-4);
  max-width: 400px;
  min-height: 48px;
  margin: 0 auto;
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--color-link);
  box-shadow: 0 4px 16px rgb(23 50 77 / 30%);
  color: var(--color-on-navy);
  font-weight: 600;
  cursor: pointer;
}

@media (min-width: 768px) {
  .update__button {
    bottom: var(--space-5);
  }

  .header__overview {
    display: none;
  }

  .main {
    padding: var(--space-5) var(--space-4) var(--space-6);
  }
}
</style>
