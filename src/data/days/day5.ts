import type { DayPlan } from '@/types/trip'

const park = 'https://www.fujisafari.co.jp/'

export const day5: DayPlan = {
  day: 5,
  hotel: {
    place: 'maihamaView',
    note: '樂天訂單寫「舞濱 HULIC 景觀飯店」，是同一間。舊名東京灣舞濱酒店',
  },
  alerts: [
    '10:00 才開門，最晚 15:30 入園',
    '搭「叢林巴士」，不要買成「超級叢林巴士」',
    '14:30 離開，15:00 後走可能超時加錢',
  ],
  stops: [
    {
      id: 'depart',
      time: '08:50',
      title: '退房，從 Megu Fuji Plus+ 出發',
      summary: '從這時起算，包車 10 小時用到 18:50',
    },
    {
      id: 'gate',
      time: '09:40',
      title: '到富士野生動物園門口',
      summary: '車子在收費站前排隊',
      place: 'safariPark',
      payment: 'card',
      cost: '電子票：大人 2,700、小孩 1,700 日圓',
      pending: '司機願不願意開進動物區、有沒有雪胎',
      travel: { text: '開車 40－50 分鐘' },
      details: [
        '收費站前有廁所，先帶小孩去',
        '司機也要買 1 張大人票',
        '入園後不能中途離開再進來，園內沒有 ATM',
      ],
    },
    {
      id: 'ticket',
      time: '10:00',
      title: '入園，馬上買叢林巴士票',
      summary: '用手機在 MySAFARI 買（只收信用卡），或到收費站旁的「案内所」買',
      cost: '每人 1,500 日圓，大人小孩同價',
    },
    {
      id: 'bus',
      time: '10:30',
      title: '叢林巴士',
      summary: '隔著鐵網餵熊、獅子、駱駝，約 50 分鐘',
      kid: { level: 'ok', label: '可以，必玩' },
      deadline: '發車前 10 分鐘到',
      details: [
        '中途不能下車，先上廁所',
        '巴士沒有玻璃，要戴帽子手套。下雨照開但不能撐傘，雨衣 200 日圓',
        '動物離鐵網約 20 公分，怕的話別坐窗邊。路沒鋪柏油，容易暈車先吃藥',
      ],
    },
    {
      id: 'bread',
      time: '11:30',
      title: '做動物麵包',
      summary: '約 30 分鐘，烤好要再等 60 分鐘',
      kid: { level: 'ok', label: '可以' },
      cost: '一組 600 日圓，做 2 個',
      details: ['平日不用預約，11:00－14:00 受理'],
    },
    {
      id: 'lunch',
      time: '12:00',
      title: '午餐：Safari Restaurant',
      summary: '300 席，招牌是富士山咖哩',
      payment: 'card',
      deadline: '最後點餐 15:00',
    },
    {
      id: 'touch',
      time: '12:50',
      title: '可愛動物區',
      summary: '餵水豚、迷你馬，再選兔子館或狗館',
      kid: { level: 'ok', label: '可以' },
      cost: '飼料 100 日圓起',
      payment: 'prepare',
      details: [
        '飼料要用 100 日圓硬幣',
        '兔子館、貓館各 600，狗館 700 日圓，11:00－15:00。陪同的大人也要買票',
      ],
    },
    { id: 'shop', time: '14:00', title: '拿麵包、逛商店', deadline: '麵包 15:00 前要拿' },
    {
      id: 'to-maihama',
      time: '14:30',
      title: '出發去舞濱',
      summary: '開車 2 小時到 3 小時 20 分，約 16:30－17:50 到飯店',
      deadline: '最晚 15:00 前走，傍晚進東京會塞',
      place: 'maihamaView',
      details: ['15:00 走最晚 18:40 到，15:30 走最晚 19:10 到，會超過包車時間'],
    },
    {
      id: 'dinner',
      time: '晚餐',
      title: '晚餐，順便買隔天早餐',
      summary: '附近有 Lawson，24 小時',
      place: 'lawsonMaihama',
    },
  ],
  notes: [
    {
      title: '這天要付多少',
      text: '6 大 1 小加司機：入園電子票 20,600，叢林巴士 10,500，合計 31,100 日圓。停車免費。現場買票要 24,400 日圓。',
    },
  ],
  sections: [
    {
      id: 'activities',
      title: '5 歲小孩能玩什麼',
      hint: '可以玩、看當天、不能玩',
      area: 'main',
      openOnDesktop: true,
      shortcut: '5 歲能玩',
      blocks: [
        {
          type: 'items',
          heading: '可以玩',
          hint: '費用單位是日圓，場次是 12/25（平日）的',
          items: [
            { title: '餵水豚、長耳豚鼠', meta: '100 起', note: '10:30－15:30' },
            { title: '餵迷你馬、天竺鼠、松鼠猴', meta: '100 起', note: '11:00－15:30' },
            { title: '兔子館、貓館', meta: '各 600', note: '11:00－15:00，各約 20 分鐘' },
            { title: '狗館', meta: '700', note: '11:00－15:00，最多 30 分鐘' },
          ],
        },
        {
          type: 'items',
          heading: '看當天，先別答應小孩',
          items: [
            {
              title: '迷你馬車',
              meta: '600－1,000',
              badges: [{ label: '12/25 暫停', tone: 'warn' }],
              note: '兩人合計 50 公斤以內，要能自己坐好',
            },
            { title: '餵袋鼠', meta: '100 起', badges: [{ label: '12/25 暫停', tone: 'warn' }] },
          ],
        },
        {
          type: 'items',
          heading: '不能玩或沒開',
          items: [
            { title: '超級叢林巴士、騎小馬', note: '都要小學生以上' },
            { title: '餵豹、河馬、狐獴、狐猴', note: '豹和河馬只有週末和假日，狐獴和狐猴冬季停辦' },
            {
              title: '斑馬車自駕',
              meta: '6,500／台',
              note: '不建議。要日本可用的駕照，車上還要有人懂日文',
            },
          ],
        },
      ],
    },
    {
      id: 'charter-in',
      title: '包車進動物區',
      hint: '可以開進去，司機要買門票',
      area: 'main',
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: '可以開進去',
              text: '官網寫自用車和觀光巴士可以，日本網友也寫計程車可以。收費站限高 2.6 公尺，更高的車走旁邊的巴士通道',
            },
            { title: '司機門票要買', text: '入園費照車上人數算，多買 1 張大人票' },
            {
              title: '要先問車行',
              text: '司機願不願意開進去（車子被動物弄傷，園方不賠）、有沒有雪胎或雪鏈（園方管制時，兩樣都沒有就不能開進去）。都不行就只搭叢林巴士',
            },
          ],
        },
      ],
    },
    {
      id: 'rainy-day',
      title: '雨天、下雪備案',
      hint: '下雨照常，下雪可能休園',
      area: 'side',
      openOnDesktop: true,
      shortcut: '雨雪備案',
      blocks: [
        {
          type: 'text',
          heading: '下雨',
          tone: 'plain',
          text: '動物區照常看，雨衣現場 200 日圓。可愛動物區的餵食可能停，改去兔子館、狗館、做麵包。',
        },
        {
          type: 'text',
          heading: '下雪',
          tone: 'warn',
          text: '可能延後開門或臨時休園（2026 年 2 月積雪 15 公分，休了 2 天）。當天早上先看官網或打 055-998-1313。',
        },
        {
          type: 'items',
          heading: '休園就改去',
          items: [
            { place: 'ikspiari', note: '舞濱站旁的商場，10:00－22:30，直接去舞濱' },
            {
              place: 'gotembaOutlets',
              note: '3 月時間還沒公布，平常 10:00－20:00，2 月到 19:00。動物園提早結束或臨時休園才去，否則會超過包車時間',
            },
          ],
        },
      ],
    },
    {
      id: 'shopping',
      title: '推薦買',
      area: 'side',
      blocks: [
        {
          type: 'items',
          hint: '單位是日圓',
          items: [
            { title: '動物雙筒望遠鏡', meta: '1,150', note: '入園就買，搭巴士用得到' },
            { title: '小獅子玩偶', meta: '2,420', note: '小的吊飾 790、小獅子餅乾 1,650' },
            { title: '叢林巴士玩具', meta: '1,800', note: '虎巴士造型橡皮擦積木 1,320 起' },
          ],
        },
      ],
    },
    {
      id: 'stroller',
      title: '保暖和推車',
      hint: '海拔 850 公尺，比山下冷',
      area: 'side',
      blocks: [
        {
          type: 'text',
          text: '海拔 850 公尺，要戴帽子手套。推車可租，1 台 1,000 日圓，不能帶上巴士，旁邊有放置處。',
        },
      ],
    },
  ],
  weather: {
    station: '御殿場',
    low: 2,
    high: 11,
    rain: [0.5, 0, 10, 0, 0, 0, 0, 0, 55, 41.5],
    note: '2025、2026 年連續兩年 3/03 都下大雨，雨衣必帶。動物園比觀測站高，會更冷。',
    forecastUrl: 'https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=220000',
    forecastFrom: '2/24',
  },
  sources: [
    {
      label: '舞濱飯店早餐',
      url: 'https://www.viewhotels.co.jp/maihama/restaurant/breakfast/',
    },
    { label: '入園時間與規定', url: `${park}schedule/` },
    { label: '當日時刻表', url: `${park}schedule/today/` },
    { label: '新手指南', url: `${park}manual/beginner/` },
    { label: '叢林巴士', url: `${park}tour-safari/jungle-bus/` },
    { label: '半日路線', url: `${park}manual/park-model-course-halfday/` },
    { label: '餐廳', url: `${park}food/` },
    { label: '雨天指南', url: `${park}manual/rain-manual/` },
    { label: '下雪休園紀錄', url: `${park}news/notice/484211/` },
    { label: '互動體驗', url: `${park}tour-fureai/` },
    { label: '麵包體驗', url: `${park}tour-fureai/make-bread/` },
    { label: '園區商店', url: `${park}safari-shop/` },
    { label: '帶小孩常見問題', url: `${park}faq/baby/` },
    { label: '自己的車進動物區', url: `${park}tour-safari/safari-by-car/` },
    {
      label: '御殿場 Outlets 時間',
      url: 'https://www.premiumoutlets.co.jp/gotemba/information/info245.html',
    },
    { label: '日本網友', url: 'https://ichinomemochou.com/1808.html' },
    { label: '氣象廳', url: 'https://www.data.jma.go.jp/stats/etrn/index.php' },
  ],
}
