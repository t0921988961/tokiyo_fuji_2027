<script setup lang="ts">
import AppIcon, { type IconName } from './AppIcon.vue'

defineProps<{ href: string; icon: IconName; compact?: boolean }>()
</script>

<template>
  <a
    class="button"
    :class="{ 'button--compact': compact }"
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
  >
    <AppIcon :name="icon" /><slot />
  </a>
</template>

<style scoped>
.button {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: var(--tap);
  padding: 0 var(--space-4);
  border: 1px solid var(--color-link);
  border-radius: var(--radius-sm);
  background: var(--color-link);
  color: var(--color-on-navy);
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
}

.button--compact {
  padding: 0 var(--space-3);
  background: var(--color-surface);
  color: var(--color-link);
}

@media (hover: hover) {
  .button:hover {
    border-color: var(--color-navy);
    background: var(--color-navy);
    color: var(--color-on-navy);
  }
}
</style>
