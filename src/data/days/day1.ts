import type { DayPlan } from '@/types/trip'

export const day1: DayPlan = {
  day: 1,
  hotel: {
    place: 'newCentury',
    note: '15:00 起可入住，住 2 晚，附晚餐。超過 18:00 才到要先打電話',
  },
  alerts: [
    '07:15 從松山第 1 航廈起飛',
    '長崎公園末班車 18:31',
    '新鮮水果不能帶回台灣，買了要在日本吃完',
  ],
  stops: [
    {
      id: 'to-airport',
      time: '04:00',
      title: '出發去松山機場第 1 航廈',
      summary: '計程車，兩台各自出發',
      place: 'songshanT1',
    },
    {
      id: 'self-check-in',
      time: '05:00',
      title: '自助報到',
      summary: '機場 05:00 開門，太早到要在外面等',
      deadline: '06:35 停止報到',
      details: ['長榮櫃檯通常起飛前 2 小時開，約 05:15', '也可以起飛前 48 小時內先在網路報到'],
    },
    {
      id: 'flight',
      time: '07:15',
      title: '松山 → 東京羽田',
      summary: '長榮 BR192，11:00 到第 3 航廈',
    },
    {
      id: 'arrival',
      time: '11:00',
      title: '羽田第 3 航廈降落',
      summary: '入境、領行李約 1 小時（估計），人多會更久',
      details: [
        '行李可以寄放在 2 樓入境大廳，24 小時，28 吋一個約 1,000 日圓。只吃一餐直接推過去就好',
      ],
    },
    {
      id: 'lunch',
      time: '12:10',
      title: '午餐：鳥開総本家',
      summary: '雞肉親子丼，在 Airport Garden 1 樓',
      place: 'torikai',
      kid: { level: 'ok', label: '有兒童餐' },
      cost: '1,287 日圓起',
      payment: 'card',
      deadline: '12:20 還沒出關就改買 Lawson',
      travel: { text: '從第 3 航廈走路約 4 分鐘' },
      details: ['有沙發座。週六 9:00－23:00', '吃到 12:45，再去 Lawson 和上廁所'],
    },
    {
      id: 'lawson',
      time: '12:45',
      title: 'Lawson、上廁所',
      summary: 'Airport Garden 2 樓，24 小時。買車上的水和零食',
    },
    {
      id: 'charter',
      time: '13:00',
      title: '包車出發去河口湖',
      summary: '從 13:00 起算 8 小時，航班延誤也一樣',
      pending: '車行同意先停水果攤',
    },
    {
      id: 'fruit',
      time: '15:00',
      title: '買草莓：富士の店',
      summary: '路邊水果攤，聽說比超市便宜。約 15:00－15:50 到，週六開到 17:00',
      place: 'fruitStand',
      payment: 'prepare',
      travel: { text: '開車 1 小時 50 分到 2 小時 50 分，週六中午車多', warn: true },
      details: [
        '2 月前後有人買到平價草莓，蜜柑也有',
        '沒查到這裡和超市的價格，先看一盒多少錢再決定買幾盒',
        '看盒底有沒有壓壞。草莓不耐放，當晚或隔天吃完',
        '這裡沒有廁所',
        '沒開就改去「旅の駅」，離這裡不遠',
      ],
    },
    {
      id: 'check-in',
      time: '16:15',
      title: '新世紀飯店入住',
      summary: '最晚 16:15 前到，才趕得上看日落',
      place: 'newCentury',
    },
    {
      id: 'nagasaki',
      time: '16:53',
      title: '長崎公園看富士山日落',
      summary: '日落約 17:36',
      place: 'nagasakiPark',
      kid: { level: 'care', label: '要牽好、穿暖' },
      cost: '免費',
      travel: { text: '16:46 搭 Red Line 巴士，13 號站上車、18 號站下車' },
      details: [
        '地圖上附近沒有廁所，出飯店前先上',
        '湖邊沒有遮蔽，也沒有遊具',
        '巴士前一班 16:31，後一班 17:01',
      ],
      links: [{ label: '拍攝點參考', url: 'https://www.instagram.com/p/DUFIKDOk9aH/' }],
    },
    {
      id: 'back',
      time: '17:46',
      title: '搭巴士回飯店',
      summary: '或搭 18:01。18 號站上車、13 號站下車',
      deadline: '末班車 18:31',
      details: ['約 15 分鐘一班，傍晚會慢一點，不要等末班車'],
    },
    {
      id: 'dinner',
      time: '18:30',
      title: '飯店晚餐',
      summary: '牛肉壽喜燒 2 份、富士山套餐 1 份（給孩子）',
      pending: '跟飯店約 18:30',
      deadline: '最晚 19:30 開始用餐',
    },
    { id: 'onsen', time: '晚上', title: '泡溫泉、休息', summary: '大浴場開到凌晨 2:00' },
  ],
  notes: [
    {
      title: '羽田先買什麼',
      text: '車上的水和零食。日幣現金不夠就先領，水果攤和 2/28 午餐都要用現金。',
    },
    {
      title: '伴手禮先不要買',
      text: '還要搬好幾天行李。3/06 回程再到 4 樓江戶小路或出境後的免稅店買。',
    },
  ],
  sections: [
    {
      id: 'haneda-food',
      title: '羽田機場還能吃什麼',
      area: 'main',
      blocks: [
        {
          type: 'items',
          hint: '都在 Airport Garden，週六營業時間',
          items: [
            {
              title: '五代目 花山うどん（1 樓）',
              meta: '11:00－15:30',
              note: '湯烏龍麵清淡，招牌是很寬的「鬼ひも川」。兒童餐未查到',
            },
            {
              title: 'どうとんぼり神座（1 樓）',
              meta: '11:00－23:00',
              note: '清爽湯頭的拉麵。兒童餐未查到',
            },
            {
              title: 'Lawson（2 樓）',
              meta: '24 小時',
              note: '趕時間就買飯糰、三明治，上車吃先問司機',
            },
            { title: '紅金（2 樓）', note: '草莓等水果糖葫蘆，小孩會喜歡。竹籤尖，不要在車上吃' },
          ],
        },
      ],
    },
    {
      id: 'rainy-day',
      title: '雨天備案',
      hint: '泡溫泉、逛旅の駅',
      area: 'side',
      openOnDesktop: true,
      shortcut: '雨天備案',
      blocks: [
        {
          type: 'items',
          items: [
            { title: '提早入住泡溫泉', note: '大浴場 15:00 開' },
            { place: 'tabinoeki', note: '室內賣場，請司機多停 30 分鐘' },
          ],
        },
      ],
    },
    {
      id: 'nearby',
      title: '附近還有什麼',
      area: 'side',
      shortcut: '附近景點',
      blocks: [
        {
          type: 'items',
          items: [
            {
              place: 'ubuyagasaki',
              note: '秘境。飯店往水果攤路上的小岬角，沒風時能拍到湖面倒映的富士山。早上光線最好，也可以 2/28 早餐前散步去',
            },
            {
              place: 'kawaguchiAsama',
              note: '865 年創建，有巨大的杉木。離「旅の駅」不遠，包車可順路停。授與所約 9:00－16:00，有富士山籤 500 日圓',
            },
            {
              place: 'skyTorii',
              badges: [{ label: '不建議第一天帶小孩去', tone: 'warn' }],
              note: '富士山和河口湖一起入鏡。從神社要走約 30 分鐘山路，冬天可能結冰',
            },
          ],
        },
      ],
    },
    {
      id: 'shopping',
      title: '推薦買',
      hint: '旅の駅、布丁、信玄餅',
      area: 'side',
      blocks: [
        {
          type: 'items',
          items: [
            {
              place: 'tabinoeki',
              note: '水果攤沒開就來這裡。2/27 開 9:30－17:30，有在地蔬果和土產，推薦「旅するプリン」布丁',
            },
            {
              place: 'kikyouya',
              title: '桔梗信玄餅（桔梗屋 富士吉田店）',
              note: '麻糬沾黃豆粉和黑糖蜜，山梨的代表伴手禮。這家店離 3/01 的民宿很近，3/01 再買就好',
            },
          ],
        },
      ],
    },
  ],
  weather: {
    station: '河口湖',
    low: -2,
    high: 9,
    rain: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    forecastUrl: 'https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=190000',
    forecastFrom: '2/20',
  },
  sources: [
    { label: '松山機場開放時間', url: 'https://www.tsa.gov.tw/' },
    { label: 'Airport Garden 店家', url: 'https://www.shopping-sumitomo-rd.com/haneda/shop_list' },
    { label: '鳥開総本家', url: 'https://www.hotpepper.jp/strJ003984146/' },
    { label: '花山うどん', url: 'https://www.hanayamaudon.co.jp/haneda/' },
    {
      label: '行李寄放',
      url: 'https://tokyo-haneda.com/service/facilities/baggage_checkroom.html?tab=terminal3',
    },
    { label: '飯店', url: 'http://www.hotel-newcentury.com/' },
    { label: '巴士時刻', url: 'https://bus.fujikyu.co.jp/fujitour/kawaguchiko/' },
    { label: '旅の駅', url: 'https://www.kawaguchikobase.com/' },
    { label: '産屋ヶ崎', url: 'https://www.yamanashi-kankou.jp/kankou/spot/p1_3446.html' },
    { label: '河口淺間神社', url: 'https://asamajinja.or.jp/' },
    { label: '氣象廳', url: 'https://www.data.jma.go.jp/stats/etrn/index.php' },
  ],
}
