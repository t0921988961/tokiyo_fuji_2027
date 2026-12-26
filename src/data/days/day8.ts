import type { DayPlan } from '@/types/trip'

export const day8: DayPlan = {
  day: 8,
  alerts: [
    '09:00 退房，7 人要叫 2 台計程車',
    '先退稅再託運行李',
    '12:15 從羽田第 3 航廈起飛',
    '新鮮水果上飛機前吃完',
  ],
  stops: [
    {
      id: 'checkout',
      time: '09:00',
      title: '退房，搭計程車去羽田',
      summary: '前一晚請飯店預約 2 台。到第 3 航廈約 28－45 分鐘',
      place: 'hanedaT3',
      details: ['7 人加行李，1 台坐不下', '要退稅就提早到 08:30 出發'],
    },
    {
      id: 'tax',
      time: '09:45',
      title: '先退稅，再報到託運',
      summary: '護照和退稅商品放在隨手拿得到的地方',
      details: [
        '行李一託運就不能再辦退稅',
        '帶著全部退稅商品，先到出境大廳的機器掃護照，再去櫃台報到',
      ],
    },
    {
      id: 'edo',
      time: '10:30',
      title: '逛江戶小路、展望台',
      summary: '4 樓和 5 樓，都在出境前的區域',
      place: 'edoKoji',
      kid: { level: 'ok', label: '可以看飛機' },
      cost: '展望台免費',
    },
    { id: 'security', time: '11:00', title: '安檢、出境', summary: '進去後還有免稅店和 UNIQLO' },
    {
      id: 'flight',
      time: '12:15',
      title: '羽田 → 台北松山',
      summary: '長榮 BR191，15:05 到第 1 航廈',
    },
  ],
  notes: [
    {
      title: '退稅改了',
      text: '2026/11/01 起，買東西先付含稅價，出境時在機場機器掃護照才退稅。同一天同一家店要滿 5,000 日圓（未稅）。',
    },
  ],
  sections: [
    {
      id: 'rainy-day',
      title: '雨天備案',
      hint: '不用改，機場都在室內',
      area: 'side',
      openOnDesktop: true,
      shortcut: '雨天備案',
      blocks: [{ type: 'text', text: '機場都在室內。雨天計程車比較難叫，前一晚請飯店先預約。' }],
    },
    {
      id: 'nearby',
      title: '機場裡可以逛',
      area: 'side',
      openOnDesktop: true,
      blocks: [
        {
          type: 'items',
          items: [
            {
              place: 'edoKoji',
              note: '4 樓。仿江戶時代的街道，餐廳和土產店都在這裡。旁邊有仿造的日本橋可以拍照',
            },
            { place: 'hanedaDeck', note: '5 樓。免費、24 小時開放，近距離看飛機，小孩會喜歡' },
          ],
        },
      ],
    },
    {
      id: 'shopping',
      title: '推薦買',
      area: 'side',
      shortcut: '伴手禮',
      blocks: [
        {
          type: 'items',
          items: [
            { title: '和菓子、東京點心', note: '4 樓江戶小路有集中販售的店，最後補伴手禮用' },
            { title: 'UNIQLO、免稅店', note: '出境後。UNIQLO 7:00－23:00，免稅店 24 小時' },
          ],
        },
      ],
    },
  ],
  weather: {
    station: '羽田',
    low: 7,
    high: 13,
    rain: [3.5, 1.5, 3.5, 0, 0.5, 0, 2, 8.5, 0, 0],
    note: '下雨次數多，但雨量都不大。',
    forecastUrl: 'https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=130000',
    forecastFrom: '2/27',
  },
  sources: [
    {
      label: '江戶小路與展望台',
      url: 'https://tabichannel.com/article/928/haneda_international_terminal',
    },
    { label: '羽田機場', url: 'https://tokyo-haneda.com/' },
    { label: '氣象廳', url: 'https://www.data.jma.go.jp/stats/etrn/index.php' },
  ],
}
