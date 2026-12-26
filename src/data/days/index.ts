import type { DayPlan, DaySummary } from '@/types/trip'
import { day1 } from './day1'
import { day2 } from './day2'
import { day3 } from './day3'
import { day4 } from './day4'
import { day5 } from './day5'
import { day6 } from './day6'
import { day7 } from './day7'
import { day8 } from './day8'

export const daySummaries: DaySummary[] = [
  {
    day: 1,
    date: '2027-02-27',
    label: '2/27',
    weekday: '六',
    title: '飛東京、買草莓、長崎公園',
    mustKnow: ['07:15 起飛', '長崎公園末班車 18:31'],
  },
  {
    day: 2,
    date: '2027-02-28',
    label: '2/28',
    weekday: '日',
    title: '河口湖纜車、遊湖船、大石公園',
    mustKnow: ['09:37 首班巴士往纜車', '大石公園末班車 18:27'],
  },
  {
    day: 3,
    date: '2027-03-01',
    label: '3/01',
    weekday: '一',
    title: '富士吉田老街、西湖',
    mustKnow: ['09:00 退房出發', '風穴到 16:30'],
  },
  {
    day: 4,
    date: '2027-03-02',
    label: '3/02',
    weekday: '二',
    title: '神社、忍野八海、山中湖',
    mustKnow: ['河馬船末班 15:15，要先預約'],
  },
  {
    day: 5,
    date: '2027-03-03',
    label: '3/03',
    weekday: '三',
    title: '富士野生動物園，到舞濱',
    mustKnow: ['動物園 10:00 開門', '最晚 15:30 入園'],
  },
  {
    day: 6,
    date: '2027-03-04',
    label: '3/04',
    weekday: '四',
    title: '東京迪士尼樂園',
    mustKnow: ['07:40 接駁車', '20:30 煙火'],
  },
  {
    day: 7,
    date: '2027-03-05',
    label: '3/05',
    weekday: '五',
    title: 'teamLab、豐洲 LaLaport',
    mustKnow: ['teamLab 門票還沒開賣'],
  },
  {
    day: 8,
    date: '2027-03-06',
    label: '3/06',
    weekday: '六',
    title: '退房，平安回家',
    mustKnow: ['09:00 退房出發', '12:15 起飛'],
  },
]

export const dayPlans: Record<number, DayPlan> = {
  1: day1,
  2: day2,
  3: day3,
  4: day4,
  5: day5,
  6: day6,
  7: day7,
  8: day8,
}
