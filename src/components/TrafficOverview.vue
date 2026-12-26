<script setup lang="ts">
import ContentBlock from '@/components/ContentBlock.vue'
import FoldSection from '@/components/FoldSection.vue'
import TrafficList from '@/components/TrafficList.vue'
import { daySummaries } from '@/data/days'
import { trafficLegs } from '@/data/traffic'
import type { TrafficLeg } from '@/types/trip'

const routesOf = (legs: TrafficLeg[]) => [...new Set(legs.map((leg) => leg.route))]

const hintOf = (legs: TrafficLeg[]) => {
  const long = routesOf(legs.filter((leg) => leg.mayAddHour))
  const short = routesOf(legs.filter((leg) => leg.level === 'jam')).filter(
    (route) => !long.includes(route),
  )
  const parts = [
    long.length && `可能多花 1 小時：${long.join('、')}`,
    short.length && `會慢一點：${short.join('、')}`,
  ].filter(Boolean)
  return parts.length ? parts.join('。') : '沒有特別會塞的路段'
}

const days = daySummaries
  .map((summary) => {
    const legs = trafficLegs.filter((leg) => leg.day === summary.day)
    return { ...summary, legs, hint: hintOf(legs) }
  })
  .filter((day) => day.legs.length)
</script>

<template>
  <ContentBlock
    :block="{
      type: 'text',
      tone: 'care',
      text: '這是 Google 地圖對平常車況的預估。下雪、大雨或車禍會更久。出發前開地圖按「路線」，就能看當時的車程。',
    }"
  />
  <div class="days">
    <FoldSection
      v-for="day in days"
      :key="day.day"
      :title="`${day.label}（${day.weekday}）`"
      :hint="day.hint"
    >
      <TrafficList :legs="day.legs" />
    </FoldSection>
  </div>
</template>

<style scoped>
.days {
  display: grid;
  gap: var(--space-2);
  margin-top: var(--space-3);
}
</style>
