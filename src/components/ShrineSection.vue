<script setup lang="ts">
import type { ShrineGuide } from '@/types/trip'

defineProps<{ guide: ShrineGuide }>()
</script>

<template>
  <ol class="tips">
    <li v-for="tip in guide.tips" :key="tip.title">
      <b>{{ tip.title }}</b>
      <p>{{ tip.text }}</p>
    </li>
  </ol>
  <h3 class="heading">{{ guide.place }}必買</h3>
  <p class="note">{{ guide.souvenirNote }}</p>
  <ul class="goods">
    <li v-for="item in guide.souvenirs" :key="item.name" class="goods__item">
      <b>{{ item.name }}</b>
      <span class="goods__price">{{ item.price }}</span>
      <p class="goods__note">{{ item.note }}</p>
    </li>
  </ul>
  <p v-if="guide.kidNote" class="kid"><b>小孩會喜歡</b><br />{{ guide.kidNote }}</p>
</template>

<style scoped>
.tips {
  display: grid;
  gap: var(--space-3);
  padding-left: 1.4em;
  list-style: decimal;
}

.tips li::marker {
  color: var(--color-navy);
  font-weight: 700;
}

.heading {
  margin-top: var(--space-5);
  font-size: var(--text-lg);
}

.note {
  color: var(--color-muted);
  font-size: var(--text-sm);
}

.goods__item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  column-gap: var(--space-3);
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--color-line);
}

.goods__price {
  color: var(--color-navy);
  font-weight: 700;
}

.goods__note {
  grid-column: 1 / -1;
}

.kid {
  margin-top: var(--space-4);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-sm);
  background: var(--color-soft);
}
</style>
