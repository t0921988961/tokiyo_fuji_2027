import type { DayPlan } from '@/types/trip'

export const day8: DayPlan = {
  day: 8,
  alerts: [
    '08:30 退房，7 人要叫 2 台計程車',
    '要託運的先買好裝箱，退稅後才能託運',
    '12:15 從羽田第 3 航廈起飛',
    '新鮮水果上飛機前吃完',
  ],
  stops: [
    {
      id: 'checkout',
      time: '08:30',
      title: '退房，搭計程車去羽田',
      summary: '前一晚請飯店預約 2 台。到第 3 航廈約 28－50 分鐘',
      place: 'hanedaT3',
      details: ['7 人加行李，1 台坐不下', '想在機場買東西，09:00 出發會太趕'],
    },
    {
      id: 'shop-before',
      time: '09:20',
      title: '先逛 4 樓、5 樓，買要託運的',
      summary: '先買點心和零食，約 50 分鐘',
      place: 'edoKoji',
      details: [
        '4 樓 Edo食賓館買點心：芝麻蛋、銀座 WEST 葉子派、砂糖奶油樹',
        '5 樓唐吉訶德買零食：起司磚、小蝦腰果',
        '5 樓 HAIKARA 買小孩的：吉伊卡哇機長鑰匙圈',
        '價格和更多推薦看下面的「推薦買什麼」',
        '行李箱先不要託運，分兩組輪流顧行李、輪流逛',
        '同一家店滿 5,000 日圓（未稅）才能退稅，結帳時要出示護照',
      ],
      shops: ['edoSweets', 'hanedaDonki', 'hanedaHaikara', 'hanedaBic'],
    },
    {
      id: 'tax',
      time: '10:10',
      title: '裝箱，到 3 樓機器辦退稅',
      summary: '在出境大廳、安檢前，13 台，24 小時',
      deadline: '一定要在託運前辦',
      details: [
        '每個人掃自己的護照。之前在市區買的退稅商品也要全部帶著',
        '畫面顯示綠色就完成，紅色要到旁邊給海關檢查',
        '先把退稅商品放在行李箱最上面，被抽查比較好拿',
      ],
      links: [
        {
          label: '羽田機場退稅說明',
          url: 'https://tokyo-haneda.com/text/service/facilities/tax_refund.html',
        },
      ],
    },
    {
      id: 'check-in',
      time: '10:30',
      title: '長榮櫃檯報到、託運行李',
      summary: '3 樓出境大廳',
      deadline: '通常起飛前 1 小時（11:15）截止',
      details: ['行動電源不能託運，要隨身帶', '託運後行李就拿不回來，不能再補辦退稅'],
    },
    {
      id: 'deck',
      time: '10:45',
      title: '5 樓玩具店、展望台',
      summary: '玩具店 10:00 才開，託運後兩手空空再帶小孩去',
      shops: ['hanedaToys', 'hanedaGacha'],
      place: 'hanedaDeck',
      kid: { level: 'ok', label: '可以看飛機' },
      cost: '展望台免費',
      optional: true,
    },
    {
      id: 'security',
      time: '11:05',
      title: '安檢、出境',
      summary: '進去後就不能回 4 樓、5 樓',
    },
    {
      id: 'shop-after',
      time: '11:25',
      title: '領退稅現金，逛 3 樓免稅店',
      summary: 'UNIQLO、化妝品在這裡買，約 20 分鐘',
      place: 'tiatCentral',
      details: [
        '退稅機「Self Tax Refund」24 小時，掃護照領日圓現金。有些店不能在這裡領，買的時候先問',
        '店家看下面的「出境後買」',
      ],
      shops: ['hanedaUniqlo', 'tiatCentral', 'tokyoSouvenir'],
    },
    {
      id: 'gate',
      time: '11:45',
      title: '到登機門',
      summary: '登機門和登機時間看登機證',
      deadline: '有些登機門要走一段路，不要逛到最後',
    },
    {
      id: 'flight',
      time: '12:15',
      title: '羽田 → 台北松山',
      summary: '長榮 BR191，15:05 到第 1 航廈',
    },
  ],
  notes: [
    {
      title: '時間不夠時',
      text: '先放掉 5 樓玩具店和展望台。退稅和託運不能省，11:05 前要去安檢。',
    },
  ],
  sections: [
    {
      id: 'picks',
      title: '推薦買什麼',
      hint: '按「圖片」看長相，日文可以給店員看',
      area: 'main',
      openOnDesktop: true,
      shortcut: '買什麼',
      blocks: [
        {
          type: 'text',
          tone: 'plain',
          heading: '先買重的和液體',
          text: '下面的點心安檢前、出境後都有賣。行李箱塞不下或時間不夠，點心可以出境後再買。',
        },
        {
          type: 'items',
          heading: '日本人推薦的',
          hint: '日本論壇近兩年 5 串、約 2,000 則留言，挑常被提到、這裡買得到的。含稅價，2026 年 12 月查',
          shops: ['edoSweets'],
          items: [
            {
              title: '芝麻蛋 ごまたまご，12 個 1,620 日圓',
              productName: '東京たまご ごまたまご',
              note: '41 則提到。外層白巧克力，裡面是黑芝麻餡，有人說收到這個比東京香蕉開心',
            },
            {
              title: '銀座 WEST 葉子派，8 片 1,620 日圓',
              productName: '銀座ウエスト リーフパイ',
              note: '34 則提到，有人每次都買給自己吃。酥皮灑粗糖，買盒裝比較不會碎',
            },
            {
              title: '鴿子餅乾，8 片 1,220 日圓',
              productName: '豊島屋 鳩サブレー 8枚入',
              note: '25 則提到。鎌倉的奶油餅乾，鴿子形狀，小孩也適合',
            },
            {
              title: 'BERNE 巧克力千層酥，8 個 1,080 日圓',
              productName: 'ベルン ミルフィユ',
              note: '14 則提到。長條千層酥裹巧克力，單個包裝',
            },
            {
              title: 'ねんりん家年輪蛋糕，1 條 864 日圓',
              productName: 'ねんりん家 マウントバーム しっかり芽',
              note: '11 則提到。外層烤得脆，裡面濕潤。蛋糕類放不久，買之前看有效日期',
            },
          ],
        },
        {
          type: 'items',
          heading: '其他點心',
          hint: '先到 4 樓 Edo食賓館找。含稅價，2026 年 12 月查',
          shops: ['edoSweets'],
          items: [
            {
              title: '砂糖奶油樹，14 個 1,350 日圓',
              productName: 'シュガーバターサンドの木 14個入',
              note: '羽田官網人氣第 1 名。穀物酥餅夾白巧克力，單片包裝，適合分送同事',
            },
            {
              title: '小熊東京香蕉，8 個 1,404 日圓',
              productName: '空とぶ東京ばな奈くまッス',
              note: '羽田機場版，蜂蜜香蕉口味，小孩會喜歡。蛋糕類放不久，買之前看有效日期',
            },
            {
              title: '羽雲銅鑼燒，5 個 1,296 日圓',
              productName: '叶匠壽庵 羽雲',
              note: '羽田限定，雲朵圖案。約可放 12 天，回家先吃',
            },
            {
              title: 'YOKU MOKU 雪茄蛋捲，20 根 1,998 日圓',
              productName: 'ヨックモック シガール 20本入',
              note: '約可放 40 天。30 根 2,970 日圓',
            },
            {
              title: '東京牛奶起司工房餅乾，9 片 1,458 日圓',
              productName: '東京ミルクチーズ工場 ソルト＆カマンベールクッキー',
              note: '鹽味卡芒貝爾起司口味，喜歡鹹甜的選這個',
            },
          ],
        },
        {
          type: 'items',
          heading: '藥妝',
          hint: '5 樓唐吉訶德、4 樓 Air BicCamera。機場店比較小，不一定每樣都有',
          shops: ['hanedaDonki', 'hanedaBic'],
          items: [
            {
              title: '毛穴撫子 米精華面膜',
              productName: '毛穴撫子 お米のマスク',
              note: '保濕面膜',
            },
            {
              title: 'DHC 護唇膏',
              productName: 'DHC 薬用リップクリーム',
              note: '體積小，適合分送',
            },
          ],
        },
        {
          type: 'items',
          heading: '零食',
          hint: '5 樓唐吉訶德。含肉的泡麵不能帶回台灣',
          shops: ['hanedaDonki'],
          items: [
            {
              title: '森永 BAKE 起司磚',
              productName: '森永 ベイク クリーミーチーズ',
              note: '烤過的起司巧克力磚',
            },
            {
              title: '小蝦腰果，市區約 650 日圓',
              productName: '情熱価格 小エビとカシューナッツ',
              note: '唐吉訶德自有品牌，甜甜鹹鹹',
            },
            {
              title: '蜂蜜起司洋芋片，市區約 200 日圓',
              productName: '情熱価格 キャニスターポテトチップス ハニーチーズ',
              note: '唐吉訶德自有品牌，罐裝 150 公克',
            },
          ],
        },
        {
          type: 'items',
          heading: '小孩的',
          hint: '5 樓，價格是 2024 年的，以現場為準',
          shops: ['hanedaHaikara', 'hanedaToys'],
          items: [
            {
              title: '吉伊卡哇機長鑰匙圈，440 日圓',
              productName: '空港限定 ちいかわ ダイカットキーホルダー パイロット',
              note: 'HAIKARA，機場限定',
            },
            {
              title: '飛機磁鐵 3 個一組，990 日圓',
              productName: '飛行機マグネット 3機種セット ANA JAL',
              note: 'HAIKARA，有 ANA 和 JAL',
            },
            {
              title: '機場積木 nanoblock，1,760 日圓',
              productName: '博品館 nanoblock Hi! Airport',
              note: '博品館，10:00 才開。積木只有 4 公釐，要大人陪著拼',
            },
          ],
        },
        {
          type: 'items',
          heading: '出境後再買',
          hint: '3 樓免稅店，自己提上飛機',
          shops: ['tiatCentral'],
          items: [
            {
              title: 'ROYCE 生巧克力，約 1,125 日圓',
              productName: 'ロイズ 生チョコレート オーレ',
              note: '要冷藏，結帳時問有沒有保冷袋，回家馬上冰',
            },
          ],
        },
      ],
    },
    {
      id: 'before-bags',
      title: '託運前買：4 樓、5 樓',
      hint: '液體、點心、零食，買完放進行李箱',
      area: 'main',
      openOnDesktop: true,
      shortcut: '託運前買',
      blocks: [
        {
          type: 'text',
          tone: 'care',
          heading: '這些一定要託運前買',
          text: '超過 100 毫升的化妝水、醬料、果醬、布丁，還有剪刀、刀具。出境前買的這些東西過不了安檢，只能放託運。',
        },
        {
          type: 'items',
          heading: '09:20 就有開',
          items: [
            {
              place: 'edoSweets',
              note: '4 樓，6:30－22:00。和菓子、洋菓子都有，伴手禮可以在這裡一次買',
            },
            {
              place: 'hanedaBic',
              note: '4 樓，7:00－22:00。藥妝、日用品、小家電',
            },
            {
              place: 'hanedaDonki',
              note: '5 樓，9:00－22:50。零食、藥妝、各地限定點心',
            },
            {
              place: 'hanedaHaikara',
              note: '5 樓，9:00－21:00。卡通人物商品，小孩會喜歡',
            },
            {
              place: 'hanedaDrug',
              note: '3 樓出境大廳，7:00－22:00。漏買藥妝時，託運前在這裡補',
            },
          ],
        },
        {
          type: 'items',
          heading: '10:00 才開，託運後、安檢前再去',
          hint: '買小東西隨身帶',
          items: [
            { place: 'hanedaToys', note: '5 樓，10:00－21:00。玩具店，有約 50 公尺的軌道賽車' },
            { place: 'hanedaGacha', note: '5 樓，10:00－21:00。約 500 台扭蛋機，先換好零錢' },
          ],
        },
      ],
    },
    {
      id: 'after-bags',
      title: '出境後買：3 樓',
      hint: 'UNIQLO、化妝品，買完自己提上飛機',
      area: 'main',
      openOnDesktop: true,
      shortcut: '出境後買',
      blocks: [
        {
          type: 'text',
          tone: 'plain',
          heading: '這時不能再放託運',
          text: '全部要手提上飛機，不要買太多。化妝水可以在這裡買，已經過了安檢，直飛台北可以帶。不用再辦退稅。',
        },
        {
          type: 'items',
          items: [
            {
              place: 'hanedaUniqlo',
              note: '3 樓，7:00－23:00。店面小，以男裝、女裝和限定商品為主。童裝和厚外套 3/05 先在 LaLaport 買，才能放託運',
            },
            {
              place: 'tiatCentral',
              note: '3 樓，24 小時。大型綜合免稅店，有化妝品、食品',
            },
            {
              place: 'tokyoSouvenir',
              note: '3 樓，6:00－24:00。日本伴手禮，最後補買用',
            },
          ],
        },
      ],
    },
    {
      id: 'rainy-day',
      title: '雨天備案',
      hint: '不用改，機場都在室內',
      area: 'side',
      openOnDesktop: true,
      blocks: [{ type: 'text', text: '機場都在室內。雨天計程車比較難叫，前一晚請飯店先預約。' }],
    },
    {
      id: 'nearby',
      title: '機場裡可以逛',
      area: 'side',
      openOnDesktop: true,
      blocks: [
        {
          type: 'items',
          items: [
            {
              place: 'edoKoji',
              note: '4 樓。仿江戶時代的街道，餐廳和土產店都在這裡。旁邊有仿造的日本橋可以拍照',
            },
            { place: 'hanedaDeck', note: '5 樓。免費、24 小時開放，近距離看飛機，小孩會喜歡' },
          ],
        },
      ],
    },
  ],
  weather: {
    station: '羽田',
    low: 7,
    high: 13,
    rain: [3.5, 1.5, 3.5, 0, 0.5, 0, 2, 8.5, 0, 0],
    note: '下雨次數多，但雨量都不大。',
    forecastUrl: 'https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=130000',
    forecastFrom: '2/27',
  },
  sources: [
    {
      label: '江戶小路與展望台',
      url: 'https://tabichannel.com/article/928/haneda_international_terminal',
    },
    { label: '日本論壇：東京伴手禮（2026/10）', url: 'https://girlschannel.net/topics/6297210/' },
    { label: '日本論壇：收到會開心的東京伴手禮', url: 'https://girlschannel.net/topics/5267721/' },
    { label: '羽田機場人氣商品', url: 'https://tokyo-haneda.com/goods/search.html' },
    { label: '唐吉訶德推薦 40 樣', url: 'https://www.funliday.com/posts/donki-best40/' },
    { label: '第 3 航廈伴手禮', url: 'https://thegate12.com/jp/article/771' },
    { label: '羽田機場商店', url: 'https://tokyo-haneda.com/shop_and_dine/search_s.html' },
    { label: '羽田機場免稅店', url: 'https://tokyo-haneda.com/shop_and_dine/search_df.html' },
    { label: '氣象廳', url: 'https://www.data.jma.go.jp/stats/etrn/index.php' },
  ],
}
