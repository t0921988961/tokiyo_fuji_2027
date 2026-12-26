import type { PlaceId } from './places'

export interface Hotel {
  stay: string
  checkIn: string
  checkOut: string
  breakfast: string
  dinner: string
  /** 入住前要知道的事 */
  notes?: string[]
}

/** 住宿規定只寫在這裡，每日頁和「機酒」共用。早晚餐以 2 大 1 小的訂房信為準 */
export const hotels = {
  newCentury: {
    stay: '2/27－3/01，2 晚',
    checkIn: '2/27（六）15:00－19:00',
    checkOut: '3/01（一）11:00 前',
    breakfast: '大人有附，小孩沒有',
    dinner: '大人有附，小孩已加點',
    notes: [
      '超過 18:00 才到要先打電話：0555-72-1422',
      '入住時付小孩的晚餐和棉被，2 晚共 6,820 日圓，可刷卡',
    ],
  },
  meguFuji: {
    stay: '3/01－3/03，2 晚',
    checkIn: '3/01（一）16:00 起',
    checkOut: '3/03（三）11:00 前',
    breakfast: '沒有，前一晚先買',
    dinner: '沒有',
    notes: ['訂房網站寫要先去另一棟 Megu Fuji 2021 辦入住，櫃檯 8:00－20:00，還要跟民宿確認'],
  },
  maihamaView: {
    stay: '3/03－3/06，3 晚',
    checkIn: '3/03（三）15:00 起',
    checkOut: '3/06（六）12:00 前',
    breakfast: '訂房信沒寫有附，前一晚先買',
    dinner: '沒有',
  },
} satisfies Partial<Record<PlaceId, Hotel>>

export type HotelId = keyof typeof hotels
