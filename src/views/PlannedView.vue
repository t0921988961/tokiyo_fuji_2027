<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <section class="planned">
    <h1>{{ title }}</h1>
    <p>Day 3 的樣子確認後，再做這一頁。</p>
  </section>
</template>

<style scoped>
.planned {
  padding: var(--space-5) 0;
}

.planned h1 {
  font-size: var(--text-xl);
}
</style>
