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
      summary: '液體、點心、藥妝先買，約 50 分鐘',
      place: 'edoKoji',
      details: [
        '4 樓 Edo食賓館買點心：砂糖奶油樹、小熊東京香蕉、虎屋羊羹',
        '5 樓唐吉訶德買藥妝和零食：蒸氣眼罩、穴位貼布、眼藥水',
        '5 樓 HAIKARA 買小孩的：吉伊卡哇機長鑰匙圈',
        '價格和更多推薦看下面的「推薦買什麼」',
        '行李箱先不要託運，分兩組輪流顧行李、輪流逛',
        '同一家店滿 5,000 日圓（未稅）才能退稅，結帳時要出示護照',
      ],
      shops: ['edoSweets', 'hanedaBic', 'hanedaDonki', 'hanedaHaikara', 'hanedaDrug'],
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
      summary: 'UNIQLO、酒、化妝品在這裡買，約 20 分鐘',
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
          heading: '先買重的、液體和藥妝',
          text: '下面的點心安檢前、出境後都有賣。行李箱塞不下或時間不夠，點心可以出境後再買。',
        },
        {
          type: 'items',
          heading: '點心',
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
              title: '虎屋羊羹，7 條 2,484 日圓',
              productName: 'とらや 空港限定 小形羊羹 7本入',
              note: '機場限定包裝，約可放 8 個月，適合送長輩。放託運比較保險',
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
              title: '花王蒸氣眼罩',
              productName: 'めぐりズム 蒸気でホットアイマスク',
              note: '會自己變熱，飛機上也能用',
            },
            {
              title: 'ROIHI-TSUBOKO 穴位貼布',
              productName: 'ロイヒつぼ膏',
              note: '圓形小貼布，有溫熱感，貼肩頸和腰',
            },
            {
              title: '休足時間 涼感貼片',
              productName: '休足時間 ライオン',
              note: '走一整天後貼小腿、腳底',
            },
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
          heading: '常備藥',
          hint: '帶回台灣每種最多 12 盒，全部合計 36 盒。這些是大人用的，不要給小孩',
          shops: ['hanedaDonki', 'hanedaDrug'],
          items: [
            {
              title: '合利他命 EX PLUS',
              productName: 'アリナミンEXプラス',
              note: '維他命 B 群',
            },
            {
              title: 'EVE 止痛藥',
              productName: 'イブクイック頭痛薬',
              note: '盒子長得很像，有好幾種，不確定就問藥師',
            },
            {
              title: '小花眼藥水',
              productName: 'ロートリセb 目薬',
              note: '粉紅色盒子。戴隱形眼鏡的人要買另一款，先問藥師',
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
              title: '酒，例如獺祭三割九分',
              productName: '獺祭 純米大吟醸 磨き三割九分 720ml',
              note: '安檢前的店賣 3,784 日圓，出境後可以比價。滿 18 歲，每人 1.5 公升以內免稅',
            },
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
      hint: '液體、點心、藥妝，買完放進行李箱',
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
      hint: 'UNIQLO、酒、化妝品，買完自己提上飛機',
      area: 'main',
      openOnDesktop: true,
      shortcut: '出境後買',
      blocks: [
        {
          type: 'text',
          tone: 'plain',
          heading: '這時不能再放託運',
          text: '全部要手提上飛機，不要買太多。酒和化妝水可以在這裡買，已經過了安檢，直飛台北可以帶。不用再辦退稅。',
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
              note: '3 樓，24 小時。大型綜合免稅店，有化妝品、酒、食品',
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
    { label: '羽田機場人氣商品', url: 'https://tokyo-haneda.com/goods/search.html' },
    { label: '唐吉訶德推薦 40 樣', url: 'https://www.funliday.com/posts/donki-best40/' },
    { label: '第 3 航廈伴手禮', url: 'https://thegate12.com/jp/article/771' },
    { label: '藥品限量', url: 'https://www.fda.gov.tw/TC/siteListContent.aspx?id=51607' },
    { label: '羽田機場商店', url: 'https://tokyo-haneda.com/shop_and_dine/search_s.html' },
    { label: '羽田機場免稅店', url: 'https://tokyo-haneda.com/shop_and_dine/search_df.html' },
    { label: '氣象廳', url: 'https://www.data.jma.go.jp/stats/etrn/index.php' },
  ],
}
