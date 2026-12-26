import type { DayPlan } from '@/types/trip'

const disney = 'https://www.tokyodisneyresort.jp/tc/'

export const day6: DayPlan = {
  day: 6,
  hotel: { place: 'maihamaView', note: '晚上從舞濱站搭接駁車回來' },
  alerts: [
    '07:40 搭接駁車去樂園',
    '前一晚在官方 App 綁好門票和信用卡',
    '入園後先買快速通關，熱門設施常排 2 小時以上',
    '20:30 煙火，接駁車末班 22:46',
  ],
  stops: [
    {
      id: 'shuttle',
      time: '07:40',
      title: '搭飯店接駁車',
      summary: '到 JR 舞浜站約 5 分鐘，再走約 11 分鐘',
      place: 'disneyland',
      details: ['每小時 00、20、40 分發車'],
      links: [{ label: '接駁車時刻與路線', url: 'https://www.viewhotels.co.jp/maihama/access/' }],
    },
    {
      id: 'security',
      time: '08:15',
      title: '排安檢',
      summary: '3/04 開 9:00－21:00。帶小摺凳或坐墊，小孩等得比較舒服',
      links: [{ label: '迪士尼攻略', url: 'https://bobbytravel.tw/tokyo-disneyland/' }],
    },
    {
      id: 'open',
      time: '09:00',
      title: '入園，用 App 買快速通關',
      summary: '先買美女與野獸，同時去排杯麵歡樂之旅',
      details: ['買完 60 分鐘後才能再買下一個', '4 歲以上都要買'],
    },
    {
      id: 'morning',
      time: '上午',
      title: '小熊維尼、小小世界、小飛象',
      summary: '邊排隊邊用手機先點午餐',
      kid: { level: 'ok', label: '都可以' },
    },
    {
      id: 'afternoon',
      time: '下午',
      title: '看米妮遊行，再去卡通城',
      summary: '遊行 1/13－3/31，約 40 分鐘',
      kid: { level: 'ok', label: '可以' },
      details: ['想要指定觀賞位置，每人 3,500 日圓，也是用 App 買', '記得讓小孩休息'],
    },
    {
      id: 'mcdonalds',
      time: '用餐',
      title: '麥當勞 IKSPIARI 店',
      summary: '午晚餐可吃，看當時兒童餐的玩具',
      place: 'mcdonalds',
      details: ['在舞濱站旁的商場裡，不在園區內', '約 8:00－22:00'],
    },
    {
      id: 'night',
      time: '晚上',
      title: '電子大遊行、煙火',
      summary: '遊行約 45 分鐘，煙火約 5 分鐘',
      pending: '約 2/08 看 3 月節目表確認時間',
      deadline: '煙火 20:30',
      details: ['時間是 12/25 的節目表：遊行 19:00、煙火 20:30', '風大會取消煙火'],
      links: [
        {
          label: '當月表演時間表',
          url: 'https://www.tokyodisneyresort.jp/tc/tdl/show/schedule/7002/',
        },
      ],
    },
    {
      id: 'back',
      time: '21:00',
      title: '回飯店',
      summary: 'JR 舞浜站南口 C 乘車處搭接駁車',
      place: 'maihamaView',
      deadline: '末班車 22:46',
      details: ['每小時 06、26、46 分發車，閉園後人多'],
    },
  ],
  notes: [
    {
      title: '3/04 沒開的設施',
      text: '叢林巡航（到 3/31）、米奇魔法交響樂（3/04 開始停）、灰姑娘童話大廳、魯賓遜大樹屋、太空山（重開日期未公布）。',
    },
  ],
  sections: [
    {
      id: 'attractions',
      title: '設施：身高、排隊、快速通關',
      hint: '先量身高：81、90、102 公分',
      area: 'main',
      openOnDesktop: true,
      shortcut: '設施',
      blocks: [
        {
          type: 'items',
          heading: '優先玩',
          hint: '排隊時間是 12/25 聖誕節下午 3 點的官網數字，平日可能較短。快速通關是每人每次、日圓',
          items: [
            {
              title: '美女與野獸',
              meta: '排 140 分',
              badges: [
                { label: '能自己坐好就行', tone: 'ok' },
                { label: '快速通關 2,500', tone: 'plain' },
              ],
              note: '最熱門，優先買',
            },
            {
              title: '杯麵歡樂之旅',
              meta: '排 120 分',
              badges: [
                { label: '要 81 公分', tone: 'care' },
                { label: '快速通關 1,500', tone: 'plain' },
              ],
              note: '會甩來甩去，節奏快',
            },
            {
              title: '小熊維尼獵蜜記',
              meta: '排 120 分',
              badges: [
                { label: '能自己坐好就行', tone: 'ok' },
                { label: '快速通關 1,500', tone: 'plain' },
              ],
              note: '不刺激，適合 5 歲',
            },
            {
              title: '怪獸電力公司',
              meta: '排 120 分',
              badges: [
                { label: '能自己坐好就行', tone: 'ok' },
                { label: '快速通關 1,000', tone: 'plain' },
              ],
              note: '拿手電筒找怪獸',
            },
          ],
        },
        {
          type: 'items',
          heading: '排隊短，穿插著玩',
          items: [
            {
              title: '小飛象、旋轉木馬',
              meta: '排 10－15 分',
              badges: [{ label: '能自己坐好就行', tone: 'ok' }],
            },
            {
              title: '小小世界',
              meta: '排 15 分',
              badges: [{ label: '沒有限制', tone: 'ok' }],
              note: '坐船，不刺激',
            },
            {
              title: '卡通城',
              meta: '排 5－30 分',
              badges: [{ label: '沒有限制', tone: 'ok' }],
              note: '米妮公館、高飛遊漆屋，可以跑跳',
            },
          ],
        },
        {
          type: 'items',
          heading: '要看身高',
          items: [
            {
              title: '飛濺山',
              meta: '排 25 分',
              badges: [
                { label: '要 90 公分', tone: 'care' },
                { label: '快速通關 1,500', tone: 'plain' },
              ],
              note: '會濕，天冷要考慮',
            },
            {
              title: '艾芝迷你雲霄飛車',
              meta: '排 5 分',
              badges: [{ label: '要 90 公分', tone: 'care' }],
            },
            {
              title: '巨雷山',
              meta: '排 30 分',
              badges: [
                { label: '要 102 公分', tone: 'care' },
                { label: '快速通關 1,500', tone: 'plain' },
              ],
            },
            {
              title: '星際旅行',
              meta: '排 30 分',
              badges: [{ label: '要 102 公分', tone: 'care' }],
            },
          ],
        },
      ],
    },
    {
      id: 'rainy-day',
      title: '雨天備案',
      hint: '改玩室內設施，帶雨衣',
      area: 'side',
      openOnDesktop: true,
      shortcut: '雨天備案',
      blocks: [
        {
          type: 'text',
          text: '室內設施：美女與野獸、小熊維尼、怪獸電力公司、小小世界。遊行可能縮短或取消，帶雨衣，比雨傘好用。',
        },
      ],
    },
    {
      id: 'shopping',
      title: '推薦買',
      hint: '米妮活動限定商品',
      area: 'side',
      blocks: [
        {
          type: 'items',
          heading: '米妮活動限定',
          hint: '1/12 開賣，單位是日圓',
          items: [
            { title: '愛心燈光棒', meta: '1,800' },
            { title: '泡泡玩具', meta: '1,600' },
            { title: '小汽車', meta: '1,700' },
            { title: '餅乾', meta: '1,100' },
            { title: '巧克力', meta: '1,300' },
            { title: '髮箍', meta: '2,600' },
          ],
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
            { title: 'Camera Center 拍照區', note: '米妮活動期間才有的拍照布置，在入口的世界市集' },
            { place: 'ikspiari', note: '舞濱站旁的商場，10:00－22:30' },
          ],
        },
      ],
    },
  ],
  weather: {
    station: '江戶川臨海',
    low: 4,
    high: 13,
    rain: [0, 0, 15.5, 3, 0, 0, 0, 0, 7.5, 30.5],
    note: '晚上偏冷，帶發熱衣和羽絨外套。',
    forecastUrl: 'https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=120000',
    forecastFrom: '2/25',
  },
  sources: [
    {
      label: '3/04 開園時間',
      url: 'https://www.tokyodisneyresort.jp/tdl/daily/calendar/20270304/',
    },
    { label: '設施與等候時間', url: `${disney}tdl/attraction.html` },
    { label: '遊行與煙火', url: `${disney}tdl/show.html` },
    { label: '票券', url: `${disney}ticket/index.html` },
    { label: '快速通關價格', url: `${disney}tdr/guide/app_service/disneypremieraccess.html` },
    { label: '停駛清單', url: 'https://www.tokyodisneyresort.jp/tdl/monthly/stop.html' },
    { label: '身高限制整理', url: 'https://castel.jp/p/542' },
    { label: '活動商品價格', url: 'https://dtimes.jp/post-1506782/' },
    { label: '氣象廳', url: 'https://www.data.jma.go.jp/stats/etrn/index.php' },
  ],
}
