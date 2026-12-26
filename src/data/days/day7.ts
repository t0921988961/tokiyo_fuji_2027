import type { DayPlan } from '@/types/trip'

export const day7: DayPlan = {
  day: 7,
  hotel: { place: 'maihamaView', note: '隔天 08:30 就要退房出發' },
  alerts: ['teamLab 3 月票還沒開賣，買到再排其他行程', '全家穿能捲過膝蓋的褲子，要赤腳走水'],
  stops: [
    {
      id: 'depart',
      time: '08:20',
      title: '從飯店出發',
      summary: '接駁車到 JR 舞浜站，京葉線到新木場，換有樂町線到豐洲站',
      pending: '票訂好後再確定出發時間',
      details: ['豐洲站 7 號出口，走 10 分鐘', '早上 7:32－8:32 電車最擠，這時已接近尾聲'],
    },
    {
      id: 'teamlab',
      time: '09:30',
      title: 'teamLab Planets 豐洲',
      summary: '帶小孩抓 2.5－3 小時',
      place: 'teamlab',
      pending: '門票還沒開賣',
      kid: { level: 'ok', label: '可以，全程牽著' },
      cost: '大人 3,600 起、4－12 歲 1,500 日圓',
      details: [
        '建議訂 09:30－10:00，10 點多的時段最快賣完',
        '3/05 有開，8:00－22:00，3 月只休 3/11。可改時段 3 次，不能退票',
        '門票當天 0:00 後才會顯示 QR code',
        '是豐洲的 Planets，不是麻布台的 Borderless',
        '出來後不能再進去，先上廁所',
      ],
      links: [{ label: '官方售票', url: 'https://teamlabplanets.dmm.com/zh_tw' }],
    },
    {
      id: 'lunch',
      time: '午餐',
      title: 'LaLaport 豐洲',
      summary: '美食街「Marina Kitchen」各吃各的，帶小孩最省事',
      place: 'lalaport',
      pending: '商場年度休館日還沒公布，2 月再查',
      kid: { level: 'ok', label: '可以' },
      details: [
        '平日 11:30 前或 13:30 後比較好找位子',
        '商店 10:00－21:00，美食街 11:00 才開',
        '地址：東京都江東区豊洲 2-4-9',
      ],
    },
    {
      id: 'play',
      time: '下午',
      title: '逛街、給小孩放電',
      summary: '中庭「キッズパーク」有跳跳山、溜滑梯，三種設施 5 歲都能玩',
      kid: { level: 'ok', label: '可以' },
      details: [
        '天氣不好會關。原定 2026 年 4 月完工，沒找到開放公告，當天先看現場',
        '不建議臨時加 KidZania，要花半天，太趕',
      ],
    },
    { id: 'dinner', time: '晚餐', title: '晚餐，地點未定', pending: '餐廳還沒選' },
    {
      id: 'back',
      time: '晚上',
      title: '回舞浜ビューホテル',
      summary: '整理行李，請飯店預約隔天 08:30 的計程車 2 台',
      place: 'maihamaView',
    },
  ],
  notes: [{ title: '正在換展', text: 'teamLab 的苔庭作品展到 1/04 為止，後面換什麼還沒公布。' }],
  sections: [
    {
      id: 'teamlab-kids',
      title: '帶 5 歲去 teamLab 要注意',
      hint: '水池、光線、鞋子、置物櫃',
      area: 'main',
      openOnDesktop: true,
      shortcut: '帶小孩注意',
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: '水池',
              text: '大人可能濕到膝蓋。小孩褲襠到腳底不到 40 公分時，要由大人抱著走。不想進水可以請工作人員帶你走別的路',
            },
            {
              title: '最適合小孩的區域',
              text: '運動森林：踩會晃動的石頭、畫動物讓牠跑到牆上。穿包住腳跟的鞋，現場可免費借鞋',
            },
            {
              title: '光線',
              text: '有很暗和閃光很強的地方，全程牽著。怕黑的小孩先看照片，讓他知道裡面長什麼樣子',
            },
            { title: '東西放哪裡', text: '有免費置物櫃。帶一條小毛巾和小孩的備用褲子' },
          ],
        },
      ],
    },
    {
      id: 'rainy-day',
      title: '雨天備案',
      hint: '兩個都在室內，照原行程走',
      area: 'side',
      openOnDesktop: true,
      shortcut: '雨天備案',
      blocks: [
        { type: 'text', text: 'teamLab 和 LaLaport 都在室內，照原行程走。足湯和公園取消就好。' },
        {
          type: 'text',
          tone: 'warn',
          heading: '不要去瓦斯科學館',
          text: '2026/9/23 已經閉館，舊攻略還會寫。',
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
              place: 'senkyaku',
              note: '江戶街景的美食街，餐廳多半 10:00－22:00，3 樓到 20:00。8 樓有免費足湯，9:00－22:00',
            },
            { place: 'toyosuPark', note: 'LaLaport 旁的海邊公園，小孩可以跑' },
          ],
        },
      ],
    },
    {
      id: 'shopping',
      title: '推薦買',
      hint: 'LaLaport 一次買齊',
      area: 'side',
      blocks: [
        {
          type: 'text',
          text: '玩具反斗城、UNIQLO、無印良品、ABC-MART 都有。同一天同一家滿 5,000 日圓（未稅）可退稅。',
        },
      ],
    },
  ],
  weather: {
    station: '江戶川臨海',
    low: 6,
    high: 14,
    rain: [0, 32, 0.5, 0.5, 1.5, 0, 0, 15.5, 10, 0],
    forecastUrl: 'https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=130000',
    forecastFrom: '2/26',
  },
  sources: [
    { label: 'teamLab 官網', url: 'https://www.teamlab.art/jp/e/planets/' },
    { label: 'teamLab 購票', url: 'https://teamlabplanets.dmm.com/zh_tw' },
    { label: 'LaLaport 豐洲', url: 'https://mitsui-shopping-park.com/lalaport/toyosu/hour/' },
    {
      label: '兒童遊樂區',
      url: 'https://mitsui-shopping-park.com/lalaport/mamawith/toyosu/approach/149.html',
    },
    { label: 'LaLaport 整修', url: 'https://www.crank-in.net/trend/trip/182336/1' },
    { label: '千客万来足湯', url: 'https://www.gotokyo.org/tc/spot/1858/index.html' },
    { label: '氣象廳', url: 'https://www.data.jma.go.jp/stats/etrn/index.php' },
  ],
}
