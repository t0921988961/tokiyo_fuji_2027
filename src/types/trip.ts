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
  links?: Link[]
}

export interface PlaceNote {
  place: PlaceId
  note: string
}

export interface Souvenir {
  name: string
  price: string
  note: string
}

export interface ShrineGuide {
  place: string
  tips: { title: string; text: string }[]
  souvenirs: Souvenir[]
  souvenirNote: string
  kidNote?: string
}

export interface Weather {
  station: string
  low: number
  high: number
  /** 2017 到 2026 年同一天的雨量（毫米） */
  rain: number[]
  forecastUrl: string
  forecastFrom: string
}

export interface DaySummary {
  day: number
  /** YYYY-MM-DD，日本當地日期 */
  date: string
  label: string
  weekday: string
  title: string
  mustKnow: string[]
}

export interface DayPlan {
  day: number
  hotel: PlaceNote
  alerts: string[]
  stops: Stop[]
  shortOnTime: string
  driving: string
  shrine?: ShrineGuide
  dinnerBackup: { reason: string; places: PlaceNote[] }
  sights: PlaceNote[]
  shops: PlaceNote[]
  rainy: PlaceNote[]
  weather: Weather
  sources: Link[]
}
