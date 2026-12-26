<script setup lang="ts">
import type { Link } from '@/types/trip'

defineProps<{ links: Link[] }>()
</script>

<template>
  <ul class="links">
    <li v-for="link in links" :key="link.url">
      <a :href="link.url" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
    </li>
  </ul>
</template>

<style scoped>
.links {
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--space-4);
}

.links a {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap);
}
</style>
