<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getToday, lastViewedDay } from '@/composables/useTripToday'
import AppIcon, { type IconName } from './AppIcon.vue'

interface NavItem {
  name: string
  to: string
  label: string
  icon: IconName
  /** 手機的總覽放在最上面那一列 */
  desktopOnly?: boolean
}

const items = computed<NavItem[]>(() => [
  { name: 'overview', to: '/overview', label: '總覽', icon: 'list', desktopOnly: true },
  {
    name: 'day',
    to: `/day/${lastViewedDay.value ?? getToday()?.day ?? 1}`,
    label: '每日',
    icon: 'calendar',
  },
  { name: 'todo', to: '/todo', label: '待辦', icon: 'check' },
  { name: 'charter', to: '/charter', label: '包車', icon: 'car' },
  { name: 'info', to: '/info', label: '實用資訊', icon: 'info' },
  { name: 'toilet', to: '/toilet', label: '廁所', icon: 'toilet' },
])

const route = useRoute()
const current = computed(() => route.name)
</script>

<template>
  <nav class="nav" aria-label="網站選單">
    <RouterLink
      v-for="item in items"
      :key="item.name"
      :to="item.to"
      class="nav__item"
      :class="{
        'nav__item--active': current === item.name,
        'nav__item--desktop': item.desktopOnly,
      }"
      :aria-current="current === item.name ? 'page' : undefined"
    >
      <AppIcon :name="item.icon" />
      {{ item.label }}
    </RouterLink>
  </nav>
</template>

<style scoped>
.nav {
  position: fixed;
  z-index: 20;
  right: 0;
  bottom: 0;
  left: 0;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  padding-bottom: env(safe-area-inset-bottom);
  border-top: 1px solid var(--color-line);
  background: var(--color-surface);
}

.nav__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-height: var(--nav-height);
  color: var(--color-muted);
  font-size: var(--text-sm);
  line-height: 1.3;
  text-decoration: none;
}

.nav__item--desktop {
  display: none;
}

.nav__item--active {
  box-shadow: inset 0 3px 0 var(--color-navy);
  color: var(--color-navy);
  font-weight: 700;
}

.nav__item:focus-visible {
  outline-offset: -3px;
}

@media (min-width: 768px) {
  .nav {
    position: static;
    display: flex;
    padding: 0;
    border: 0;
    background: none;
  }

  .nav__item {
    display: flex;
    flex-direction: row;
    gap: var(--space-2);
    min-height: 52px;
    padding: 0 var(--space-3);
    color: var(--color-on-navy-muted);
    font-size: var(--text-md);
  }

  .nav__item--active {
    box-shadow: inset 0 -4px 0 var(--color-accent);
    color: var(--color-on-navy);
  }

  .nav__item:focus-visible {
    outline-color: var(--color-accent);
  }
}
</style>
