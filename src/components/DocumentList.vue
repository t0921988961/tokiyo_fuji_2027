<script setup lang="ts">
import type { TripDocument } from '@/data/documents'
import InfoBadge from './InfoBadge.vue'

defineProps<{ items: TripDocument[] }>()

const urlOf = (file: string) => `${import.meta.env.BASE_URL}pdf/${file}`
</script>

<template>
  <ul class="docs">
    <li v-for="item in items" :key="item.file" class="doc">
      <b class="doc__title">{{ item.title }}</b>
      <p>{{ item.note }}</p>
      <p class="doc__meta">
        <InfoBadge tone="care">建立於 {{ item.createdAt }}</InfoBadge>
        {{ item.pages }} 頁，{{ item.size }}
      </p>
      <div class="doc__actions">
        <a
          class="doc__button doc__button--main"
          :href="urlOf(item.file)"
          :download="item.downloadName"
          :aria-label="`下載${item.title} PDF`"
          >下載</a
        >
        <a
          class="doc__button"
          :href="urlOf(item.file)"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`打開${item.title} PDF`"
          >打開看</a
        >
      </div>
    </li>
  </ul>
</template>

<style scoped>
.docs {
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-surface);
  box-shadow: var(--shadow);
}

.doc {
  padding: var(--space-4);
}

.doc + .doc {
  border-top: 1px solid var(--color-line);
}

.doc__title {
  color: var(--color-navy);
}

.doc__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1) var(--space-2);
  margin-top: var(--space-1);
  color: var(--color-muted);
}

.doc__actions {
  display: flex;
  gap: var(--space-2);
  margin-top: var(--space-2);
}

.doc__button {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap);
  padding: 0 var(--space-4);
  border: 1px solid var(--color-link);
  border-radius: var(--radius-sm);
  font-weight: 700;
  text-decoration: none;
}

.doc__button--main {
  background: var(--color-link);
  color: var(--color-on-navy);
}
</style>
