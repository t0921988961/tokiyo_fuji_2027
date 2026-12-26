<script setup lang="ts">
import { places } from '@/data/places'
import type { PlaceNote } from '@/types/trip'
import MapButton from './MapButton.vue'

defineProps<{ items: PlaceNote[] }>()
</script>

<template>
  <ul class="list">
    <li v-for="item in items" :key="item.place" class="list__item">
      <h3 class="list__name">{{ places[item.place].name }}</h3>
      <MapButton :place="item.place" compact />
      <p class="list__note">{{ item.note }}</p>
    </li>
  </ul>
</template>

<style scoped>
.list__item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: var(--space-3);
  row-gap: var(--space-1);
  padding: var(--space-3) 0;
  border-top: 1px solid var(--color-line);
}

.list__item:last-child {
  padding-bottom: 0;
}

.list__name {
  font-size: var(--text-md);
}

.list__note {
  grid-column: 1 / -1;
}
</style>
