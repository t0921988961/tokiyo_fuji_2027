<script setup lang="ts">
import { computed } from 'vue'
import { places, type PlaceId } from '@/data/places'
import AppIcon from './AppIcon.vue'

const props = defineProps<{ place: PlaceId; compact?: boolean }>()
const target = computed(() => places[props.place])
</script>

<template>
  <a
    class="map"
    :class="{ 'map--compact': compact }"
    :href="target.mapUrl"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="`開地圖：${target.name}`"
  >
    <AppIcon name="pin" />{{ compact ? '地圖' : '開地圖' }}
  </a>
</template>

<style scoped>
.map {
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

.map--compact {
  padding: 0 var(--space-3);
  background: var(--color-surface);
  color: var(--color-link);
}

@media (hover: hover) {
  .map:hover {
    border-color: var(--color-navy);
    background: var(--color-navy);
    color: var(--color-on-navy);
  }
}
</style>
