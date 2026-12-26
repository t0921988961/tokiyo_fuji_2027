<script setup lang="ts">
import TodoList from '@/components/TodoList.vue'
import { bookings, questions, type Todo } from '@/data/todos'

const left = (items: Todo[]) => items.filter((item) => !item.done).length

/** 同一個對象的問題放一起，一次問完 */
const questionGroups = [...new Set(questions.map((item) => item.tag))].map((who) => ({
  who,
  items: questions.filter((item) => item.tag === who),
}))
</script>

<template>
  <div class="page">
    <h1 class="page__title">待辦</h1>
    <div class="page__columns">
      <section>
        <h2 class="page__heading">要訂的票和付款</h2>
        <p class="page__hint">還有 {{ left(bookings) }} 件，照時間排。時間都是台灣時間</p>
        <TodoList :items="bookings" />
      </section>
      <section>
        <h2 class="page__heading">要問的問題</h2>
        <p class="page__hint">還有 {{ left(questions) }} 件，12 月底前問完</p>
        <div class="groups">
          <section v-for="group in questionGroups" :key="group.who">
            <h3 class="groups__title">問{{ group.who }}</h3>
            <TodoList :items="group.items" hide-tag />
          </section>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.groups {
  display: grid;
  gap: var(--space-5);
}

.groups__title {
  margin-bottom: var(--space-2);
  font-size: var(--text-lg);
}
</style>
