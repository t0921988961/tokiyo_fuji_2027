const share = (id: string) => `https://maps.app.goo.gl/${id}`
const cid = (id: string) => `https://maps.google.com/?cid=${id}`

/** 所有地點的 Google 地圖連結。每個地點只寫在這裡，行程用名稱代號引用 */
export const places = {
  honchoStreet: { name: '日川時計店、本町通', mapUrl: share('h84KG5TdULcwikTq6') },
  komuroShrine: { name: '小室淺間神社', mapUrl: share('YNbQabZDGBRZ7EMD8') },
  honchoChacha: { name: '本町茶茶', mapUrl: share('gK5uscUZqUrajSGd8') },
  funari: { name: '餺飥藏 步成 河口湖店', mapUrl: share('jVoKp8NniPhiARUk8') },
  nenba: { name: '西湖 療癒之里 根場', mapUrl: share('iaKJaHcoAKWpdHSn9') },
  fugakuCave: { name: '富岳風穴', mapUrl: share('6Uc3rJrNw1LbfX1F8') },
  lawsonTownHall: { name: 'Lawson 河口湖町公所前', mapUrl: share('r8bEubFqeuTLZba69') },
  heritageCenter: { name: '富士山世界遺產中心', mapUrl: share('WJ5WwyrizTn4fGPQ8') },
  meguFuji: { name: 'Megu Fuji Plus+', mapUrl: share('rtnmkUeFFUYj3hbTA') },
  numazuSushi: { name: '沼津魚がし鮨 富士吉田店', mapUrl: share('4ksPjt5Dt5cNRaW7A') },
  aiya: { name: '藍屋', mapUrl: cid('5481658932821470207') },
  saizeriya: { name: '薩莉亞', mapUrl: cid('4460515672517906178') },
  arakurayama: { name: '新倉山淺間公園', mapUrl: cid('10371357274634952829') },
  thomasLand: { name: 'Thomas Land 湯瑪士樂園', mapUrl: cid('11915021173652775287') },
  ovoStore: { name: '(OvO) Store', mapUrl: cid('17113347775657000256') },
  kinuya: { name: '絹屋商店', mapUrl: cid('5851188544151199361') },
  mizuhodo: { name: '富士みずほ堂', mapUrl: cid('15006147400528592793') },
  radarDome: { name: '富士山雷達巨蛋館', mapUrl: cid('13018966171804960112') },
  kipokipo: { name: 'キポキポ 木製遊樂場', mapUrl: cid('16117823142322845628') },
} as const satisfies Record<string, { name: string; mapUrl: string }>

export type PlaceId = keyof typeof places
