<script setup lang="ts">
defineProps<{ tone: 'ok' | 'care' | 'warn' | 'plain' }>()
</script>

<template>
  <span class="badge" :class="`badge--${tone}`"><slot /></span>
</template>

<style scoped>
.badge {
  font-size: var(--text-sm);
  font-weight: 600;
}

.badge--care,
.badge--warn {
  padding: 3px 10px;
  border-radius: 6px;
}

.badge--care {
  background: var(--color-care-bg);
  color: var(--color-care);
}

.badge--warn {
  background: var(--color-warn-bg);
  color: var(--color-warn);
}

.badge--ok {
  color: var(--color-ok);
}

.badge--ok::before {
  content: '✓ ';
}

.badge--plain {
  color: var(--color-muted);
  font-weight: 400;
}
</style>
