<script setup lang="ts">
import { computed } from 'vue'
import DayPicker from '@/components/DayPicker.vue'
import DayContent from '@/components/DayContent.vue'
import { dayPlans, daySummaries } from '@/data/days'

const props = defineProps<{ day: number }>()
const summary = computed(() => daySummaries.find((item) => item.day === props.day)!)
const plan = computed(() => dayPlans[props.day]!)
</script>

<template>
  <div class="layout">
    <DayPicker :current="day" />
    <DayContent :key="day" :summary="summary" :plan="plan" />
  </div>
</template>

<style scoped>
@media (min-width: 768px) {
  .layout {
    display: grid;
    grid-template-columns: 184px minmax(0, 1fr);
    gap: var(--space-5);
  }
}
</style>
