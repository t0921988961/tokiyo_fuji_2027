import { onScopeDispose, ref } from 'vue'
import { daySummaries } from '@/data/days'
import type { DaySummary, Stop } from '@/types/trip'

/** 最後看的那一天，從其他頁回到「每日」時接著看 */
export const lastViewedDay = ref<number>()

const tokyoDate = (now: Date) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo' }).format(now)

/** 旅行期間的當天（以日本時間為準），其他時間沒有值 */
export function getToday(now = new Date()): DaySummary | undefined {
  const today = tokyoDate(now)
  return daySummaries.find((summary) => summary.date === today)
}

/** 離出發還有幾天，出發後是 0 或負數 */
export function getDaysToGo(now = new Date()): number {
  const day = 24 * 60 * 60 * 1000
  return Math.round((Date.parse(daySummaries[0]!.date) - Date.parse(tokyoDate(now))) / day)
}

/** 現在進行到哪一站。「接著」「傍晚」這類沒有幾點幾分的站無法判斷，會停在前一站 */
export function findCurrentStop(stops: Stop[], now: Date): string | undefined {
  // 用手機當地時間：在台灣出發時是台灣時間，到日本後是日本時間，和行程寫的一致
  const time = `${now.getHours()}`.padStart(2, '0') + ':' + `${now.getMinutes()}`.padStart(2, '0')
  return stops.filter((stop) => /^\d{2}:\d{2}$/.test(stop.time) && stop.time <= time).at(-1)?.id
}

/** 每分鐘更新的現在時間 */
export function useNow() {
  const now = ref(new Date())
  const timer = window.setInterval(() => (now.value = new Date()), 60_000)
  onScopeDispose(() => window.clearInterval(timer))
  return now
}
