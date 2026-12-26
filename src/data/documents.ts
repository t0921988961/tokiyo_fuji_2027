import type { Link } from '@/types/trip'

export interface TripDocument {
  title: string
  note: string
  /** public/pdf 裡的檔名，開頭是建立日期 */
  file: string
  /** 下載後看到的檔名 */
  downloadName: string
  /** PDF 檔案記錄的建立時間，台灣時間 */
  createdAt: string
  pages: number
  size: string
}

export const documents: TripDocument[] = [
  {
    title: '行程規劃書',
    note: '每天的時間表、要問的問題、訂票、住宿',
    file: '2026-12-26_itinerary.pdf',
    downloadName: '2027東京富士山8日遊_行程規劃書_20261226.pdf',
    createdAt: '2026/12/26 11:11',
    pages: 10,
    size: '2.8 MB',
  },
  {
    title: '完整攻略',
    note: '景點細節、天氣、塞車、現金、雨天備案',
    file: '2026-12-26_guide.pdf',
    downloadName: '2027東京富士山8日遊_完整攻略_20261226.pdf',
    createdAt: '2026/12/26 11:11',
    pages: 18,
    size: '6.9 MB',
  },
  {
    title: '包車報價整理',
    note: '包車費用、付款、用車規定',
    file: '2026-10-28_charter-quote.pdf',
    downloadName: '河口湖舞濱包車報價整理_20261028.pdf',
    createdAt: '2026/10/28 22:27',
    pages: 2,
    size: '0.6 MB',
  },
]

/** 查於 2026/12/25－26 */
export const infoSources: Link[] = [
  { label: '水果罰則', url: 'https://japan-japan.com/zh-tw/bring-tw/tw-japanese-fruit-tw/' },
  {
    label: '防檢署案例',
    url: 'https://www.aphia.gov.tw/theme_data.php?theme=NewInfoListWS&id=9931',
  },
  { label: '肉類罰則', url: 'https://supertaste.tvbs.com.tw/hot/358793' },
  { label: '動物園付款', url: 'https://www.fujisafari.co.jp/faq/park/' },
  { label: '纜車付款', url: 'https://www.mtfujiropeway.jp/faq/' },
  { label: '巴士付款', url: 'https://bus.fujikyu.co.jp/fujitour/' },
  { label: '紅線巴士延誤經驗', url: 'https://4travel.jp/dm_shisetsu/10000427' },
  { label: '京葉線擁擠時段', url: 'https://www.mlit.go.jp/report/press/content/002015142.pdf' },
  { label: '氣象廳', url: 'https://www.data.jma.go.jp/stats/etrn/index.php' },
]
