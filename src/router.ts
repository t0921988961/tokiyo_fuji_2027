import { createRouter, createWebHistory } from 'vue-router'
import { getDefaultDay } from '@/composables/useTripToday'
import DayView from '@/views/DayView.vue'
import PlannedView from '@/views/PlannedView.vue'

const toDefaultDay = () => ({ name: 'day', params: { day: getDefaultDay() } })

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: toDefaultDay },
    {
      path: '/day/:day([1-8])',
      name: 'day',
      component: DayView,
      props: (route) => ({ day: Number(route.params.day) }),
    },
    { path: '/todo', name: 'todo', component: PlannedView, props: { title: '待辦' } },
    { path: '/charter', name: 'charter', component: PlannedView, props: { title: '包車' } },
    { path: '/info', name: 'info', component: PlannedView, props: { title: '實用資訊' } },
    { path: '/:pathMatch(.*)*', redirect: toDefaultDay },
  ],
  scrollBehavior: (_to, _from, saved) => saved ?? { top: 0 },
})
