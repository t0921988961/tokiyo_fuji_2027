<script setup lang="ts">
import TodoList from '@/components/TodoList.vue'
import { bookings, questions, type Todo } from '@/data/todos'

const left = (items: Todo[]) => items.filter((item) => !item.done).length
</script>

<template>
  <div class="page">
    <h1 class="page__title">待辦</h1>
    <div class="page__columns">
      <section>
        <h2 class="page__heading">要訂的票和付款</h2>
        <p class="page__hint">還有 {{ left(bookings) }} 件。時間都是台灣時間</p>
        <TodoList :items="bookings" />
      </section>
      <section>
        <h2 class="page__heading">要問的問題</h2>
        <p class="page__hint">還有 {{ left(questions) }} 件，12 月底前問完</p>
        <TodoList :items="questions" />
      </section>
    </div>
  </div>
</template>
