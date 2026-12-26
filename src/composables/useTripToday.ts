import { daySummaries } from '@/data/days'

/** 旅行期間回傳當天是第幾天（以日本時間為準），其他時間回傳第 1 天 */
export function getDefaultDay(now = new Date()): number {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo' }).format(now)
  return daySummaries.find((summary) => summary.date === today)?.day ?? 1
}
