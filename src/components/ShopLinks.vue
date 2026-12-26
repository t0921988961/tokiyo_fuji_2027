<script setup lang="ts">
import { places, type PlaceId } from '@/data/places'
import LinkButton from './LinkButton.vue'

defineProps<{ shops: PlaceId[] }>()
</script>

<template>
  <ul class="shops">
    <li v-for="shop in shops" :key="shop">
      <LinkButton
        :href="places[shop].mapUrl"
        icon="pin"
        compact
        class="shops__button"
        :aria-label="`開地圖：${places[shop].name}`"
        >{{ places[shop].name }}</LinkButton
      >
    </li>
  </ul>
</template>

<style scoped>
.shops {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

/* 店名太長時換行，不要超出卡片 */
.shops .shops__button {
  white-space: normal;
}
</style>
