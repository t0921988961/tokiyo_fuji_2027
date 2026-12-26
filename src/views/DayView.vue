<script setup lang="ts">
import { computed } from 'vue'
import DayPicker from '@/components/DayPicker.vue'
import DayContent from '@/components/DayContent.vue'
import { dayPlans, daySummaries } from '@/data/days'

const props = defineProps<{ day: number }>()
const summary = computed(() => daySummaries.find((item) => item.day === props.day)!)
const plan = computed(() => dayPlans[props.day])
</script>

<template>
  <div class="layout">
    <DayPicker :current="day" />
    <DayContent v-if="plan" :key="day" :summary="summary" :plan="plan" />
    <section v-else class="planned">
      <h1>Day {{ summary.day }}，{{ summary.label }}（{{ summary.weekday }}）</h1>
      <p>{{ summary.title }}</p>
      <ul>
        <li v-for="item in summary.mustKnow" :key="item">{{ item }}</li>
      </ul>
      <p class="planned__note">Day 3 的樣子確認後，再放這天的完整內容。</p>
    </section>
  </div>
</template>

<style scoped>
.planned {
  padding: var(--space-5) 0;
}

.planned h1 {
  font-size: var(--text-xl);
}

.planned ul {
  margin: var(--space-3) 0;
  padding-left: 1.2em;
  list-style: disc;
}

.planned__note {
  color: var(--color-muted);
}

@media (min-width: 768px) {
  .layout {
    display: grid;
    grid-template-columns: 184px minmax(0, 1fr);
    gap: var(--space-5);
  }

  .planned {
    padding-top: 0;
  }
}
</style>
