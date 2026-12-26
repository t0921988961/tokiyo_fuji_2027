<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import type { Payment, Stop } from '@/types/trip'
import AppIcon from './AppIcon.vue'
import InfoBadge from './InfoBadge.vue'
import MapButton from './MapButton.vue'
import PhoneText from './PhoneText.vue'
import ShopLinks from './ShopLinks.vue'

const props = defineProps<{ stop: Stop; current?: boolean }>()

const paymentLabels: Record<Payment, { label: string; tone: 'ok' | 'care' | 'warn' }> = {
  cash: { label: '只收現金', tone: 'warn' },
  prepare: { label: '先備現金', tone: 'care' },
  card: { label: '可刷卡', tone: 'ok' },
}

const panelId = useId()
const expanded = ref(false)
const payment = computed(() => props.stop.payment && paymentLabels[props.stop.payment])
const hasMore = computed(() =>
  Boolean(props.stop.details?.length || props.stop.shops?.length || props.stop.links?.length),
)
const hasBadges = computed(() => {
  const { pending, deadline, kid, cost, optional } = props.stop
  return Boolean(pending || deadline || kid || cost || optional || payment.value)
})
</script>

<template>
  <li class="stop">
    <p v-if="stop.travel" class="stop__travel" :class="{ 'stop__travel--warn': stop.travel.warn }">
      {{ stop.travel.text }}
    </p>
    <article
      :id="current ? 'now' : undefined"
      class="stop__card"
      :class="{ 'stop__card--current': current }"
    >
      <p class="stop__time">
        {{ stop.time }}
        <span v-if="current" class="stop__now">現在</span>
      </p>
      <h3 class="stop__title">{{ stop.title }}</h3>
      <MapButton v-if="stop.place" class="stop__map" :place="stop.place" compact />
      <div class="stop__body">
        <p v-if="stop.summary">{{ stop.summary }}</p>
        <div v-if="hasBadges || hasMore" class="stop__foot">
          <div v-if="hasBadges" class="stop__badges">
            <InfoBadge v-if="stop.pending" tone="care">待確認：{{ stop.pending }}</InfoBadge>
            <InfoBadge v-if="stop.deadline" tone="warn">{{ stop.deadline }}</InfoBadge>
            <InfoBadge v-if="payment && payment.tone !== 'ok'" :tone="payment.tone">{{
              payment.label
            }}</InfoBadge>
            <InfoBadge v-if="stop.kid" :tone="stop.kid.level">5 歲：{{ stop.kid.label }}</InfoBadge>
            <InfoBadge v-if="payment?.tone === 'ok'" tone="ok">{{ payment.label }}</InfoBadge>
            <InfoBadge v-if="stop.cost" tone="plain">{{ stop.cost }}</InfoBadge>
            <InfoBadge v-if="stop.optional" tone="plain">時間不夠可跳過</InfoBadge>
          </div>
          <button
            v-if="hasMore"
            type="button"
            class="stop__toggle"
            :aria-expanded="expanded"
            :aria-controls="panelId"
            :aria-label="`${stop.title}，${expanded ? '收起說明' : '詳細說明'}`"
            @click="expanded = !expanded"
          >
            {{ expanded ? '收起' : '說明' }}
            <AppIcon name="chevron" :class="{ 'stop__chevron--open': expanded }" />
          </button>
        </div>
        <div v-if="hasMore" v-show="expanded" :id="panelId" class="stop__details">
          <ul v-if="stop.details" class="stop__list">
            <li v-for="detail in stop.details" :key="detail"><PhoneText :text="detail" /></li>
          </ul>
          <ShopLinks v-if="stop.shops" :shops="stop.shops" class="stop__shops" />
          <p v-if="stop.links" class="stop__links">
            <a
              v-for="link in stop.links"
              :key="link.url"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              >{{ link.label }}</a
            >
          </p>
        </div>
      </div>
    </article>
  </li>
</template>

<style scoped>
.stop__travel {
  margin: 0 0 var(--space-3) var(--space-4);
  padding-left: var(--space-3);
  border-left: 3px solid var(--color-line);
  color: var(--color-muted);
}

.stop__travel--warn {
  border-color: var(--color-warn);
  color: var(--color-warn);
  font-weight: 600;
}

.stop__card {
  display: grid;
  grid-template-areas:
    'time map'
    'title map'
    'body body';
  grid-template-columns: minmax(0, 1fr) auto;
  column-gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-surface);
  box-shadow: var(--shadow);
  /* 跳到現在這一站時，不要被上方的日期列蓋住 */
  scroll-margin-top: 84px;
}

.stop__card--current {
  border-color: var(--color-navy);
  box-shadow: 0 0 0 2px var(--color-navy);
}

.stop__time {
  grid-area: time;
  color: var(--color-navy);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.stop__now {
  margin-left: var(--space-2);
  padding: 2px 10px;
  border-radius: 6px;
  background: var(--color-navy);
  color: var(--color-on-navy);
  font-size: var(--text-sm);
}

.stop__map {
  grid-area: map;
  align-self: start;
}

.stop__body {
  grid-area: body;
  min-width: 0;
}

.stop__title {
  grid-area: title;
  margin-bottom: 2px;
  font-size: var(--text-lg);
}

.stop__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0 var(--space-3);
}

.stop__badges {
  display: flex;
  flex: 1 1 200px;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px var(--space-3);
  /* 只有一行時和「說明」一樣高 */
  min-height: var(--tap);
  padding: var(--space-2) 0;
}

.stop__toggle {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  min-height: var(--tap);
  margin: 0 calc(var(--space-2) * -1) 0 auto;
  padding: 0 var(--space-2);
  border: 0;
  border-radius: var(--radius-sm);
  background: none;
  color: var(--color-link);
  font-weight: 600;
  cursor: pointer;
}

.stop__chevron--open {
  transform: rotate(180deg);
}

.stop__details {
  margin-top: var(--space-2);
  padding: var(--space-3) 0 var(--space-1);
  border-top: 1px solid var(--color-line);
}

.stop__list {
  display: grid;
  gap: var(--space-2);
  padding-left: 1.2em;
  list-style: disc;
}

.stop__shops {
  margin-top: var(--space-3);
}

.stop__links {
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--space-5);
}

.stop__links a {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap);
}

@media (hover: hover) {
  .stop__toggle:hover {
    background: var(--color-soft);
  }
}

@media (min-width: 768px) {
  .stop__travel {
    margin-left: calc(var(--space-5) + 76px);
  }

  .stop__card {
    grid-template-areas:
      'time title map'
      '. body map';
    grid-template-columns: 76px minmax(0, 1fr) auto;
    column-gap: var(--space-4);
    padding: var(--space-4) var(--space-5);
  }

  .stop__time {
    color: var(--color-navy);
    font-size: var(--text-lg);
    line-height: 1.35;
  }

  .stop__now {
    display: table;
    margin: var(--space-1) 0 0;
  }
}
</style>
