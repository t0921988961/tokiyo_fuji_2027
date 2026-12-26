export interface Todo {
  /** 問誰，或什麼時候要做 */
  tag: string
  title: string
  note?: string
  link?: { label: string; url: string }
  done: boolean
}

/** 完成後把 done 改成 true */
export const questions: Todo[] = [
  {
    tag: '車行',
    title: '2/27 13:00 羽田上車，能先停水果攤嗎？',
    note: '先停水果攤再去飯店。航班延誤也從 13:00 起算',
    done: false,
  },
  {
    tag: '車行',
    title: '3/01 這樣的路線可以嗎？',
    note: '富士吉田 → 西湖 → 河口湖 → 富士吉田，會折返',
    done: false,
  },
  {
    tag: '車行',
    title: '3/02 能 08:30 出發嗎？',
    note: '可用 10 小時，最早 08:00、最晚到 22:00',
    done: false,
  },
  {
    tag: '車行',
    title: '3/03 司機能開進動物區嗎？',
    note: '司機門票由我們出。車子被動物弄傷，園方不賠',
    done: false,
  },
  {
    tag: '車行',
    title: '3/01－3/03 有裝雪胎嗎？',
    note: '下雪或結冰時需要。順便問遇到下雪怎麼安排',
    done: false,
  },
  {
    tag: '飯店',
    title: '2/27 晚餐能約 18:30 嗎？',
    note: '新世紀飯店，最晚 19:30 開始用餐',
    done: false,
  },
  {
    tag: '飯店',
    title: '2/28、3/01 小孩的早餐有加到嗎？',
    note: '新世紀飯店 9/05 的信只列晚餐和棉被，沒有早餐',
    done: false,
  },
  {
    tag: '民宿，2/25 前',
    title: '3/01 是自助入住嗎？密碼收到了嗎？',
    note: 'Megu Fuji Plus+，0555-28-5750。訂房寫 6 位大人，也順便告知還有 1 個小孩',
    done: false,
  },
  {
    tag: '餐廳',
    title: '3/02 三ツ星有開嗎？有 7 人的禁菸座位嗎？',
    note: '電話 0555-72-8825。每月可能休一天，日期不固定。不行就改去藍屋',
    done: false,
  },
  {
    tag: '同行的人',
    title: '中途加入的人 3/01 幾點到河口湖站？',
    note: '原本預計 9:30，也先說好在哪裡會合',
    done: false,
  },
  {
    tag: '同行的人',
    title: '有沒有人滿 65 歲？',
    note: '動物園費用目前用「都未滿 65 歲」計算',
    done: false,
  },
  {
    tag: '同行的人',
    title: '小孩現在幾公分？',
    note: '迪士尼有 81、90、102 公分三種門檻',
    done: false,
  },
]

export const bookings: Todo[] = [
  {
    tag: '12/28 起',
    title: '3/05 teamLab 門票',
    note: '12 月底左右開賣，每天看。訂到再選午晚餐',
    link: { label: '官方售票', url: 'https://teamlabplanets.dmm.com/zh_tw' },
    done: false,
  },
  {
    tag: '1/04（一）13:00',
    title: '3/04 迪士尼門票',
    note: '5 歲買兒童票（4－11 歲）',
    link: { label: '票券說明', url: 'https://www.tokyodisneyresort.jp/tc/ticket/index.html' },
    done: false,
  },
  {
    tag: '約 1/31',
    title: '3/02 河馬船',
    note: '30 天前開放，建議 14:30。官網 12/26 掛「緊急維修中」，先確認有開',
    link: { label: '時刻表與報名', url: 'https://www.kaba-bus.com/yamanakako.html' },
    done: false,
  },
  {
    tag: '2/01（一）11:00',
    title: '3/03 動物園叢林巴士',
    note: '只有約 1 成能預訂，沒搶到就當天入園後買',
    link: { label: '叢林巴士', url: 'https://www.fujisafari.co.jp/tour-safari/jungle-bus/' },
    done: false,
  },
  {
    tag: '2/04（四）09:00',
    title: '3/04 迪士尼餐廳',
    note: '想坐下來吃才要訂，1 個月前開放',
    done: false,
  },
  {
    tag: '約 2/08',
    title: '看迪士尼 3 月節目表',
    note: '確認 3/04 煙火和遊行時間',
    link: {
      label: '表演時間表',
      url: 'https://www.tokyodisneyresort.jp/tc/tdl/show/schedule/7002/',
    },
    done: false,
  },
  {
    tag: '2 月中',
    title: '看 3/05 LaLaport 有沒有休館',
    note: '商場的年度休館日還沒公布',
    link: { label: '營業時間', url: 'https://mitsui-shopping-park.com/lalaport/toyosu/hour/' },
    done: false,
  },
  {
    tag: '出發前一週',
    title: '再看一次營業時間、天氣',
    note: '先看「實用資訊」的「可能沒開的店」。巴士末班 18:31、18:27 也要再對新時刻表',
    link: { label: '新時刻表', url: 'https://bus.fujikyu.co.jp/fujitour/' },
    done: false,
  },
  {
    tag: '2/20 前',
    title: '包車尾款 NT$27,000',
    note: '轉帳。確認單寫出發前 7 天付清，2/20 是週六，最好 2/19 前轉',
    done: false,
  },
  {
    tag: '3/02 前',
    title: '3/03 動物園電子票',
    note: '大人 7 張（含司機）、小孩 1 張。先買好，大人便宜 500、小孩便宜 300 日圓',
    done: false,
  },
]
