<script setup lang="ts">
import { computed } from 'vue'
import DocumentList from '@/components/DocumentList.vue'
import FoldSection from '@/components/FoldSection.vue'
import LinkList from '@/components/LinkList.vue'
import SectionFold from '@/components/SectionFold.vue'
import TrafficList from '@/components/TrafficList.vue'
import { useMediaQuery } from '@/composables/useMediaQuery'
import { dayPlans, daySummaries } from '@/data/days'
import { documents } from '@/data/documents'
import { infoSections, infoSources, weatherAdvice } from '@/data/info'
import { trafficLegs } from '@/data/traffic'

const isDesktop = useMediaQuery('(min-width: 1100px)')
const mainSections = infoSections.filter((section) => section.area === 'main')
const sideSections = infoSections.filter((section) => section.area === 'side')

const weatherDays = daySummaries.map((summary, index) => {
  const { station, low, high, rain } = dayPlans[summary.day]!.weather
  return {
    ...summary,
    station,
    low,
    high,
    rainyYears: rain.filter((amount) => amount >= 1).length,
    advice: weatherAdvice[index],
  }
})

const trafficDays = computed(() =>
  daySummaries
    .map((summary) => ({
      ...summary,
      legs: trafficLegs.filter((leg) => leg.day === summary.day),
    }))
    .filter((day) => day.legs.length),
)
</script>

<template>
  <div class="page">
    <h1 class="page__title">實用資訊</h1>
    <div class="page__columns">
      <div class="folds">
        <SectionFold
          v-for="section in mainSections"
          :key="section.id"
          :section="section"
          :open="section.openOnDesktop && isDesktop"
        />
        <FoldSection title="8 天天氣" hint="過去 10 年同一天的紀錄" :open="isDesktop">
          <ul>
            <li v-for="day in weatherDays" :key="day.day" class="weather">
              <RouterLink class="weather__date" :to="{ name: 'day', params: { day: day.day } }"
                >{{ day.label }}（{{ day.weekday }}）{{ day.station }}</RouterLink
              >
              <b>{{ day.low }}／{{ day.high }} 度</b>
              <p class="weather__note">
                {{ day.rainyYears ? `10 年有 ${day.rainyYears} 年下雨` : '10 年都沒下雨' }}。{{
                  day.advice
                }}
              </p>
            </li>
          </ul>
          <p class="caution">
            每天只有 10 筆紀錄，差 1、2 年不代表比較容易下雨。前後幾天一起算：河口湖 100 天約有 28
            天下雨，東京約 41 天。氣象廳只公布 7 天內的預報，2/20 起每天看一次。
          </p>
        </FoldSection>
        <FoldSection title="路上塞不塞" hint="最會塞的是 2/27 去河口湖、3/03 去舞濱">
          <p class="caution">
            這是 Google
            地圖對平常車況的預估。下雪、大雨或車禍會更久。出發前開地圖按「路線」，就能看當時的車程。
          </p>
          <section v-for="day in trafficDays" :key="day.day" class="traffic">
            <h3 class="traffic__date">{{ day.label }}（{{ day.weekday }}）</h3>
            <TrafficList :legs="day.legs" />
          </section>
        </FoldSection>
        <FoldSection title="原始 PDF 下載" hint="3 份，下載後沒網路也能看" :open="isDesktop">
          <p class="caution">
            PDF 是建立當天的版本，之後的更新只改網頁。兩邊不一樣時，以網頁為準。
          </p>
          <DocumentList :items="documents" />
        </FoldSection>
      </div>
      <div class="folds">
        <SectionFold
          v-for="section in sideSections"
          :key="section.id"
          :section="section"
          :open="section.openOnDesktop && isDesktop"
        />
        <FoldSection title="資料來源" hint="查於 2026/12/25－26">
          <LinkList :links="infoSources" />
        </FoldSection>
      </div>
    </div>
  </div>
</template>

<style scoped>
.folds {
  display: grid;
  align-content: start;
  gap: var(--space-3);
}

.weather {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: var(--space-3);
  padding: var(--space-2) 0;
  border-bottom: 1px solid var(--color-line);
}

.weather__date {
  display: flex;
  align-items: center;
  min-height: var(--tap);
  font-weight: 700;
}

.weather__note {
  grid-column: 1 / -1;
}

.caution {
  margin-top: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-sm);
  background: var(--color-care-bg);
}

.traffic {
  margin-top: var(--space-5);
}

.traffic__date {
  margin-bottom: var(--space-2);
  padding-left: var(--space-2);
  border-left: 4px solid var(--color-accent);
  font-size: var(--text-lg);
}
</style>
