<script setup lang="ts">
import { computed } from 'vue'
import type { Todo } from '@/data/todos'
import InfoBadge from './InfoBadge.vue'
import PhoneText from './PhoneText.vue'

const props = defineProps<{ items: Todo[]; hideTag?: boolean }>()

/** 完成的排到最後 */
const sorted = computed(() =>
  [...props.items].sort((a, b) => Number(Boolean(a.done)) - Number(Boolean(b.done))),
)
</script>

<template>
  <ul class="todos">
    <li v-for="item in sorted" :key="item.title" class="todo" :class="{ 'todo--done': item.done }">
      <p v-if="!hideTag" class="todo__tag">{{ item.tag }}</p>
      <h4 class="todo__title">{{ item.title }}</h4>
      <InfoBadge v-if="item.done" tone="ok">完成</InfoBadge>
      <p v-if="item.note" class="todo__note"><PhoneText :text="item.note" /></p>
      <a
        v-if="item.link"
        class="todo__link"
        :href="item.link.url"
        target="_blank"
        rel="noopener noreferrer"
        >{{ item.link.label }}</a
      >
    </li>
  </ul>
</template>

<style scoped>
.todos {
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-surface);
  box-shadow: var(--shadow);
}

.todo {
  padding: var(--space-4);
}

.todo + .todo {
  border-top: 1px solid var(--color-line);
}

.todo__tag {
  color: var(--color-care);
  font-size: var(--text-sm);
  font-weight: 600;
}

.todo__title {
  margin: 0;
  color: var(--color-navy);
  font-size: var(--text-md);
  line-height: 1.5;
}

.todo__note {
  color: var(--color-muted);
}

.todo--done .todo__title {
  color: var(--color-muted);
  text-decoration: line-through;
}

.todo__link {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap);
  margin-bottom: calc(var(--space-2) * -1);
}
</style>
