<script setup lang="ts">
import AppIcon from './AppIcon.vue'

defineProps<{ title: string; hint?: string; open?: boolean }>()
</script>

<template>
  <details class="fold" :open="open">
    <summary class="fold__summary">
      <span>
        <span class="fold__title">{{ title }}</span>
        <span v-if="hint" class="fold__hint">{{ hint }}</span>
      </span>
      <AppIcon name="chevron" class="fold__chevron" />
    </summary>
    <div class="fold__body"><slot /></div>
  </details>
</template>

<style scoped>
.fold {
  /* 避免跳過來時標題被固定在上方的日期列蓋住 */
  scroll-margin-top: 80px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-surface);
  box-shadow: var(--shadow);
}

.fold__summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  min-height: 56px;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius);
  list-style: none;
  cursor: pointer;
}

.fold__summary::-webkit-details-marker {
  display: none;
}

.fold__title {
  display: block;
  color: var(--color-navy);
  font-size: var(--text-lg);
  font-weight: 700;
  line-height: 1.4;
}

.fold__hint {
  display: block;
  color: var(--color-muted);
  font-size: var(--text-sm);
  line-height: 1.5;
}

.fold__chevron {
  color: var(--color-link);
}

.fold[open] > .fold__summary .fold__chevron {
  transform: rotate(180deg);
}

.fold__body {
  padding: 0 var(--space-4) var(--space-4);
}
</style>
