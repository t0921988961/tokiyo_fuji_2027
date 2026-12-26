<script setup lang="ts">
import type { Todo } from '@/data/todos'
import InfoBadge from './InfoBadge.vue'

defineProps<{ items: Todo[] }>()
</script>

<template>
  <ul class="todos">
    <li v-for="item in items" :key="item.title" class="todo" :class="{ 'todo--done': item.done }">
      <div class="todo__tags">
        <InfoBadge tone="plain">{{ item.tag }}</InfoBadge>
        <InfoBadge :tone="item.done ? 'ok' : 'care'">{{ item.done ? '完成' : '還沒' }}</InfoBadge>
      </div>
      <h3 class="todo__title">{{ item.title }}</h3>
      <p v-if="item.note">{{ item.note }}</p>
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
  display: grid;
  gap: var(--space-3);
}

.todo {
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-surface);
}

.todo--done {
  background: none;
}

.todo--done .todo__title {
  color: var(--color-muted);
  text-decoration: line-through;
}

.todo__tags {
  display: flex;
  justify-content: space-between;
  gap: var(--space-2);
  margin-bottom: var(--space-2);
}

.todo__title {
  font-size: var(--text-lg);
}

.todo__link {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap);
}
</style>
