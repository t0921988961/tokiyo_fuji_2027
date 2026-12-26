<script setup lang="ts">
import { computed } from 'vue'
import FoldSection from '@/components/FoldSection.vue'
import SectionFold from '@/components/SectionFold.vue'
import TrafficOverview from '@/components/TrafficOverview.vue'
import WeatherOverview from '@/components/WeatherOverview.vue'
import { infoGroups, infoSections, type InfoGroupId } from '@/data/info'

const props = defineProps<{ group: InfoGroupId }>()

const sectionsIn = (area: 'main' | 'side') =>
  infoSections.filter((section) => section.group === props.group && section.area === area)
const mainSections = computed(() => sectionsIn('main'))
const sideSections = computed(() => sectionsIn('side'))
</script>

<template>
  <div class="page">
    <h1 class="page__title">實用資訊</h1>
    <nav class="groups" aria-label="實用資訊分類">
      <RouterLink
        v-for="item in infoGroups"
        :key="item.id"
        :to="{ name: 'info', params: { group: item.id } }"
        class="groups__item"
        :class="{ 'groups__item--active': item.id === group }"
        :aria-current="item.id === group ? 'page' : undefined"
        >{{ item.label }}</RouterLink
      >
    </nav>
    <div class="page__columns" :class="{ 'page__columns--single': !sideSections.length }">
      <div class="folds">
        <SectionFold v-for="section in mainSections" :key="section.id" :section="section" open />
        <FoldSection v-if="group === 'weather'" title="8 天天氣" hint="過去 10 年同一天的紀錄" open>
          <WeatherOverview />
        </FoldSection>
        <FoldSection
          v-if="group === 'road'"
          title="路上塞不塞"
          hint="2/27 去河口湖、3/03 去舞濱可能多花 1 小時"
          open
        >
          <TrafficOverview />
        </FoldSection>
      </div>
      <div v-if="sideSections.length" class="folds">
        <SectionFold v-for="section in sideSections" :key="section.id" :section="section" open />
      </div>
    </div>
  </div>
</template>

<style scoped>
.groups {
  position: sticky;
  z-index: 10;
  top: 0;
  display: grid;
  grid-auto-columns: 1fr;
  grid-auto-flow: column;
  gap: 2px;
  margin: var(--space-3) calc(var(--space-4) * -1) 0;
  padding: var(--space-2);
  border-bottom: 1px solid var(--color-line);
  background: var(--color-surface);
}

.groups__item {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: var(--tap);
  border-radius: var(--radius-sm);
  color: var(--color-text);
  font-weight: 700;
  text-decoration: none;
}

.groups__item--active {
  background: var(--color-navy);
  color: var(--color-on-navy);
}

@media (hover: hover) {
  .groups__item:not(.groups__item--active):hover {
    background: var(--color-soft);
  }
}

@media (min-width: 768px) {
  .groups {
    top: var(--space-4);
    margin-inline: 0;
    border: 1px solid var(--color-line);
    border-radius: var(--radius);
  }
}

.page__columns--single {
  grid-template-columns: minmax(0, 720px);
}

.folds {
  display: grid;
  align-content: start;
  gap: var(--space-3);
}
</style>
