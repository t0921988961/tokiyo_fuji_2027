import type { Section } from '@/types/trip'
import { hotels, type HotelId } from './hotels'

/** 實用資訊的分類，id 會出現在網址 */
export const infoGroups = [
  { id: 'stay', label: '機酒' },
  { id: 'prep', label: '準備' },
  { id: 'cash', label: '現金' },
  { id: 'weather', label: '天氣' },
  { id: 'road', label: '路況' },
  { id: 'return', label: '回國' },
] as const

export type InfoGroupId = (typeof infoGroups)[number]['id']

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

export const infoSections: (Section & { group: InfoGroupId })[] = [
  {
    id: 'flights',
    group: 'stay',
    title: '航班',
    hint: '去程 07:15 起飛，回程 12:15 起飛',
    area: 'main',
    blocks: [
      {
        type: 'items',
        items: [
          {
            title: '去程 2/27（六）BR192',
            meta: '07:15 → 11:00',
            note: '松山第 1 航廈 → 羽田第 3 航廈。飛 2 小時 45 分',
          },
          {
            title: '回程 3/06（六）BR191',
            meta: '12:15 → 15:05',
            note: '羽田第 3 航廈 → 松山第 1 航廈。飛 3 小時 50 分',
          },
          { title: '機型和艙等', note: '長榮航空，波音 787-10，經濟艙（經典）' },
          { place: 'songshanT1' },
          { place: 'hanedaT3' },
        ],
      },
    ],
  },
  {
    id: 'hotels',
    group: 'stay',
    title: '住宿',
    hint: '入住、退房時間，有沒有早餐',
    area: 'side',
    blocks: [
      {
        type: 'items',
        items: Object.entries(hotels).map(([place, hotel]) => ({
          place: place as HotelId,
          note: `${hotel.stay}。入住 ${hotel.checkIn}，退房 ${hotel.checkOut}。早餐：${hotel.breakfast}。晚餐：${hotel.dinner}`,
        })),
      },
    ],
  },
  {
    id: 'cash-amount',
    group: 'cash',
    title: '要準備多少現金',
    hint: '2 大 1 小約 7 萬日圓',
    area: 'main',
    blocks: [
      {
        type: 'text',
        tone: 'plain',
        heading: '2 大 1 小準備 7 萬日圓',
        text: '會用到的約 37,100，其他約 31,700 當預備金。水果、小吃、交通是估的。沒有算住宿、伴手禮，也沒有算幫別人先付的錢。',
      },
      {
        type: 'items',
        heading: '每天會用到（日圓）',
        items: [
          { title: '2/27（六）', meta: '4,000', note: '水果攤 3,000、來回巴士 1,000' },
          {
            title: '2/28（日）',
            meta: '11,000',
            note: '巴士一日券 3,000、午餐ほうとう不動 4,000（只收現金）、Lake Bake 2,500、點心 1,500',
          },
          {
            title: '3/01（一）',
            meta: '6,800',
            note: '溫泉稅 600、本町茶茶 2,000、神社小物 2,300、根場 1,000、風穴 900',
          },
          {
            title: '3/02（二）',
            meta: '11,300',
            note: '北口本宮 1,800、新屋山神社 2,500（金運卡只收現金）、忍野八海小吃 3,000、小作午餐 4,000',
          },
          { title: '3/03（三）', meta: '1,000', note: '動物飼料，一份 100 起' },
          { title: '3/04（四）', meta: '1,000', note: '迪士尼零用' },
          { title: '3/05（五）', meta: '2,000', note: '電車票或 IC 卡加值' },
          { title: '合計', meta: '37,100' },
        ],
      },
      {
        type: 'items',
        heading: '預備金（日圓）',
        hint: '不一定會用到',
        items: [
          { title: '計程車', meta: '15,000' },
          { title: '晚餐突然不能刷卡', meta: '10,000' },
          { title: '3/01 午餐步成', meta: '5,000' },
          { title: '雨天備案', meta: '1,700' },
          {
            title: '合計',
            meta: '31,700',
            note: '包車超時一小時 5,000，怎麼付還沒確認，先留在這裡',
          },
        ],
      },
      {
        type: 'steps',
        heading: '怎麼帶',
        items: [
          { title: '分兩次換', text: '出國前換 5 萬，另外 2 萬到羽田再領' },
          {
            title: '多帶小鈔和零錢',
            text: '1,000 日圓鈔票，加上 100、500 硬幣，付神社、巴士和動物飼料',
          },
          { title: '3/03 前先領好', text: '動物園裡沒有 ATM' },
        ],
      },
    ],
  },
  {
    id: 'cash',
    group: 'cash',
    title: '哪些地方要用現金',
    hint: '動物園裡沒有 ATM，3/03 前先領好',
    area: 'side',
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
    group: 'prep',
    title: '要帶的東西',
    area: 'main',
    blocks: [
      {
        type: 'items',
        items: [
          { title: '日幣現金', note: '2 大 1 小約 7 萬日圓，明細看「現金」' },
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
    group: 'return',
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
    group: 'return',
    title: '退稅',
    hint: '先退稅再託運',
    area: 'main',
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
          {
            title: '出境後領現金',
            text: '羽田 3 樓安檢後有退稅機，掃護照領日圓。有些店不能在這裡領，買的時候先問',
          },
        ],
      },
    ],
  },
  {
    id: 'kid',
    group: 'prep',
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
    id: 'may-close',
    group: 'prep',
    title: '可能沒開的店',
    hint: '其他主要行程，去的時間都有開',
    area: 'side',
    openOnDesktop: true,
    blocks: [
      {
        type: 'items',
        hint: '2026/12/26 查。出發前一週再看一次',
        items: [
          { title: '2/28 Lake Bake', note: '週日照常開，但會臨時休息。當天先打 0555-76-7585' },
          { title: '3/01 本町茶茶', note: '餐車，當天早上看店家 IG 限時動態' },
          { title: '3/02 河馬船', note: '官網掛「緊急維修中」，訂票前再查。強風或下雪也會停' },
          { title: '3/02 三ツ星', note: '每月可能休一天，日期不固定。訂位時先問' },
          { title: '3/05 LaLaport 豐洲', note: '年度休館日還沒公布，2 月再查' },
        ],
      },
    ],
  },
  {
    id: 'times',
    group: 'prep',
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
