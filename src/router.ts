import { createRouter, createWebHashHistory } from 'vue-router'
import { getDefaultDay } from '@/composables/useTripToday'
import { infoGroups } from '@/data/info'
import CharterView from '@/views/CharterView.vue'
import DayView from '@/views/DayView.vue'
import DocumentsView from '@/views/DocumentsView.vue'
import InfoView from '@/views/InfoView.vue'
import TodoView from '@/views/TodoView.vue'

const toDefaultDay = () => ({ name: 'day', params: { day: getDefaultDay() } })

export const router = createRouter({
  // GitHub Pages 沒有轉址功能，網址用 # 才能重新整理和直接分享某一天
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: toDefaultDay },
    {
      path: '/day/:day([1-8])',
      name: 'day',
      component: DayView,
      props: (route) => ({ day: Number(route.params.day) }),
    },
    { path: '/todo', name: 'todo', component: TodoView },
    { path: '/charter', name: 'charter', component: CharterView },
    {
      path: `/info/:group(${infoGroups.map((group) => group.id).join('|')})?`,
      name: 'info',
      component: InfoView,
      props: (route) => ({ group: route.params.group || infoGroups[0].id }),
    },
    { path: '/pdf', name: 'pdf', component: DocumentsView },
    { path: '/:pathMatch(.*)*', redirect: toDefaultDay },
  ],
  scrollBehavior: (_to, _from, saved) => saved ?? { top: 0 },
})
