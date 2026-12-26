# 東京富士山 8 日遊

給同行的人看的行程網頁。Vue 3、TypeScript、Vite。

## 在自己電腦上看

```bash
npm install
npm run dev
```

打開 http://localhost:5280 。Node 版本由 `package.json` 的 `volta` 控制，進資料夾會自動切換。

## 要改內容時

| 要改什麼                 | 改哪個檔案               |
| ------------------------ | ------------------------ |
| 某一天的時間、說明、備案 | `src/data/days/day3.ts`  |
| 地圖連結                 | `src/data/places.ts`     |
| 每天的標題、日期         | `src/data/days/index.ts` |
| 顏色、字級、間距         | `src/styles/tokens.css`  |

## 上線前檢查

```bash
npm run lint
npm run build
```

行程引用了不存在的地點時，`npm run build` 會失敗。
