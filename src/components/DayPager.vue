<script setup lang="ts">
import { computed } from 'vue'
import { daySummaries } from '@/data/days'

const props = defineProps<{ day: number }>()

const links = computed(() =>
  [
    { text: '前一天', item: daySummaries.find((item) => item.day === props.day - 1) },
    { text: '下一天', item: daySummaries.find((item) => item.day === props.day + 1), next: true },
  ].flatMap(({ item, ...rest }) => (item ? [{ ...rest, item }] : [])),
)
</script>

<template>
  <nav class="pager" aria-label="前後一天">
    <RouterLink
      v-for="{ text, item, next } in links"
      :key="text"
      :to="{ name: 'day', params: { day: item.day } }"
      class="pager__link"
      :class="{ 'pager__link--next': next }"
    >
      <span class="pager__label">{{ text }} {{ item.label }}（{{ item.weekday }}）</span>
      <span class="pager__title">{{ item.title }}</span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.pager {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
}

.pager__link {
  display: flex;
  flex-direction: column;
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-surface);
  box-shadow: var(--shadow);
  text-decoration: none;
}

.pager__link--next {
  grid-column: 2;
  text-align: right;
}

.pager__label {
  color: var(--color-muted);
  font-size: var(--text-sm);
}

.pager__title {
  font-weight: 600;
  line-height: 1.5;
}

@media (hover: hover) {
  .pager__link:hover {
    border-color: var(--color-link);
  }
}
</style>
