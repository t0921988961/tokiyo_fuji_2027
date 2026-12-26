<script setup lang="ts">
import { places } from '@/data/places'
import type { Block } from '@/types/trip'
import InfoBadge from './InfoBadge.vue'
import LinkButton from './LinkButton.vue'
import MapButton from './MapButton.vue'
import PhoneText from './PhoneText.vue'
import ShopLinks from './ShopLinks.vue'

defineProps<{ block: Block }>()

const imageSearchUrl = (productName: string) =>
  `https://search.yahoo.co.jp/image/search?p=${encodeURIComponent(productName)}`
</script>

<template>
  <div class="block">
    <h3 v-if="block.heading && block.type !== 'text'" class="block__heading">
      {{ block.heading }}
    </h3>

    <p v-if="block.type === 'text'" :class="block.tone && ['callout', `callout--${block.tone}`]">
      <b v-if="block.heading" class="callout__title">{{ block.heading }}</b>
      <PhoneText :text="block.text" />
    </p>

    <ol v-else-if="block.type === 'steps'" class="steps">
      <li v-for="step in block.items" :key="step.title">
        <b>{{ step.title }}</b>
        <p><PhoneText :text="step.text" /></p>
      </li>
    </ol>

    <template v-else>
      <p v-if="block.hint" class="block__hint">{{ block.hint }}</p>
      <ShopLinks v-if="block.shops" :shops="block.shops" class="block__shops" />
      <ul>
        <li v-for="item in block.items" :key="item.place ?? item.title" class="item">
          <b class="item__title">{{ item.title ?? (item.place && places[item.place].name) }}</b>
          <MapButton v-if="item.place" :place="item.place" compact />
          <LinkButton
            v-else-if="item.productName"
            :href="imageSearchUrl(item.productName)"
            icon="image"
            compact
            :aria-label="`看圖片：${item.title}`"
            >圖片</LinkButton
          >
          <span v-else-if="item.meta" class="item__meta">{{ item.meta }}</span>
          <p v-if="item.productName" class="item__product" lang="ja">{{ item.productName }}</p>
          <div v-if="item.badges" class="item__badges">
            <InfoBadge v-for="badge in item.badges" :key="badge.label" :tone="badge.tone">{{
              badge.label
            }}</InfoBadge>
          </div>
          <p v-if="item.note" class="item__note"><PhoneText :text="item.note" /></p>
        </li>
      </ul>
    </template>
  </div>
</template>

<style scoped>
.block + .block {
  margin-top: var(--space-5);
}

.block__heading {
  font-size: var(--text-lg);
}

.block__hint {
  color: var(--color-muted);
  font-size: var(--text-sm);
}

.block__shops {
  margin: var(--space-2) 0;
}

.callout {
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-sm);
}

.callout--plain {
  background: var(--color-soft);
}

.callout--care {
  background: var(--color-care-bg);
}

.callout--warn {
  background: var(--color-warn-bg);
}

.callout__title {
  display: block;
}

.callout--warn .callout__title {
  color: var(--color-warn);
}

.steps {
  display: grid;
  gap: var(--space-3);
  padding-left: 1.4em;
  list-style: decimal;
}

.steps li::marker {
  color: var(--color-navy);
  font-weight: 700;
}

.item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: var(--space-3);
  row-gap: var(--space-1);
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--color-line);
}

.item:first-child {
  padding-top: var(--space-1);
}

.item:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

.item__title {
  color: var(--color-navy);
}

.item__meta {
  color: var(--color-navy);
  font-weight: 700;
  text-align: right;
}

.item__product {
  grid-column: 1 / -1;
  color: var(--color-muted);
  font-size: var(--text-sm);
}

.item__badges {
  display: flex;
  flex-wrap: wrap;
  grid-column: 1 / -1;
  gap: 6px;
}

.item__note {
  grid-column: 1 / -1;
}
</style>
