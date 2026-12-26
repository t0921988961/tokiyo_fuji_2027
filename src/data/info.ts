import type { Link, Section } from '@/types/trip'

/** 每天天氣要準備什麼，順序是 Day 1 到 Day 8 */
export const weatherAdvice = [
  '帽子、手套。湖邊日落後很冷',
  '風大時纜車和船會停',
  '路上可能有雪，穿防滑鞋',
  '早上地面可能結冰',
  '近兩年都下大雨，雨衣必帶',
  '雨衣比雨傘好用',
  '白天幾乎都在室內',
  '影響不大，雨都不大',
]

export const infoSections: Section[] = [
  {
    id: 'flights',
    title: '航班',
    hint: '去程 07:15 起飛，回程 12:15 起飛',
    area: 'main',
    openOnDesktop: true,
    blocks: [
      {
        type: 'items',
        items: [
          { title: '去程 2/27（六）BR192', meta: '07:15 → 11:00', note: '台北松山 → 東京羽田' },
          { title: '回程 3/06（六）BR191', meta: '12:15 → 15:05', note: '東京羽田 → 台北松山' },
        ],
      },
    ],
  },
  {
    id: 'hotels',
    title: '住宿',
    area: 'main',
    openOnDesktop: true,
    blocks: [
      {
        type: 'items',
        items: [
          {
            place: 'newCentury',
            note: '2/27－3/01，2 晚。15:00 起可入住，附晚餐。最近站牌：Red Line 13 號',
          },
          { place: 'meguFuji', note: '3/01－3/03，2 晚。16:00 起可入住，在富士吉田，沒有附晚餐' },
          {
            place: 'maihamaView',
            note: '3/03－3/06，3 晚。15:00 起可入住。舊名東京灣舞濱酒店。1-34 Maihama, Urayasu, Chiba 279-0031，電話 047-355-1222',
          },
        ],
      },
    ],
  },
  {
    id: 'cash',
    title: '哪些地方要用現金',
    hint: '動物園裡沒有 ATM，3/03 前先領好',
    area: 'side',
    openOnDesktop: true,
    blocks: [
      {
        type: 'text',
        tone: 'warn',
        heading: '只收現金',
        text: 'ほうとう不動（2/28 午餐）、新屋山神社金運卡（3/02）、キポキポ（3/01 雨天備案）。',
      },
      {
        type: 'text',
        tone: 'care',
        heading: '先備現金',
        text: '巴士一日券（單次搭可用 Suica）。沒查到能不能刷卡的：水果攤、神社小物和御朱印、本町茶茶、Lake Bake、根場、風穴、忍野八海小吃、小作 山中湖店、動物飼料（100 日圓硬幣）。',
      },
      {
        type: 'text',
        tone: 'plain',
        heading: '可以刷卡',
        text: '纜車、動物園門票和餐廳、鳥開、步成、沼津魚がし鮨、三ツ星、藍屋、薩莉亞。',
      },
    ],
  },
  {
    id: 'pack',
    title: '要帶的東西',
    area: 'side',
    blocks: [
      {
        type: 'items',
        items: [
          { title: '日幣現金', note: '2/28 午餐「ほうとう不動」只收現金' },
          { title: '保暖衣物', note: '3/04 迪士尼晚上偏冷，帶發熱衣和羽絨外套' },
          { title: '雨衣', note: '3/03 動物園巴士上不能撐傘，近兩年這天都下大雨' },
          { title: '能捲過膝蓋的褲子', note: '3/05 teamLab 要赤腳走水' },
          { title: 'teamLab 的 QR 票', note: '門票當天 0:00 後才會顯示 QR code' },
        ],
      },
    ],
  },
  {
    id: 'customs',
    title: '帶水果和伴手禮回台灣',
    hint: '新鮮水果不能帶',
    area: 'side',
    blocks: [
      {
        type: 'text',
        tone: 'warn',
        heading: '新鮮水果不能帶回台灣',
        text: '草莓、葡萄、蜜柑都不行，買了要在日本吃完。沒申報被查到，罰新台幣 3,000－15,000 元。',
      },
      {
        type: 'text',
        tone: 'plain',
        heading: '可以帶',
        text: '柿餅這類果乾、餅乾、信玄餅、果醬、布丁。含肉的零食、泡麵、麵包不行，罰新台幣 1 萬－100 萬元。',
      },
      {
        type: 'text',
        tone: 'care',
        heading: '要放託運',
        text: '果醬、布丁、黑蜜這類液狀或膏狀的東西，超過 100 毫升不能帶上飛機。',
      },
    ],
  },
  {
    id: 'tax',
    title: '退稅',
    hint: '先退稅再託運',
    area: 'side',
    blocks: [
      {
        type: 'steps',
        items: [
          { title: '先付含稅價', text: '2026/11/01 起，出境時在機場機器掃護照才退稅' },
          { title: '同一天同一家店要滿 5,000 日圓', text: '用未稅價算' },
          {
            title: '先退稅再託運',
            text: '行李一託運就不能再辦。帶著全部退稅商品，先到出境大廳的機器掃護照，再去櫃台報到',
          },
        ],
      },
    ],
  },
  {
    id: 'kid',
    title: '出發前先量小孩',
    hint: '身高、褲襠到腳底的長度',
    area: 'side',
    blocks: [
      {
        type: 'items',
        items: [
          { title: '身高', note: '迪士尼有 81、90、102 公分三種門檻，差一點就不能搭' },
          { title: '褲襠到腳底的長度', note: 'teamLab 有水池，不到 40 公分要由大人抱著進去' },
        ],
      },
    ],
  },
  {
    id: 'times',
    title: '容易記錯的時間',
    area: 'side',
    blocks: [
      {
        type: 'items',
        items: [
          { title: '2/28 富士山纜車', note: '還是冬季時間，上山末班 16:20、下山末班 16:40' },
          { title: '3/01 西湖 根場', note: '3 月到 17:00，最後入場 16:30' },
          { title: '3/01 富岳風穴', note: '3 月上旬到 16:30' },
          { title: '3/03 富士野生動物園', note: '10:00－15:30 入園。3/11 以後才是 9:00－16:30' },
        ],
      },
    ],
  },
]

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
