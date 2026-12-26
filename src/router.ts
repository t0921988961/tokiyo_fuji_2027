import { createRouter, createWebHashHistory } from 'vue-router'
import { getToday, lastViewedDay } from '@/composables/useTripToday'
import { infoGroups } from '@/data/info'
import CharterView from '@/views/CharterView.vue'
import DayView from '@/views/DayView.vue'
import DocumentsView from '@/views/DocumentsView.vue'
import InfoView from '@/views/InfoView.vue'
import OverviewView from '@/views/OverviewView.vue'
import TodoView from '@/views/TodoView.vue'
import ToiletView from '@/views/ToiletView.vue'

/** 旅行期間直接看當天，其他時間先看總覽 */
const toHome = () => {
  const today = getToday()
  return today ? { name: 'day', params: { day: today.day } } : { name: 'overview' }
}

export const router = createRouter({
  // GitHub Pages 沒有轉址功能，網址用 # 才能重新整理和直接分享某一天
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: toHome },
    { path: '/overview', name: 'overview', component: OverviewView },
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
    { path: '/toilet', name: 'toilet', component: ToiletView },
    { path: '/pdf', name: 'pdf', component: DocumentsView },
    { path: '/:pathMatch(.*)*', redirect: toHome },
  ],
  scrollBehavior: (_to, _from, saved) => saved ?? { top: 0 },
})

router.afterEach((to) => {
  if (to.name === 'day') lastViewedDay.value = Number(to.params.day)
})
