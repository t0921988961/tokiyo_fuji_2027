<script setup lang="ts">
import { computed } from 'vue'
import { useMediaQuery } from '@/composables/useMediaQuery'
import { places } from '@/data/places'
import type { DayPlan, DaySummary } from '@/types/trip'
import FoldSection from './FoldSection.vue'
import MapButton from './MapButton.vue'
import PlaceList from './PlaceList.vue'
import ShrineSection from './ShrineSection.vue'
import StopCard from './StopCard.vue'
import WeatherHistory from './WeatherHistory.vue'

const props = defineProps<{ summary: DaySummary; plan: DayPlan }>()

const isDesktop = useMediaQuery('(min-width: 1100px)')
const rainyYears = computed(() => props.plan.weather.rain.filter((rain) => rain >= 1).length)
const shortcuts = [
  { id: 'dinner-backup', label: '晚餐備案' },
  { id: 'rainy-day', label: '雨天備案' },
  { id: 'weather', label: '天氣' },
]

function openSection(id: string) {
  const section = document.getElementById(id)
  if (!(section instanceof HTMLDetailsElement)) return
  section.open = true
  section.scrollIntoView()
  section.querySelector('summary')?.focus({ preventScroll: true })
}

const names = (items: { place: keyof typeof places }[]) =>
  items.map((item) => places[item.place].name).join('、')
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
        <div class="hotel">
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

      <div class="note">
        <p><b>時間不夠時</b><br />{{ plan.shortOnTime }}</p>
        <p><b>車程</b><br />{{ plan.driving }}</p>
      </div>
    </div>

    <aside class="day__side" aria-label="備案與補充">
      <FoldSection
        id="dinner-backup"
        title="晚餐備案"
        :hint="names(plan.dinnerBackup.places)"
        :open="isDesktop"
      >
        <p class="reason">{{ plan.dinnerBackup.reason }}</p>
        <PlaceList :items="plan.dinnerBackup.places" />
      </FoldSection>
      <FoldSection id="rainy-day" title="雨天備案" :hint="names(plan.rainy)">
        <PlaceList :items="plan.rainy" />
      </FoldSection>
      <FoldSection
        id="weather"
        title="這天的天氣"
        :hint="`過去 10 年有 ${rainyYears} 年下雨，${plan.weather.low} 到 ${plan.weather.high} 度`"
        :open="isDesktop"
      >
        <WeatherHistory :weather="plan.weather" />
      </FoldSection>
      <FoldSection v-if="plan.shrine" title="神社怎麼買" hint="參拜順序、神玉、御朱印、價格">
        <ShrineSection :guide="plan.shrine" />
      </FoldSection>
      <FoldSection title="附近還有什麼" :hint="names(plan.sights)">
        <PlaceList :items="plan.sights" />
      </FoldSection>
      <FoldSection title="推薦買" :hint="names(plan.shops)">
        <PlaceList :items="plan.shops" />
      </FoldSection>
      <FoldSection title="資料來源" hint="查於 2026/12/25">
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
  grid-template-columns: repeat(3, 1fr);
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

.day__side {
  display: grid;
  align-content: start;
  gap: var(--space-3);
  min-width: 0;
}

.reason {
  margin-bottom: var(--space-3);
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
