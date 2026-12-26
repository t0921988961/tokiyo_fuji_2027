<script setup lang="ts">
import ContentBlock from '@/components/ContentBlock.vue'
import { dayPlans, daySummaries } from '@/data/days'
import { weatherAdvice } from '@/data/info'

const days = daySummaries.map((summary, index) => {
  const { station, low, high, rain } = dayPlans[summary.day]!.weather
  const rainyYears = rain.filter((amount) => amount >= 1).length
  return {
    ...summary,
    station,
    low,
    high,
    rain: rainyYears ? `10 年有 ${rainyYears} 年下雨` : '10 年都沒下雨',
    advice: weatherAdvice[index],
  }
})
</script>

<template>
  <ContentBlock
    :block="{
      type: 'text',
      tone: 'care',
      text: '每天只有 10 筆紀錄，差 1、2 年不代表比較容易下雨。前後幾天一起算：河口湖 100 天約有 28 天下雨，東京約 41 天。氣象廳只公布 7 天內的預報，2/20 起每天看一次。',
    }"
  />
  <ul class="days">
    <li v-for="day in days" :key="day.day" class="day">
      <RouterLink class="day__date" :to="{ name: 'day', params: { day: day.day } }"
        >{{ day.label }}（{{ day.weekday }}）{{ day.station }}</RouterLink
      >
      <b>{{ day.low }}／{{ day.high }} 度</b>
      <p class="day__note">{{ day.rain }}。{{ day.advice }}</p>
    </li>
  </ul>
</template>

<style scoped>
.days {
  margin-top: var(--space-2);
}

.day {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: var(--space-3);
  padding: var(--space-1) 0 var(--space-2);
  border-bottom: 1px solid var(--color-line);
}

.day:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

.day__date {
  display: flex;
  align-items: center;
  min-height: var(--tap);
  font-weight: 700;
}

.day__note {
  grid-column: 1 / -1;
}
</style>
