<script setup lang="ts">
import { getDaysToGo, getToday } from '@/composables/useTripToday'
import { dayPlans, daySummaries } from '@/data/days'
import { places } from '@/data/places'

const today = getToday()
const daysToGo = getDaysToGo()
const status = today
  ? `今天是 Day ${today.day}`
  : daysToGo > 0
    ? `還有 ${daysToGo} 天出發`
    : '旅程結束了'

const first = daySummaries[0]!
const last = daySummaries.at(-1)!
const days = daySummaries.map((summary) => {
  const hotel = dayPlans[summary.day]!.hotel
  return { ...summary, hotel: hotel && places[hotel.place].name }
})
</script>

<template>
  <div class="page">
    <h1 class="page__title">8 天總覽</h1>
    <p class="lead">
      {{ first.label }}（{{ first.weekday }}）到 {{ last.label }}（{{ last.weekday }}）
      <b class="lead__status">{{ status }}</b>
    </p>
    <ol class="days">
      <li v-for="item in days" :key="item.day">
        <RouterLink
          :to="{ name: 'day', params: { day: item.day } }"
          class="day"
          :class="{ 'day--today': item.day === today?.day }"
        >
          <span class="day__date">
            <b>{{ item.label }}</b>
            <span class="day__weekday">{{
              item.day === today?.day ? '今天' : `星期${item.weekday}`
            }}</span>
          </span>
          <span class="day__body">
            <b class="day__title">{{ item.title }}</b>
            <span class="day__must">
              <span v-for="text in item.mustKnow" :key="text">{{ text }}</span>
            </span>
            <span v-if="item.hotel" class="day__hotel">住 {{ item.hotel }}</span>
          </span>
        </RouterLink>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.lead {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1) var(--space-3);
  margin-top: var(--space-1);
  color: var(--color-muted);
}

.lead__status {
  color: var(--color-navy);
}

.days {
  display: grid;
  gap: var(--space-3);
  margin-top: var(--space-5);
}

.day {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr);
  gap: var(--space-4);
  height: 100%;
  padding: var(--space-4);
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-surface);
  box-shadow: var(--shadow);
  color: var(--color-text);
  text-decoration: none;
}

.day--today {
  border-color: var(--color-navy);
  box-shadow: 0 0 0 2px var(--color-navy);
}

.day__date {
  display: flex;
  flex-direction: column;
  color: var(--color-navy);
  font-size: var(--text-xl);
  font-variant-numeric: tabular-nums;
  line-height: 1.3;
}

.day__weekday {
  color: var(--color-muted);
  font-size: var(--text-sm);
}

.day__body {
  display: flex;
  flex-direction: column;
}

.day__title {
  color: var(--color-link);
  font-size: var(--text-lg);
  line-height: 1.45;
}

.day__must {
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--space-3);
}

.day__hotel {
  color: var(--color-muted);
  font-size: var(--text-sm);
}

@media (hover: hover) {
  .day:hover {
    border-color: var(--color-link);
  }
}

@media (min-width: 900px) {
  .days {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-4);
  }

  .day {
    padding: var(--space-5);
  }
}
</style>
