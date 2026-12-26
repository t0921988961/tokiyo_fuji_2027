import type { DayPlan } from '@/types/trip'
import { dinnerNearMegu } from './shared'

export const day4: DayPlan = {
  day: 4,
  hotel: { place: 'meguFuji', note: '第 2 晚，沒有附晚餐' },
  alerts: ['08:30 出發，要先跟車行確認', '河馬船先訂 14:30，最後一班 15:15', '強風或下雪時船會停'],
  stops: [
    {
      id: 'depart',
      time: '08:30',
      title: '從 Megu Fuji Plus+ 出發',
      summary: '包車 10 小時，從 08:30 算到 18:30',
      pending: '跟車行確認 08:30 出發',
    },
    {
      id: 'kitaguchi',
      time: '08:35',
      title: '北口本宮富士淺間神社',
      summary: '大杉木參道很有氣勢，停留約 70 分鐘',
      place: 'kitaguchiHongu',
      kid: { level: 'ok', label: '可以' },
      cost: '免費',
      details: [
        '「本宮」表示最具代表性。必買藍色小富士山籤',
        '授與所 8:30－17:00，買東西要準備現金',
      ],
      links: [{ label: '神社介紹', url: 'https://www.instagram.com/reel/C8HRQwKvHZn/' }],
    },
    {
      id: 'arayayama',
      time: '09:55',
      title: '新屋山神社',
      summary: '求財的神社，三大財運神社之首',
      place: 'arayayama',
      kid: { level: 'ok', label: '可以' },
      cost: '免費',
      details: [
        '去山下的本宮，山上的奧宮冬天封路',
        '有名的「問事石」官網寫暫停開放，現場再問',
        '授與所 9:00－16:00，金運卡只收現金',
      ],
      links: [{ label: '遊記', url: 'https://duringmyjourney.com/arayayama-shrine/' }],
    },
    {
      id: 'uniqlo',
      time: '10:15',
      title: 'UNIQLO 加富士山',
      summary: '拍照點',
      place: 'uniqloFuji',
      kid: { level: 'care', label: '要牽好' },
      cost: '免費',
      details: ['停車場是給客人用的，請司機停好再下車'],
      links: [{ label: '拍照參考', url: 'https://www.threads.com/@photo.boan/post/DRJRAIek58C/' }],
    },
    {
      id: 'oshino',
      time: '10:50',
      title: '忍野八海',
      summary: '停留 1.5－2 小時，可以吃草餅、烤魚',
      place: 'oshinoHakkai',
      kid: { level: 'care', label: '要牽好，池子很深' },
      cost: '免費',
      payment: 'prepare',
      details: [
        '早上地面可能結冰',
        '不要丟硬幣，也不要伸手進池子',
        '底拔池另外收費：大人 300、小學生 150 日圓',
      ],
      links: [
        { label: '景點介紹', url: 'https://tokyo.letsgojp.com/archives/762067/' },
        {
          label: '雪景',
          url: 'https://www.japan.travel/tw/sports/snow/snow-travel/oshino-hakkai/',
        },
      ],
    },
    {
      id: 'lunch',
      time: '12:40',
      title: '午餐：小作 山中湖店',
      summary: '餺飥麵，11:00－20:00，週二有開',
      place: 'kosaku',
      kid: { level: 'ok', label: '可以' },
      cost: '每人約 1,000－2,000 日圓',
      payment: 'prepare',
    },
    {
      id: 'kaba',
      time: '14:15',
      title: '山中湖 KABA 河馬船',
      summary: '巴士直接開進湖裡，約 30 分鐘。14:30 上船',
      place: 'kabaBus',
      kid: { level: 'ok', label: '可以，要大人陪' },
      cost: '大人 2,800、小孩 1,400 日圓',
      deadline: '最後一班 15:15',
      pending: '官網 12/26 掛「緊急維修中」，訂票前再查',
      details: [
        '約 1/31 起可以預約，6 大 1 小共 18,200 日圓',
        '3 月班次：9:15、10:00、10:45、11:30、13:00、13:45、14:30、15:15',
      ],
      links: [
        { label: '時刻表與報名', url: 'https://www.kaba-bus.com/yamanakako.html' },
        { label: '親子遊記', url: 'https://curly.com.tw/kababus/' },
      ],
    },
    {
      id: 'nagaike',
      time: '15:20',
      title: '山中湖 長池親水公園',
      summary: '隔著湖看富士山，常有天鵝',
      place: 'nagaikePark',
      kid: { level: 'ok', label: '可以，傍晚很冷' },
      cost: '免費',
      details: ['不要靠天鵝太近', '日落約 17:39，要多等 2 個多小時。建議拍完照就回民宿'],
    },
    {
      id: 'back',
      time: '16:00',
      title: '回 Megu Fuji Plus+',
      summary: '開車約 18－24 分鐘',
      place: 'meguFuji',
    },
    {
      id: 'dinner',
      time: '晚餐',
      title: '三ツ星（Motenashiya Three Stars）',
      summary: '居酒屋，18:00－24:00，不定期公休',
      place: 'threeStars',
      kid: { level: 'care', label: '先問有沒有禁菸座位' },
      cost: '每人約 2,000－6,000 日圓',
      payment: 'card',
      travel: { text: '從民宿走路 4 分鐘' },
      details: ['先打電話訂位：0555-72-8825'],
      links: [
        { label: 'Tabelog', url: 'https://tabelog.com/tw/yamanashi/A1903/A190301/19005209/' },
      ],
    },
  ],
  notes: [
    { title: '車程', text: '到河馬船為止，全部開車約 41 分鐘。平日不太塞，每段最多慢 4－6 分鐘。' },
  ],
  sections: [
    {
      id: 'dinner-backup',
      title: '晚餐備案',
      area: 'side',
      openOnDesktop: true,
      shortcut: '晚餐備案',
      blocks: [
        { type: 'text', text: '三ツ星沒有禁菸座位就改去。兩間都能刷卡、有兒童餐。' },
        { type: 'items', items: dinnerNearMegu },
      ],
    },
    {
      id: 'rainy-day',
      title: '雨天備案',
      area: 'side',
      shortcut: '雨天備案',
      blocks: [
        {
          type: 'items',
          items: [
            { place: 'heritageCenter', note: '週二有開，9:00－17:00，免費' },
            { place: 'michinoeki', note: '每天營業，週二 9:00－17:00' },
          ],
        },
        {
          type: 'text',
          tone: 'warn',
          heading: '週二休館，不要去',
          text: '雷達巨蛋館、キポキポ、忍野的森之中水族館、山中湖花之都公園。',
        },
      ],
    },
    {
      id: 'shrine',
      title: '神社必買',
      hint: '富士山公仔籤、金運卡、神玉',
      area: 'side',
      blocks: [
        {
          type: 'items',
          heading: '北口本宮富士淺間神社',
          hint: '單位是日圓，價格來自參拜紀錄，以現場為準',
          items: [
            { title: '富士山公仔籤', meta: '500', note: '籤藏在富士山小公仔裡，很受歡迎' },
            { title: '神玉', meta: '500', note: '跟 3/01 買的串在一起' },
            { title: '惠比壽籤、招財貓籤', meta: '各 300', note: '也是小公仔造型' },
            { title: '御朱印', meta: '500', note: '平日上午也可能要等約 10 分鐘' },
          ],
        },
        {
          type: 'items',
          heading: '新屋山神社 本宮',
          items: [
            {
              title: '金運卡',
              meta: '1,500',
              badges: [{ label: '只收現金', tone: 'warn' }],
              note: '最有名的授與品，放錢包',
            },
            { title: '神玉', meta: '500', note: '第 3 顆' },
            { title: '御朱印', meta: '300－500', note: '富士山形狀的朱印' },
          ],
        },
        {
          type: 'text',
          tone: 'care',
          heading: '不要在網路上買',
          text: '新屋山神社只在現場賣，官網寫沒有網路販售。參拜順序和買法看 3/01 的「神社怎麼買」。',
        },
      ],
    },
    {
      id: 'nearby',
      title: '附近還有什麼',
      area: 'side',
      blocks: [
        {
          type: 'items',
          items: [
            {
              place: 'nagomi',
              note: '湖邊的壽喜燒、涮涮鍋，可以代替小作當午餐，離小作開車 4 分鐘。11:00－15:30，最後點餐 14:30。午餐約 1,749－2,970 日圓，可刷卡。要先預約，順便問 3/02 有沒有開：0555-28-4151',
            },
            {
              place: 'michinoeki',
              note: '2026/12/19 新棟剛開幕，有看富士山的露台、湧泉和土產區，食堂吃得到吉田烏龍麵',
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
          items: [
            {
              title: '忍野八海 草餅',
              meta: '100－150',
              note: '現烤。味噌糰子約 200、烤魚約 1,000 日圓',
            },
            { title: '富士山形豆腐', meta: '約 250', note: '忍野的名產。要冷藏，當天在民宿吃' },
          ],
        },
      ],
    },
  ],
  weather: {
    station: '山中湖',
    low: -2,
    high: 10,
    rain: [5.5, 0, 0, 9, 33, 0, 0, 0, 0, 0],
    forecastUrl: 'https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=190000',
    forecastFrom: '2/23',
  },
  sources: [
    { label: '北口本宮授與品', url: 'https://sakuran-sanpo.com/khonguu/' },
    { label: '北口本宮御朱印', url: 'https://5syuin.ever.jp/blog/entry/2026/06/10.html' },
    { label: '新屋山神社', url: 'http://www.yamajinja.jp/' },
    { label: '金運卡', url: 'https://kanaeru.hillcrest.jp/mtfuji-luckcard/' },
    { label: '道の駅 富士吉田', url: 'https://fujiyoshida.net/spot/11' },
    { label: '忍野小吃價格', url: 'https://www.jalan.net/news/article/804662/' },
    { label: '河馬船時刻與票價', url: 'https://www.kaba-bus.com/yamanakako.html' },
    { label: '河馬船近況', url: 'https://response.jp/article/2026/12/22/420541.html' },
    { label: '忍野八海', url: 'https://www.gltjp.com/ja/article/item/21250/' },
    { label: '氣象廳', url: 'https://www.data.jma.go.jp/stats/etrn/index.php' },
  ],
}
