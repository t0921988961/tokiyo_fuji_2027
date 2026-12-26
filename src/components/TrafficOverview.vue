<script setup lang="ts">
import ContentBlock from '@/components/ContentBlock.vue'
import FoldSection from '@/components/FoldSection.vue'
import TrafficList from '@/components/TrafficList.vue'
import { daySummaries } from '@/data/days'
import { trafficLegs } from '@/data/traffic'

const days = daySummaries
  .map((summary) => {
    const legs = trafficLegs.filter((leg) => leg.day === summary.day)
    const jams = legs.filter((leg) => leg.level === 'jam').map((leg) => leg.route)
    return {
      ...summary,
      legs,
      hint: jams.length ? `容易塞：${[...new Set(jams)].join('、')}` : '沒有特別會塞的路段',
    }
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
