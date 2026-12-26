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
