<script setup lang="ts">
import { computed } from 'vue'
import { places } from '@/data/places'
import type { Section } from '@/types/trip'
import ContentBlock from './ContentBlock.vue'
import FoldSection from './FoldSection.vue'

const props = defineProps<{ section: Section; open?: boolean }>()

const hint = computed(
  () =>
    props.section.hint ??
    props.section.blocks
      .flatMap((block) => (block.type === 'items' ? block.items : []))
      .map((item) => item.title ?? (item.place ? places[item.place].name : ''))
      .join('、'),
)
</script>

<template>
  <FoldSection :id="section.id" :title="section.title" :hint="hint" :open="open">
    <ContentBlock v-for="(block, index) in section.blocks" :key="index" :block="block" />
  </FoldSection>
</template>
