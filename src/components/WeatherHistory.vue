<script setup lang="ts">
import type { Weather } from '@/types/trip'

defineProps<{ weather: Weather }>()

const FIRST_YEAR = 2017
/** 氣象廳以 1 毫米以上算下雨天 */
const RAINY = 1
const HEAVY = 10

const level = (rain: number) => (rain >= HEAVY ? 'heavy' : rain >= RAINY ? 'light' : 'dry')
</script>

<template>
  <p>
    {{ weather.station }}平均 {{ weather.low }} 到 {{ weather.high }} 度。數字是當天雨量（毫米）。
  </p>
  <ul class="years">
    <li
      v-for="(rain, index) in weather.rain"
      :key="index"
      class="years__cell"
      :class="`years__cell--${level(rain)}`"
    >
      <span class="years__year">{{ FIRST_YEAR + index }}</span>
      <b>{{ rain }}</b>
    </li>
  </ul>
  <p v-if="weather.note" class="extra">{{ weather.note }}</p>
  <a class="forecast" :href="weather.forecastUrl" target="_blank" rel="noopener noreferrer"
    >看一週預報（{{ weather.forecastFrom }} 起才有這天）</a
  >
</template>

<style scoped>
.years {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: var(--space-1);
  margin-top: var(--space-3);
}

.years__cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-1);
  border-radius: 6px;
  background: var(--color-soft);
  line-height: 1.4;
}

.years__year {
  font-size: var(--text-sm);
}

.years__cell--light {
  background: var(--rain-light);
}

.years__cell--heavy {
  background: var(--rain-heavy);
  color: var(--color-on-navy);
}

.extra {
  margin-top: var(--space-3);
}

.forecast {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap);
}
</style>
