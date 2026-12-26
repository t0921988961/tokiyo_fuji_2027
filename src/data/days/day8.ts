import type { DayPlan } from '@/types/trip'

export const day8: DayPlan = {
  day: 8,
  alerts: [
    '08:30 退房，7 人要叫 2 台計程車',
    '要託運的先買好裝箱，退稅後才能託運',
    '12:15 從羽田第 3 航廈起飛',
    '新鮮水果上飛機前吃完',
  ],
  stops: [
    {
      id: 'checkout',
      time: '08:30',
      title: '退房，搭計程車去羽田',
      summary: '前一晚請飯店預約 2 台。到第 3 航廈約 28－50 分鐘',
      place: 'hanedaT3',
      details: ['7 人加行李，1 台坐不下', '想在機場買東西，09:00 出發會太趕'],
    },
    {
      id: 'shop-before',
      time: '09:20',
      title: '先逛 4 樓、5 樓，買要託運的',
      summary: '液體、點心、藥妝先買，約 50 分鐘',
      place: 'edoKoji',
      details: [
        '店家看下面的「託運前買」',
        '行李箱先不要託運，分兩組輪流顧行李、輪流逛',
        '同一家店滿 5,000 日圓（未稅）才能退稅，結帳時要出示護照',
      ],
    },
    {
      id: 'tax',
      time: '10:10',
      title: '裝箱，到 3 樓機器辦退稅',
      summary: '在出境大廳、安檢前，13 台，24 小時',
      deadline: '一定要在託運前辦',
      details: [
        '每個人掃自己的護照。之前在市區買的退稅商品也要全部帶著',
        '畫面顯示綠色就完成，紅色要到旁邊給海關檢查',
        '先把退稅商品放在行李箱最上面，被抽查比較好拿',
      ],
      links: [
        {
          label: '羽田機場退稅說明',
          url: 'https://tokyo-haneda.com/text/service/facilities/tax_refund.html',
        },
      ],
    },
    {
      id: 'check-in',
      time: '10:30',
      title: '長榮櫃檯報到、託運行李',
      summary: '3 樓出境大廳',
      deadline: '通常起飛前 1 小時（11:15）截止',
      details: ['行動電源不能託運，要隨身帶', '託運後行李就拿不回來，不能再補辦退稅'],
    },
    {
      id: 'deck',
      time: '10:45',
      title: '5 樓玩具店、展望台',
      summary: '玩具店 10:00 才開，託運後兩手空空再帶小孩去',
      place: 'hanedaDeck',
      kid: { level: 'ok', label: '可以看飛機' },
      cost: '展望台免費',
      optional: true,
    },
    {
      id: 'security',
      time: '11:05',
      title: '安檢、出境',
      summary: '進去後就不能回 4 樓、5 樓',
    },
    {
      id: 'shop-after',
      time: '11:25',
      title: '領退稅現金，逛 3 樓免稅店',
      summary: 'UNIQLO、酒、化妝品在這裡買，約 20 分鐘',
      place: 'tiatCentral',
      details: [
        '退稅機「Self Tax Refund」24 小時，掃護照領日圓現金。有些店不能在這裡領，買的時候先問',
        '店家看下面的「出境後買」',
      ],
    },
    {
      id: 'gate',
      time: '11:45',
      title: '到登機門',
      summary: '登機門和登機時間看登機證',
      deadline: '有些登機門要走一段路，不要逛到最後',
    },
    {
      id: 'flight',
      time: '12:15',
      title: '羽田 → 台北松山',
      summary: '長榮 BR191，15:05 到第 1 航廈',
    },
  ],
  notes: [
    {
      title: '時間不夠時',
      text: '先放掉 5 樓玩具店和展望台。退稅和託運不能省，11:05 前要去安檢。',
    },
  ],
  sections: [
    {
      id: 'before-bags',
      title: '託運前買：4 樓、5 樓',
      hint: '液體、點心、藥妝，買完放進行李箱',
      area: 'main',
      openOnDesktop: true,
      shortcut: '託運前買',
      blocks: [
        {
          type: 'text',
          tone: 'care',
          heading: '這些一定要託運前買',
          text: '超過 100 毫升的化妝水、醬料、果醬、布丁，還有剪刀、刀具。出境前買的這些東西過不了安檢，只能放託運。',
        },
        {
          type: 'items',
          heading: '09:20 就有開',
          items: [
            {
              place: 'edoSweets',
              note: '4 樓，6:30－22:00。和菓子、洋菓子都有，伴手禮可以在這裡一次買',
            },
            {
              place: 'hanedaBic',
              note: '4 樓，7:00－22:00。藥妝、日用品、小家電',
            },
            {
              place: 'hanedaDonki',
              note: '5 樓，9:00－22:50。零食、藥妝、各地限定點心',
            },
            {
              place: 'hanedaHaikara',
              note: '5 樓，9:00－21:00。卡通人物商品，小孩會喜歡',
            },
            {
              place: 'hanedaDrug',
              note: '3 樓出境大廳，7:00－22:00。漏買藥妝時，託運前在這裡補',
            },
          ],
        },
        {
          type: 'items',
          heading: '10:00 才開，託運後、安檢前再去',
          hint: '買小東西隨身帶',
          items: [
            { place: 'hanedaToys', note: '5 樓，10:00－21:00。玩具店，有約 50 公尺的軌道賽車' },
            { place: 'hanedaGacha', note: '5 樓，10:00－21:00。約 500 台扭蛋機，先換好零錢' },
          ],
        },
      ],
    },
    {
      id: 'after-bags',
      title: '出境後買：3 樓',
      hint: 'UNIQLO、酒、化妝品，買完自己提上飛機',
      area: 'main',
      openOnDesktop: true,
      shortcut: '出境後買',
      blocks: [
        {
          type: 'text',
          tone: 'plain',
          heading: '這時不能再放託運',
          text: '全部要手提上飛機，不要買太多。酒和化妝水可以在這裡買，已經過了安檢，直飛台北可以帶。不用再辦退稅。',
        },
        {
          type: 'items',
          items: [
            {
              place: 'hanedaUniqlo',
              note: '3 樓，7:00－23:00。店面小，以男裝、女裝和限定商品為主。童裝和厚外套 3/05 先在 LaLaport 買，才能放託運',
            },
            {
              place: 'tiatCentral',
              note: '3 樓，24 小時。大型綜合免稅店，有化妝品、酒、食品',
            },
            {
              place: 'tokyoSouvenir',
              note: '3 樓，6:00－24:00。日本伴手禮，最後補買用',
            },
          ],
        },
      ],
    },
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
    { label: '羽田機場商店', url: 'https://tokyo-haneda.com/shop_and_dine/search_s.html' },
    { label: '羽田機場免稅店', url: 'https://tokyo-haneda.com/shop_and_dine/search_df.html' },
    { label: '氣象廳', url: 'https://www.data.jma.go.jp/stats/etrn/index.php' },
  ],
}
