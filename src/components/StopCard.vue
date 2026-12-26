<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import type { Payment, Stop } from '@/types/trip'
import AppIcon from './AppIcon.vue'
import InfoBadge from './InfoBadge.vue'
import MapButton from './MapButton.vue'

const props = defineProps<{ stop: Stop }>()

const paymentLabels: Record<Payment, { label: string; tone: 'ok' | 'care' | 'warn' }> = {
  cash: { label: '只收現金', tone: 'warn' },
  prepare: { label: '先備現金', tone: 'care' },
  card: { label: '可刷卡', tone: 'ok' },
}

const panelId = useId()
const expanded = ref(false)
const payment = computed(() => props.stop.payment && paymentLabels[props.stop.payment])
const hasMore = computed(() => Boolean(props.stop.details?.length || props.stop.links?.length))
</script>

<template>
  <li class="stop">
    <p v-if="stop.travel" class="stop__travel" :class="{ 'stop__travel--warn': stop.travel.warn }">
      {{ stop.travel.text }}
    </p>
    <span class="stop__time">{{ stop.time }}</span>
    <article class="stop__card">
      <h3 class="stop__title">{{ stop.title }}</h3>
      <p v-if="stop.summary">{{ stop.summary }}</p>
      <div class="stop__badges">
        <InfoBadge v-if="stop.pending" tone="care">待確認：{{ stop.pending }}</InfoBadge>
        <InfoBadge v-if="stop.deadline" tone="warn">{{ stop.deadline }}</InfoBadge>
        <InfoBadge v-if="stop.kid" :tone="stop.kid.level">5 歲：{{ stop.kid.label }}</InfoBadge>
        <InfoBadge v-if="stop.cost" tone="plain">{{ stop.cost }}</InfoBadge>
        <InfoBadge v-if="payment" :tone="payment.tone">{{ payment.label }}</InfoBadge>
        <InfoBadge v-if="stop.optional" tone="plain">時間不夠可跳過</InfoBadge>
      </div>
      <div v-if="stop.place || hasMore" class="stop__actions">
        <MapButton v-if="stop.place" :place="stop.place" />
        <button
          v-if="hasMore"
          type="button"
          class="stop__toggle"
          :aria-expanded="expanded"
          :aria-controls="panelId"
          @click="expanded = !expanded"
        >
          {{ expanded ? '收起' : '詳細說明' }}
          <AppIcon name="chevron" :class="{ 'stop__chevron--open': expanded }" />
        </button>
      </div>
      <div v-if="hasMore" v-show="expanded" :id="panelId" class="stop__details">
        <ul>
          <li v-for="detail in stop.details" :key="detail">{{ detail }}</li>
        </ul>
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
    </article>
  </li>
</template>

<style scoped>
.stop {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  column-gap: var(--space-3);
  row-gap: var(--space-2);
}

.stop__time {
  padding-top: var(--space-3);
  color: var(--color-navy);
  font-size: var(--text-lg);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  text-align: right;
  white-space: nowrap;
}

.stop__travel {
  grid-column: 2;
  padding-left: var(--space-3);
  border-left: 3px solid var(--color-line);
  color: var(--color-muted);
}

.stop__travel--warn {
  border-color: var(--color-warn);
  color: var(--color-warn);
  font-weight: 700;
}

.stop__card {
  grid-column: 2;
  padding: var(--space-3) var(--space-4) var(--space-4);
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-surface);
}

.stop__title {
  font-size: var(--text-lg);
}

.stop__badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: var(--space-2);
}

.stop__badges:empty {
  display: none;
}

.stop__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-3);
}

.stop__toggle {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  min-height: var(--tap);
  padding: 0 var(--space-3);
  border: 0;
  border-radius: var(--radius-sm);
  background: none;
  color: var(--color-link);
  font-weight: 700;
  cursor: pointer;
}

.stop__toggle:first-child {
  margin-left: calc(var(--space-3) * -1);
}

.stop__chevron--open {
  transform: rotate(180deg);
}

.stop__details {
  margin-top: var(--space-3);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-line);
}

.stop__details ul {
  display: grid;
  gap: var(--space-1);
  padding-left: 1.2em;
  list-style: disc;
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
</style>
