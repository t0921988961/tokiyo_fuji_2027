<script setup lang="ts">
import { getToday } from '@/composables/useTripToday'
import { daySummaries } from '@/data/days'

defineProps<{ current: number }>()

const today = getToday()?.day
</script>

<template>
  <nav class="picker" aria-label="選擇日期">
    <RouterLink
      v-for="item in daySummaries"
      :key="item.day"
      :to="{ name: 'day', params: { day: item.day } }"
      class="picker__item"
      :class="{ 'picker__item--active': item.day === current }"
      :aria-current="item.day === current ? 'date' : undefined"
      :aria-label="`Day ${item.day}，${item.label} 星期${item.weekday}，${item.title}`"
    >
      <span class="picker__date">{{ item.label }}</span>
      <span class="picker__weekday">{{ item.day === today ? '今天' : item.weekday }}</span>
      <span class="picker__title">{{ item.title }}</span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.picker {
  position: sticky;
  z-index: 10;
  top: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 2px;
  margin: 0 calc(var(--space-4) * -1);
  padding: var(--space-2);
  border-bottom: 1px solid var(--color-line);
  background: var(--color-surface);
}

.picker__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  border-radius: var(--radius-sm);
  color: var(--color-text);
  font-size: var(--text-sm);
  line-height: 1.35;
  text-decoration: none;
}

.picker__date {
  font-weight: 700;
}

.picker__title {
  display: none;
}

.picker__item--active {
  background: var(--color-navy);
  color: var(--color-on-navy);
}

@media (hover: hover) {
  .picker__item:not(.picker__item--active):hover {
    background: var(--color-soft);
  }
}

@media (min-width: 768px) {
  .picker {
    top: var(--space-4);
    grid-template-columns: 1fr;
    align-self: start;
    margin: 0;
    border: 1px solid var(--color-line);
    border-radius: var(--radius);
  }

  .picker__item {
    display: grid;
    grid-template-columns: auto 1fr;
    column-gap: var(--space-2);
    justify-items: start;
    padding: var(--space-2) var(--space-3);
  }

  .picker__date {
    font-size: var(--text-md);
  }

  .picker__title {
    display: block;
    grid-column: 1 / -1;
  }
}
</style>
