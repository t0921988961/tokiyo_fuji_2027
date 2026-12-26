export interface CharterDay {
  date: string
  route: string
  hours: number
  riders: number
  /** 28 吋行李箱幾個 */
  luggage: number
  /** 新台幣 */
  price: number
  note?: string
}

export const charterDays: CharterDay[] = [
  {
    date: '2/27（六）',
    route: '羽田機場 → 河口湖',
    hours: 8,
    riders: 5,
    luggage: 5,
    price: 13500,
    note: '原價 $14,700，車行已確認給優惠價',
  },
  { date: '3/01（一）', route: '富士吉田、西湖', hours: 8, riders: 5, luggage: 5, price: 13500 },
  {
    date: '3/02（二）',
    route: '神社、忍野八海、山中湖',
    hours: 10,
    riders: 7,
    luggage: 7,
    price: 13500,
  },
  {
    date: '3/03（三）',
    route: '河口湖 → 動物園 → 舞濱',
    hours: 10,
    riders: 7,
    luggage: 7,
    price: 13500,
  },
]

const share = (days: CharterDay[]) =>
  Math.round(days.reduce((sum, day) => sum + day.price / day.riders, 0))

export const totalPrice = charterDays.reduce((sum, day) => sum + day.price, 0)

/** 每天的費用由當天搭乘的人平分，小孩算 1 人 */
export const riderGroups = [
  { name: '全程搭乘', people: '4 大 1 小', perPerson: share(charterDays) },
  { name: '3/02 起加入', people: '2 大', perPerson: share(charterDays.slice(2)) },
]

export const payments = [
  { when: '訂金 50%', amount: 27000, note: '已下訂，確認單日期 2026/10/30' },
  {
    when: '尾款 50%，2/20 前',
    amount: 27000,
    note: '轉帳，不用準備日幣給司機。確認單寫出發前 7 天付清，車行之前說用車前 3 天（2/24），先照早的付',
  },
]

/** 網站是公開的，圖上的姓名和手機要先遮住 */
export const receipt = {
  src: 'images/charter-receipt.webp',
  width: 1682,
  height: 1222,
  note: '大豐旅行社，2026/10/30。4 天共 $54,000，訂金 $27,000。姓名和手機已遮住',
}

export const vehicle = [
  { title: '綠牌車', note: '車行說目前有車，不用補價差。確認單上沒寫綠牌，付尾款前再確認一次' },
  { title: '乘客險', note: '已包含' },
  { title: '司機', note: '說中文。已告知有小孩同行，車行答應安排好溝通的司機' },
  { title: '司機住宿', note: '3/01－3/03 住河口湖當地，省下東京來回的空車時間' },
]

export const charterRules = [
  { title: '不能免費取消', text: '下訂後就不能免費取消' },
  { title: '超時要加錢', text: '超過當天包車時數，每小時加收 5,000 日圓。怎麼付車行還沒說明' },
  { title: '改路線要先問', text: '要先請車行同意，路線要順著走，不能折返' },
  { title: '時間從約定時開始算', text: '2/27 從 13:00 起算，航班延誤也一樣' },
  {
    title: '每天可用時段',
    text: '最早 08:00 開始，最晚 22:00 結束。從河口湖出發的時間要另外跟車行確認',
  },
]

export const included = '車資、油資、過路費、司機餐食與小費、乘客險'
export const excluded =
  '自己的餐費、景點門票、領隊導遊、富士山五合目通行費。3/03 司機的動物園門票也由我們出'
