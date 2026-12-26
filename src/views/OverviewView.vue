<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import { getDaysToGo, getToday } from '@/composables/useTripToday'
import { dayPlans, daySummaries } from '@/data/days'
import { places } from '@/data/places'
import { bookings } from '@/data/todos'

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
  const { alerts, hotel } = dayPlans[summary.day]!
  return { ...summary, alerts, hotel: hotel && places[hotel.place].name }
})

const info = (group: string) => ({ name: 'info', params: { group } })
const highlights = [
  // 還沒訂的前兩項，訂好後在 todos.ts 把 done 改成 true 就會換下一項
  ...bookings
    .filter((item) => !item.done)
    .slice(0, 2)
    .map((item) => ({ label: '訂票', text: `${item.title}，${item.tag}`, to: { name: 'todo' } })),
  { label: '現金', text: '2 大 1 小約 7 萬日圓，3/03 前先領好', to: info('cash') },
  { label: '衣物', text: '保暖外套、雨衣、能捲過膝蓋的褲子', to: info('prep') },
  { label: '小孩', text: '出發前先量身高，迪士尼有 3 種門檻', to: info('prep') },
  { label: '回國', text: '新鮮水果、含肉的食品不能帶回台灣', to: info('return') },
]
</script>

<template>
  <div class="page">
    <h1 class="page__title">8 天總覽</h1>
    <p class="lead">
      {{ first.label }}（{{ first.weekday }}）到 {{ last.label }}（{{ last.weekday }}）
      <b class="lead__status">{{ status }}</b>
      <RouterLink class="lead__pdf" to="/pdf"><AppIcon name="file" />PDF 下載</RouterLink>
    </p>
    <section class="highlights">
      <h2 class="highlights__title">出發前先看</h2>
      <ul class="highlights__list">
        <li v-for="item in highlights" :key="item.text">
          <RouterLink :to="item.to" class="highlight">
            <b class="highlight__label">{{ item.label }}</b>
            <span>{{ item.text }}</span>
          </RouterLink>
        </li>
      </ul>
    </section>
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
          <div class="day__body">
            <b class="day__title">{{ item.title }}</b>
            <ul class="day__alerts">
              <li v-for="text in item.alerts" :key="text">{{ text }}</li>
            </ul>
            <span v-if="item.hotel" class="day__hotel">住 {{ item.hotel }}</span>
          </div>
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

.lead__pdf {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  min-height: var(--tap);
  margin-left: auto;
  color: var(--color-link);
  font-weight: 600;
}

.highlights {
  margin-top: var(--space-3);
  padding: var(--space-4);
  border-radius: var(--radius);
  background: var(--color-care-bg);
}

.highlights__title {
  color: var(--color-navy);
  font-size: var(--text-lg);
}

.highlights__list {
  display: grid;
  column-gap: var(--space-6);
  margin-top: var(--space-1);
}

.highlight {
  display: flex;
  gap: var(--space-3);
  align-items: baseline;
  min-height: var(--tap);
  padding: 10px 0;
  line-height: 1.5;
  color: var(--color-text);
  text-decoration: none;
}

.highlight__label {
  flex: none;
  color: var(--color-link);
  text-decoration: underline;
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

.day__alerts {
  display: grid;
  gap: var(--space-1);
  margin: var(--space-1) 0 var(--space-2);
  padding-left: 1.2em;
  list-style: disc;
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
  .highlights {
    padding: var(--space-4) var(--space-5);
  }

  .highlights__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .days {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-4);
  }

  .day {
    padding: var(--space-5);
  }
}
</style>
