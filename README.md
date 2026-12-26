# 東京富士山 8 日遊

給同行的人看的行程網頁。Vue 3、TypeScript、Vite。

## 在自己電腦上看

```bash
npm install
npm run dev
```

打開 http://localhost:5280 。Node 版本由 `package.json` 的 `volta` 控制，進資料夾會自動切換。

## 要改內容時

| 要改什麼                                 | 改哪個檔案                           |
| ---------------------------------------- | ------------------------------------ |
| 某一天的時間、說明、備案                 | `src/data/days/day1.ts` 到 `day8.ts` |
| 待辦（完成就把 `done` 改成 `true`）      | `src/data/todos.ts`                  |
| 包車費用                                 | `src/data/charter.ts`                |
| 塞車預估                                 | `src/data/traffic.ts`                |
| 航班、住宿、現金、行李、退稅等，以及分類 | `src/data/info.ts`                   |
| PDF 清單、資料來源                       | `src/data/documents.ts`              |
| 地圖連結                                 | `src/data/places.ts`                 |
| 每天的標題、日期                         | `src/data/days/index.ts`             |
| 顏色、字級、間距                         | `src/styles/tokens.css`              |

## 原始 PDF

`public/pdf/` 是網頁內容的依據，也是網頁上給人下載的檔案。檔名開頭是建立日期。

| 檔案                           | 內容         | 建立時間（台灣） |
| ------------------------------ | ------------ | ---------------- |
| `2026-12-26_itinerary.pdf`     | 行程規劃書   | 2026/12/26 11:11 |
| `2026-12-26_guide.pdf`         | 完整攻略     | 2026/12/26 11:11 |
| `2026-10-28_charter-quote.pdf` | 包車報價整理 | 2026/10/28 22:27 |

- 改網頁內容前，先和 PDF 比對。
- PDF 不修改。有新版就加一個新日期的檔案，並更新 `src/data/documents.ts`。
- 網頁和 PDF 不一樣時，以網頁為準。

## 上線前檢查

```bash
npm run lint
npm run build
```

行程引用了不存在的地點時，`npm run build` 會失敗。

## 部署

推送到 `main` 後，`.github/workflows/deploy.yml` 會自動檢查並更新 GitHub Pages。
