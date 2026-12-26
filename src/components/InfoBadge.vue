<script setup lang="ts">
defineProps<{ tone: 'ok' | 'care' | 'warn' | 'plain' }>()
</script>

<template>
  <span class="badge" :class="`badge--${tone}`"><slot /></span>
</template>

<style scoped>
.badge {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 6px;
  font-size: var(--text-sm);
  font-weight: 700;
}

.badge--ok {
  background: var(--color-ok-bg);
  color: var(--color-ok);
}

.badge--care {
  background: var(--color-care-bg);
  color: var(--color-care);
}

.badge--warn {
  background: var(--color-warn-bg);
  color: var(--color-warn);
}

.badge--plain {
  background: var(--color-soft);
  color: var(--color-text);
  font-weight: 400;
}
</style>
