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

/** 住宿規定只寫在這裡，每日頁和「機酒」共用。早晚餐以 2 大 1 小的訂單和飯店回信為準 */
export const hotels = {
  newCentury: {
    stay: '2/27－3/01，2 晚',
    checkIn: '2/27（六）15:00－19:00',
    checkOut: '3/01（一）11:00 前',
    breakfast: '大人有附（日式套餐），小孩待確認',
    dinner: '大人有附，小孩已加點',
    notes: [
      '超過 18:00 才到要先打電話：0555-72-1422',
      '退房時付小孩的晚餐和棉被，2 晚共 6,820 日圓，可刷卡',
      '對雞蛋過敏的人，飯店無法接待',
    ],
  },
  meguFuji: {
    stay: '3/01－3/03，2 晚',
    checkIn: '3/01（一）16:00 起',
    checkOut: '3/03（三）11:00 前',
    breakfast: '沒有，前一晚先買',
    dinner: '沒有',
    notes: ['可能是自助入住、用密碼開門。還在等民宿的說明信確認'],
  },
  maihamaView: {
    stay: '3/03－3/06，3 晚',
    checkIn: '3/03（三）15:00 起',
    checkOut: '3/06（六）12:00 前',
    breakfast: '沒有，前一晚先買',
    dinner: '沒有',
    notes: ['想在飯店吃早餐可以現場付：6:30－10:00，大人 3,800 日圓，6 歲以下免費，要先登記排隊'],
  },
} satisfies Partial<Record<PlaceId, Hotel>>

export type HotelId = keyof typeof hotels
