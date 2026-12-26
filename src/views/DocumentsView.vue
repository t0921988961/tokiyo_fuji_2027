<script setup lang="ts">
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
        <p class="page__hint">
          PDF 是建立當天的版本，之後的更新只改網頁。兩邊不一樣時，以網頁為準。下載後沒網路也能看。
        </p>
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
