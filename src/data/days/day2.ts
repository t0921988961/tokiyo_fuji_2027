import type { DayPlan } from '@/types/trip'

export const day2: DayPlan = {
  day: 2,
  hotel: { place: 'newCentury', note: '最近站牌是 Red Line 13 號' },
  alerts: ['09:37 搭首班巴士去纜車', '午餐只收現金', '大石公園末班車 18:27'],
  stops: [
    {
      id: 'breakfast',
      time: '早餐',
      title: '飯店早餐',
      summary: '大人有附。吃完走到 13 號站等 09:37 的巴士',
      details: ['飯店信裡沒寫到小孩的早餐，入住時再問一次櫃檯'],
    },
    {
      id: 'ropeway',
      time: '09:41',
      title: '富士山纜車',
      summary: '單程 3 分鐘。早上先搭，下午人多',
      place: 'ropeway',
      kid: { level: 'ok', label: '可以，免費' },
      cost: '大人來回 1,200 日圓',
      payment: 'card',
      deadline: '上山末班 16:20、下山末班 16:40',
      travel: { text: '09:37 搭 Red Line 首班巴士，13 號站上車、9 號站下車' },
      details: [
        '在纜車站買「纜車＋遊湖船」套票 1,700 日圓，比分開買省 500',
        '每位大人可免費帶 1 名未上小學的小孩',
        '沒有固定公休。冬季開始時間，各網站寫 9:00 或 9:30，照這個時間到都有開',
        '風大時會停',
      ],
      links: [{ label: '纜車介紹', url: 'https://www.gltjp.com/zh-hant/directory/item/12120/' }],
    },
    {
      id: 'boat',
      time: '10:30',
      title: '遊湖船 天晴號',
      summary: '遊湖約 20 分鐘，每 30 分鐘一班',
      place: 'lakeBoat',
      kid: { level: 'ok', label: '可以，免費' },
      cost: '大人 1,000 日圓',
      travel: { text: '從纜車站走路就到' },
      details: ['營業 9:30－16:00，2/28 不是公休日', '有買套票就不用再買', '風大時會停'],
      links: [{ label: '搭乘心得', url: 'https://www.threads.com/@god06011/post/Dbj0BtUnYWQ' }],
    },
    {
      id: 'lunch',
      time: '11:45',
      title: '午餐：ほうとう不動',
      summary: '寬麵加南瓜味噌湯，一鍋份量大',
      place: 'hotoFudo',
      kid: { level: 'care', label: '湯很燙，要小碗' },
      cost: '每人約 1,000－2,000 日圓',
      payment: 'cash',
      travel: { text: '11:30 起搭 Red Line 巴士約 15 分鐘，9 號站上車、15 號站下車' },
      details: ['11:00 開，沒有固定公休。麵賣完會提早關，電話 0555-76-7011', '先跟店家要小碗'],
    },
    {
      id: 'lake-bake',
      time: '點心',
      title: 'Lake Bake',
      summary: '大石公園旁的麵包店，菠蘿麵包、司康評價多',
      place: 'lakeBake',
      kid: { level: 'ok', label: '可以' },
      cost: '每人 1,000 日圓以內',
      payment: 'prepare',
      travel: { text: 'Red Line 巴士，15 號站上車、20 號站下車。下午容易塞', warn: true },
      details: [
        '16:00 前到。週三、第 2 和第 4 個週四公休，週日有開',
        '賣完會提早關，有人週日去遇到臨時休息。當天先打 0555-76-7585',
      ],
    },
    {
      id: 'oishi',
      time: '傍晚',
      title: '大石公園',
      summary: '看富士山和湖景，日落約 17:37',
      place: 'oishiPark',
      kid: { level: 'ok', label: '有草地可以跑' },
      cost: '免費',
      details: ['2 月底花還沒開'],
      links: [{ label: '景色參考', url: 'https://iceoffice.com.tw/2024kawaguchiko-travel-map/' }],
    },
    {
      id: 'back',
      time: '17:42',
      title: '搭巴士回飯店',
      summary: '或搭 17:57。20 號站上車、13 號站下車',
      deadline: '末班車 18:27',
      details: ['有旅客寫巴士晚 5－10 分鐘，傍晚回程很擠', '看完日落已經沒有船，只能搭巴士'],
    },
    {
      id: 'dinner',
      time: '晚餐',
      title: '飯店晚餐',
      summary: '餺飥（麵食）1 份、富士山套餐 1 份、釜飯 1 份（給孩子）',
      deadline: '最晚 19:30 開始用餐',
    },
  ],
  notes: [
    {
      title: '巴士一日券要不要買',
      text: '1,500 日圓（小學生 750），上車跟司機買。當天最少搭 4 段，單次 180 起，先看車資再決定。幼兒票價上車問司機。',
    },
    {
      title: '塞車或等不到巴士時',
      text: '船津和大石公園之間有「大石公園線」遊船，約 15 分鐘，單程 1,000 日圓。冬季船津最後一班 15:15，大石公園最後一班 14:50。',
    },
  ],
  sections: [
    {
      id: 'rainy-day',
      title: '雨天備案',
      area: 'side',
      openOnDesktop: true,
      shortcut: '雨天備案',
      blocks: [
        {
          type: 'items',
          items: [
            {
              place: 'musicForest',
              badges: [{ label: '2/28 有沒有開還沒公布', tone: 'warn' }],
              note: '15 號站，10:00－17:30。往年 2 月底曾整修休館，2 月初先查官網',
            },
            {
              place: 'heritageCenter',
              note: '免費室內展覽，2 月開到 16:30。要從河口湖站轉車或搭計程車',
            },
            {
              place: 'radarDome',
              note: '9:00－17:00，16:30 前入館。可體驗山頂低溫。大人 630 日圓，未上小學免費',
            },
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
            { place: 'ubuyagasaki', note: '早餐前從飯店散步去，拍湖面倒映的富士山' },
            {
              place: 'naturalLiving',
              note: '就在大石公園裡，有 12 種霜淇淋，也賣果醬和土產。每天開，2 月商店 9:00－17:15，霜淇淋到 16:15',
            },
          ],
        },
      ],
    },
    {
      id: 'shopping',
      title: '推薦買',
      hint: '富士山餅乾、羊羹、くろ玉',
      area: 'side',
      blocks: [
        {
          type: 'items',
          items: [
            {
              place: 'fujiyamaCookie',
              note: '富士山形狀的餅乾，5 片約 1,080、10 片約 2,160 日圓。在纜車站附近（9 號站），10:00－17:00，河口湖站也有賣',
            },
            { title: '富士山羊羹（金多留満）', note: '切開是富士山圖案' },
            { title: 'くろ玉（澤田屋）', note: '黑糖羊羹包豌豆餡，圓圓一顆' },
          ],
        },
      ],
    },
  ],
  weather: {
    station: '河口湖',
    low: -3,
    high: 11,
    rain: [0, 2, 22.5, 0, 0, 0, 0, 0, 0, 0],
    forecastUrl: 'https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=190000',
    forecastFrom: '2/21',
  },
  sources: [
    { label: '纜車票價', url: 'https://www.mtfujiropeway.jp/guide/' },
    { label: '遊湖船', url: 'https://www.fujigokokisen.jp/' },
    { label: '巴士時刻表', url: 'https://bus.fujikyu.co.jp/fujitour/kawaguchiko/' },
    { label: 'Lake Bake', url: 'http://lakebake.com/shop.html' },
    { label: '自然生活館', url: 'https://www.fkchannel.jp/facility-03' },
    { label: '伴手禮', url: 'https://www.fuji-net.co.jp/report/cat-tourism-event/4652/' },
    { label: '音樂與森林美術館', url: 'https://kawaguchikomusicforest.jp/' },
    { label: '氣象廳', url: 'https://www.data.jma.go.jp/stats/etrn/index.php' },
  ],
}
