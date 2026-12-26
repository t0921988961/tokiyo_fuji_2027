<script setup lang="ts">
import ContentBlock from '@/components/ContentBlock.vue'
import DocumentList from '@/components/DocumentList.vue'
import LinkList from '@/components/LinkList.vue'
import { documents, infoSources } from '@/data/documents'
</script>

<template>
  <div class="page">
    <h1 class="page__title">PDF 與資料來源</h1>
    <div class="page__columns">
      <section>
        <h2 class="page__heading">原始 PDF</h2>
        <ContentBlock
          class="notice"
          :block="{
            type: 'text',
            tone: 'care',
            heading: 'PDF 是最初的版本，請以網站為準',
            text: '之後的更新只會改網站，PDF 不會跟著改。',
          }"
        />
        <DocumentList :items="documents" />
      </section>
      <section>
        <h2 class="page__heading">資料來源</h2>
        <p class="page__hint">查於 2026/12/25－26。每天行程的來源在那一天的頁面裡。</p>
        <LinkList :links="infoSources" />
      </section>
    </div>
  </div>
</template>

<style scoped>
.notice {
  margin-bottom: var(--space-3);
}
</style>
