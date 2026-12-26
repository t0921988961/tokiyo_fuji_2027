import type { HotelId } from '@/data/hotels'
import type { PlaceId } from '@/data/places'

export interface Link {
  label: string
  url: string
}

/** ok：5 歲可以玩；care：可以去，但要牽好或留意 */
export interface KidNote {
  level: 'ok' | 'care'
  label: string
}

/** cash：只收現金；prepare：沒查到能不能刷卡，先備現金；card：可以刷卡 */
export type Payment = 'cash' | 'prepare' | 'card'

export interface Stop {
  id: string
  time: string
  title: string
  summary?: string
  place?: PlaceId
  kid?: KidNote
  cost?: string
  payment?: Payment
  /** 錯過就進不去的時間 */
  deadline?: string
  /** 時間不夠時可以放掉 */
  optional?: boolean
  /** 還沒問到答案的事 */
  pending?: string
  /** 怎麼到這一站；warn 代表容易塞車 */
  travel?: { text: string; warn?: boolean }
  details?: string[]
  /** 這一站會逛的店，每家一個地圖按鈕 */
  shops?: PlaceId[]
  links?: Link[]
}

export interface Badge {
  label: string
  tone: 'ok' | 'care' | 'warn' | 'plain'
}

interface ItemBase {
  badges?: Badge[]
  note?: string
}

/** 清單的一列：地點會帶出名稱和地圖按鈕，其他項目要自己寫名稱 */
export type Item = ItemBase &
  (
    | { place: PlaceId; title?: string; meta?: never; productName?: never }
    | { place?: never; title: string; meta?: string; productName?: never }
    /** productName 是日文品名：給店員看，也用來搜尋圖片 */
    | { place?: never; title: string; meta?: never; productName: string }
  )

export type Block =
  | { type: 'text'; heading?: string; text: string; tone?: 'warn' | 'care' | 'plain' }
  /** shops：這一組東西在哪些店買，每家一個地圖按鈕 */
  | { type: 'items'; heading?: string; hint?: string; shops?: PlaceId[]; items: Item[] }
  | { type: 'steps'; heading?: string; items: { title: string; text: string }[] }

export interface Section {
  id: string
  title: string
  /** 收起來時顯示的摘要，沒寫就列出項目名稱 */
  hint?: string
  /** main：放在行程下面；side：桌機放右欄 */
  area: 'main' | 'side'
  openOnDesktop?: boolean
  /** 手機最上面的快速按鈕名稱 */
  shortcut?: string
  blocks: Block[]
}

export interface Weather {
  station: string
  low: number
  high: number
  /** 2017 到 2026 年同一天的雨量（毫米） */
  rain: number[]
  forecastUrl: string
  forecastFrom: string
  /** 看這天天氣時要多知道的事 */
  note?: string
}

export interface DaySummary {
  day: number
  /** YYYY-MM-DD，日本當地日期 */
  date: string
  label: string
  weekday: string
  title: string
}

export interface DayPlan {
  day: number
  /** 入住、退房、早晚餐寫在 hotels.ts，note 只寫當天才要知道的事 */
  hotel?: { place: HotelId; note?: string }
  /** 當天要注意的事，每日頁和總覽都會顯示 */
  alerts: string[]
  stops: Stop[]
  notes: { title: string; text: string }[]
  sections: Section[]
  weather: Weather
  sources: Link[]
}

export type TrafficLevel = 'smooth' | 'slow' | 'jam'

export interface TrafficLeg {
  day: number
  route: string
  depart: string
  duration: string
  level: TrafficLevel
  /** 塞車時可能多花 1 小時 */
  mayAddHour?: boolean
  note?: string
}
