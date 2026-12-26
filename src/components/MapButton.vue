<script setup lang="ts">
import { computed } from 'vue'
import { places, type PlaceId } from '@/data/places'
import LinkButton from './LinkButton.vue'

const props = defineProps<{ place: PlaceId; compact?: boolean }>()
const target = computed(() => places[props.place])
</script>

<template>
  <LinkButton
    :href="target.mapUrl"
    icon="pin"
    :compact="compact"
    :aria-label="`開地圖：${target.name}`"
    >{{ compact ? '地圖' : '開地圖' }}</LinkButton
  >
</template>
