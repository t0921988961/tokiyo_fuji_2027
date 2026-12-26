import { dayPlans, daySummaries } from '@/data/days'

/** 旅行期間回傳當天是第幾天（以日本時間為準），其他時間回傳第一個有內容的日子 */
export function getDefaultDay(now = new Date()): number {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo' }).format(now)
  const current = daySummaries.find((summary) => summary.date === today)
  const firstReady = daySummaries.find((summary) => dayPlans[summary.day])
  return (current ?? firstReady)?.day ?? 1
}
