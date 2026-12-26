<script setup lang="ts">
import { computed } from 'vue'
import { useMediaQuery } from '@/composables/useMediaQuery'
import { places } from '@/data/places'
import { trafficLegs } from '@/data/traffic'
import type { DayPlan, DaySummary } from '@/types/trip'
import FoldSection from './FoldSection.vue'
import MapButton from './MapButton.vue'
import SectionFold from './SectionFold.vue'
import StopCard from './StopCard.vue'
import TrafficList from './TrafficList.vue'
import WeatherHistory from './WeatherHistory.vue'

const props = defineProps<{ summary: DaySummary; plan: DayPlan }>()

const isDesktop = useMediaQuery('(min-width: 1100px)')
const mainSections = computed(() => props.plan.sections.filter((item) => item.area === 'main'))
const sideSections = computed(() => props.plan.sections.filter((item) => item.area === 'side'))
const traffic = computed(() => trafficLegs.filter((leg) => leg.day === props.plan.day))
const trafficHint = computed(() => {
  const jams = traffic.value.filter((leg) => leg.level === 'jam').length
  return jams ? `${jams} 段容易塞` : '沒有特別塞的路段'
})
const weatherHint = computed(() => {
  const { rain, low, high } = props.plan.weather
  const years = rain.filter((amount) => amount >= 1).length
  return `過去 10 年${years ? `有 ${years} 年` : '都沒'}下雨，${low} 到 ${high} 度`
})
const shortcuts = computed(() => [
  ...props.plan.sections.flatMap(({ id, shortcut }) => (shortcut ? [{ id, label: shortcut }] : [])),
  { id: 'weather', label: '天氣' },
])

function openSection(id: string) {
  const section = document.getElementById(id)
  if (!(section instanceof HTMLDetailsElement)) return
  section.open = true
  section.scrollIntoView()
  section.querySelector('summary')?.focus({ preventScroll: true })
}
</script>

<template>
  <div class="day">
    <div class="day__main">
      <header class="hero">
        <p class="hero__date">
          Day {{ summary.day }}，{{ summary.label }}（{{ summary.weekday }}）
        </p>
        <h1 class="hero__title">{{ summary.title }}</h1>
        <ul class="hero__alerts">
          <li v-for="alert in plan.alerts" :key="alert">{{ alert }}</li>
        </ul>
        <div v-if="plan.hotel" class="hotel">
          <p>
            <span class="hotel__label">今晚住</span>
            <b>{{ places[plan.hotel.place].name }}</b>
            <span class="hotel__note">{{ plan.hotel.note }}</span>
          </p>
          <MapButton :place="plan.hotel.place" compact />
        </div>
        <div v-if="!isDesktop" class="shortcuts">
          <button
            v-for="item in shortcuts"
            :key="item.id"
            type="button"
            class="shortcuts__button"
            @click="openSection(item.id)"
          >
            {{ item.label }}
          </button>
        </div>
      </header>

      <ol class="stops">
        <StopCard v-for="stop in plan.stops" :key="stop.id" :stop="stop" />
      </ol>

      <div v-if="plan.notes.length" class="note">
        <p v-for="note in plan.notes" :key="note.title">
          <b>{{ note.title }}</b><br />{{ note.text }}
        </p>
      </div>

      <div v-if="mainSections.length" class="day__sections">
        <SectionFold
          v-for="section in mainSections"
          :key="section.id"
          :section="section"
          :open="section.openOnDesktop && isDesktop"
        />
      </div>
    </div>

    <aside class="day__sections" aria-label="備案與補充">
      <SectionFold
        v-for="section in sideSections"
        :key="section.id"
        :section="section"
        :open="section.openOnDesktop && isDesktop"
      />
      <FoldSection id="weather" title="這天的天氣" :hint="weatherHint" :open="isDesktop">
        <WeatherHistory :weather="plan.weather" />
      </FoldSection>
      <FoldSection v-if="traffic.length" title="路上塞不塞" :hint="trafficHint">
        <TrafficList :legs="traffic" />
      </FoldSection>
      <FoldSection title="資料來源" hint="查於 2026/12/25－26">
        <ul class="sources">
          <li v-for="source in plan.sources" :key="source.url">
            <a :href="source.url" target="_blank" rel="noopener noreferrer">{{ source.label }}</a>
          </li>
        </ul>
      </FoldSection>
    </aside>
  </div>
</template>

<style scoped>
.day {
  display: grid;
  gap: var(--space-5);
  padding-top: var(--space-4);
}

.day__main {
  min-width: 0;
}

.hero__date {
  color: var(--color-muted);
  font-weight: 700;
}

.hero__title {
  font-size: var(--text-xl);
}

.hero__alerts {
  display: grid;
  gap: var(--space-1);
  margin-top: var(--space-3);
  padding: var(--space-3) var(--space-4) var(--space-3) calc(var(--space-4) + 1.1em);
  border-radius: var(--radius);
  background: var(--color-warn-bg);
  color: var(--color-warn);
  font-weight: 700;
  list-style: disc;
}

.hotel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-top: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-surface);
}

.hotel__label {
  margin-right: var(--space-2);
  color: var(--color-muted);
}

.hotel__note {
  display: block;
  color: var(--color-muted);
  font-size: var(--text-sm);
}

.shortcuts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
  gap: var(--space-2);
  margin-top: var(--space-3);
}

.shortcuts__button {
  min-height: var(--tap);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-link);
  font-weight: 700;
  cursor: pointer;
}

.stops {
  display: grid;
  gap: var(--space-4);
  margin-top: var(--space-5);
}

.note {
  display: grid;
  gap: var(--space-3);
  margin-top: var(--space-5);
  padding: var(--space-4);
  border-radius: var(--radius);
  background: var(--color-care-bg);
}

.day__sections {
  display: grid;
  align-content: start;
  gap: var(--space-3);
  min-width: 0;
}

.day__main .day__sections {
  margin-top: var(--space-5);
}

.sources {
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--space-4);
}

.sources a {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap);
}

@media (min-width: 768px) {
  .day {
    padding-top: 0;
  }
}

@media (min-width: 1100px) {
  .day {
    grid-template-columns: minmax(0, 1fr) 340px;
  }
}
</style>
