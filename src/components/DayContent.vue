<script setup lang="ts">
import { computed } from 'vue'
import { useMediaQuery } from '@/composables/useMediaQuery'
import { findCurrentStop, getToday, useNow } from '@/composables/useTripToday'
import { places } from '@/data/places'
import { trafficLegs } from '@/data/traffic'
import type { DayPlan, DaySummary } from '@/types/trip'
import DayPager from './DayPager.vue'
import FoldSection from './FoldSection.vue'
import LinkList from './LinkList.vue'
import MapButton from './MapButton.vue'
import SectionFold from './SectionFold.vue'
import StopCard from './StopCard.vue'
import TrafficList from './TrafficList.vue'
import WeatherHistory from './WeatherHistory.vue'

const props = defineProps<{ summary: DaySummary; plan: DayPlan }>()

const isDesktop = useMediaQuery('(min-width: 1100px)')
const now = useNow()
const currentStop = computed(() =>
  getToday(now.value)?.day === props.plan.day
    ? findCurrentStop(props.plan.stops, now.value)
    : undefined,
)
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
  ...(currentStop.value ? [{ id: 'now', label: '跳到現在' }] : []),
  ...(props.plan.hotel ? [{ id: 'hotel', label: '今晚住宿' }] : []),
  ...props.plan.sections.flatMap(({ id, shortcut }) => (shortcut ? [{ id, label: shortcut }] : [])),
  { id: 'weather', label: '天氣' },
])

function jumpTo(id: string) {
  const target = document.getElementById(id)
  if (!target) return
  if (target instanceof HTMLDetailsElement) target.open = true
  target.scrollIntoView()
  target.querySelector<HTMLElement>('summary, a, button')?.focus({ preventScroll: true })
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
        <div class="alerts">
          <p class="alerts__title">這天要注意</p>
          <ul class="alerts__list">
            <li v-for="alert in plan.alerts" :key="alert">{{ alert }}</li>
          </ul>
        </div>
        <div v-if="!isDesktop" class="shortcuts">
          <button
            v-for="item in shortcuts"
            :key="item.id"
            type="button"
            class="shortcuts__button"
            @click="jumpTo(item.id)"
          >
            {{ item.label }}
          </button>
        </div>
      </header>

      <ol class="stops">
        <StopCard
          v-for="stop in plan.stops"
          :key="stop.id"
          :stop="stop"
          :current="stop.id === currentStop"
        />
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

    <aside class="day__sections" aria-label="住宿、備案與補充">
      <div v-if="plan.hotel" id="hotel" class="hotel">
        <div>
          <p class="hotel__label">今晚住</p>
          <p class="hotel__name">{{ places[plan.hotel.place].name }}</p>
          <p class="hotel__note">{{ plan.hotel.note }}</p>
        </div>
        <MapButton :place="plan.hotel.place" compact />
      </div>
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
        <LinkList :links="plan.sources" />
      </FoldSection>
    </aside>

    <DayPager class="day__pager" :day="plan.day" />
  </div>
</template>

<style scoped>
.day {
  display: grid;
  gap: var(--space-5);
  padding-top: var(--space-5);
}

.day__main {
  min-width: 0;
}

.hero__date {
  color: var(--color-muted);
  font-weight: 600;
}

.hero__title {
  font-size: var(--text-2xl);
}

.alerts {
  margin-top: var(--space-4);
  padding: var(--space-3) var(--space-4);
  border-left: 4px solid var(--color-warn);
  border-radius: var(--radius-sm);
  background: var(--color-warn-bg);
}

.alerts__title {
  color: var(--color-warn);
  font-size: var(--text-sm);
  font-weight: 600;
}

.alerts__list {
  display: grid;
  gap: 2px;
  padding-left: 1.1em;
  font-weight: 600;
  list-style: disc;
}

.alerts__list li::marker {
  color: var(--color-warn);
}

.shortcuts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(72px, 1fr));
  gap: var(--space-2);
  margin-top: var(--space-4);
}

.shortcuts__button {
  min-height: var(--tap);
  padding: 0;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-link);
  font-size: var(--text-sm);
  font-weight: 600;
  cursor: pointer;
}

.stops {
  display: grid;
  gap: var(--space-3);
  margin-top: var(--space-5);
}

.hotel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-4);
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-surface);
  box-shadow: var(--shadow);
  scroll-margin-top: 84px;
}

.hotel__label,
.hotel__note {
  color: var(--color-muted);
  font-size: var(--text-sm);
}

.hotel__name {
  color: var(--color-navy);
  font-size: var(--text-lg);
  font-weight: 600;
  line-height: 1.4;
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

@media (min-width: 768px) {
  .day {
    padding-top: 0;
  }

  .stops {
    gap: var(--space-4);
  }
}

@media (min-width: 1100px) {
  .day {
    grid-template-columns: minmax(0, 1fr) 340px;
  }

  .day__pager {
    grid-column: 1 / -1;
  }
}
</style>
