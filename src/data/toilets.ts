import type { Item } from '@/types/trip'

/** 各景點最近的廁所。距離是 Google 地圖上的直線距離，實際走路會更遠 */
export const toiletsByDay: { day: number; items: Item[] }[] = [
  {
    day: 1,
    items: [
      {
        title: '長崎公園',
        badges: [{ tone: 'warn', label: '附近沒有，出飯店前先上' }],
        note: '地圖上最近的也要約 780 公尺',
      },
      { place: 'toiletFruitStand', note: '7-Eleven，約 570 公尺，先問能不能借' },
    ],
  },
  {
    day: 2,
    items: [
      { place: 'toiletRopeway', note: '就在纜車站旁' },
      { place: 'toiletOishi', note: '約 30 公尺' },
    ],
  },
  {
    day: 3,
    items: [
      { place: 'toiletKomuro', note: '離神社約 300 公尺' },
      { place: 'toiletNenba', note: '在停車場，約 210 公尺' },
      { place: 'toiletFugaku', note: '約 200 公尺' },
    ],
  },
  {
    day: 4,
    items: [
      { place: 'toiletHongu', note: '約 140 公尺' },
      { place: 'toiletArayayama', note: '約 60 公尺' },
      { place: 'toiletOshino', note: '約 80 公尺' },
      { place: 'toiletKaba', note: '約 220 公尺，上船前先上' },
      { place: 'toiletNagaike', note: '約 40 公尺' },
    ],
  },
]
