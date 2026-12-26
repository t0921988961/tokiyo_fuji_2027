<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import ContentBlock from '@/components/ContentBlock.vue'
import { useNearbySearch } from '@/composables/useNearbySearch'
import { getToday } from '@/composables/useTripToday'
import { daySummaries } from '@/data/days'
import { toiletsByDay } from '@/data/toilets'

const { status, locate, searchUrl } = useNearbySearch()

const today = getToday()?.day
const groups = toiletsByDay
  .map(({ day, items }) => {
    const { label, weekday } = daySummaries.find((summary) => summary.day === day)!
    return { day, items, title: day === today ? `今天 ${label}` : `${label}（${weekday}）` }
  })
  // 當天的放最前面
  .sort((a, b) => Number(b.day === today) - Number(a.day === today))
</script>

<template>
  <div class="page">
    <h1 class="page__title">找廁所</h1>

    <div class="search">
      <p class="search__status" role="status">
        <template v-if="status === 'locating'">正在找你的位置…</template>
        <template v-else-if="status === 'ready'">已找到你的位置</template>
        <template v-else>
          沒有拿到你的位置，搜尋結果可能不在附近。請允許瀏覽器使用位置，再按
          <button type="button" class="search__retry" @click="locate">重新定位</button>
        </template>
      </p>
      <div class="search__buttons">
        <!-- 日文「トイレ」實測找到最多，中文「廁所」常常只有 0 到 1 個 -->
        <a
          class="search__button search__button--main"
          :href="searchUrl('トイレ')"
          target="_blank"
          rel="noopener noreferrer"
        >
          <AppIcon name="toilet" />找最近的廁所
        </a>
        <a
          class="search__button"
          :href="searchUrl('コンビニ')"
          target="_blank"
          rel="noopener noreferrer"
        >
          <AppIcon name="pin" />找便利商店
        </a>
      </div>
    </div>

    <div class="page__columns">
      <section>
        <h2 class="page__heading">景點旁的廁所</h2>
        <p class="page__hint">距離是直線，走路會更遠。2026/12/26 查，冬天不一定都有開。</p>
        <div class="card">
          <ContentBlock
            v-for="group in groups"
            :key="group.day"
            :block="{ type: 'items', heading: group.title, items: group.items }"
          />
        </div>
      </section>
      <section>
        <h2 class="page__heading">帶小孩</h2>
        <ContentBlock
          class="card"
          :block="{
            type: 'items',
            items: [
              { title: '每次上車前先上', note: '包車路上不一定能馬上停' },
              {
                title: '找「多目的トイレ」',
                note: '多功能廁所，空間大，大人可以一起進去。標示通常有輪椅圖案',
              },
              {
                title: '借便利商店的廁所',
                note: '不是每家都能借。先問店員「トイレを借りてもいいですか」，或直接把這句給店員看',
              },
              {
                title: '動物園、迪士尼、LaLaport、機場',
                note: '裡面都有廁所，看現場標示比查地圖快',
              },
            ],
          }"
        />
      </section>
    </div>
  </div>
</template>

<style scoped>
.search {
  margin-top: var(--space-3);
}

.search__status {
  color: var(--color-muted);
}

.search__retry {
  min-height: var(--tap);
  padding: 0 var(--space-1);
  border: 0;
  background: none;
  color: var(--color-link);
  font-weight: 700;
  text-decoration: underline;
  cursor: pointer;
}

.search__buttons {
  display: grid;
  gap: var(--space-3);
  max-width: 480px;
  margin-top: var(--space-3);
}

.search__button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: 52px;
  border: 1px solid var(--color-link);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  font-weight: 700;
  text-decoration: none;
}

.search__button--main {
  min-height: 72px;
  background: var(--color-link);
  color: var(--color-on-navy);
  font-size: var(--text-xl);
}

.card {
  padding: var(--space-4);
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-surface);
  box-shadow: var(--shadow);
}
</style>
