<script setup lang="ts">
import type { TripDocument } from '@/data/documents'

defineProps<{ items: TripDocument[] }>()

const urlOf = (file: string) => `${import.meta.env.BASE_URL}pdf/${file}`
</script>

<template>
  <ul>
    <li v-for="item in items" :key="item.file" class="doc">
      <b class="doc__title">{{ item.title }}</b>
      <p>{{ item.note }}</p>
      <p class="doc__meta">建立於 {{ item.createdAt }}，{{ item.pages }} 頁，{{ item.size }}</p>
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
.doc {
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--color-line);
}

.doc:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

.doc__title {
  color: var(--color-navy);
}

.doc__meta {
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
  color: #fff;
}
</style>
