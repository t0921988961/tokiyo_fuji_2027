<script setup lang="ts">
import type { TrafficLeg, TrafficLevel } from '@/types/trip'
import InfoBadge from './InfoBadge.vue'

defineProps<{ legs: TrafficLeg[] }>()

const levels: Record<TrafficLevel, { label: string; tone: 'ok' | 'care' | 'warn' }> = {
  smooth: { label: '順', tone: 'ok' },
  slow: { label: '稍慢', tone: 'care' },
  jam: { label: '容易塞', tone: 'warn' },
}
</script>

<template>
  <ul>
    <li v-for="leg in legs" :key="leg.route + leg.depart" class="leg">
      <b class="leg__route">{{ leg.route }}</b>
      <InfoBadge :tone="levels[leg.level].tone">{{ levels[leg.level].label }}</InfoBadge>
      <p class="leg__time">{{ leg.depart }} 出發，{{ leg.duration }}</p>
      <p v-if="leg.note" class="leg__note">{{ leg.note }}</p>
    </li>
  </ul>
</template>

<style scoped>
.leg {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: var(--space-3);
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--color-line);
}

.leg:first-child {
  padding-top: var(--space-1);
}

.leg:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

.leg__route {
  color: var(--color-navy);
}

.leg__time,
.leg__note {
  grid-column: 1 / -1;
}

.leg__note {
  color: var(--color-muted);
}
</style>
