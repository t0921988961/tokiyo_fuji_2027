# 東京富士山 8 日遊

給同行的人看的行程網頁。Vue 3、TypeScript、Vite。

AI Agent 先讀 `AGENTS.md`，裡面有規則、已決定的事和還沒確認的事。

用 Grok 時，第一次要在這個資料夾打開 `grok`，並選擇信任這個資料夾。沒有信任時，Grok 不會讀 `AGENTS.md` 和 skill。用 `grok inspect` 檢查，要看到 `Project trusted: yes` 和 `trip-planning`。

## 在自己電腦上看

```bash
npm install
npm run dev
```

打開 http://localhost:5280 。Node 版本由 `package.json` 的 `volta` 控制，進資料夾會自動切換。

## 要改內容時

| 要改什麼                             | 改哪個檔案                           |
| ------------------------------------ | ------------------------------------ |
| 某一天的時間、說明、備案             | `src/data/days/day1.ts` 到 `day8.ts` |
| 待辦（完成就把 `done` 改成 `true`）  | `src/data/todos.ts`                  |
| 包車費用                             | `src/data/charter.ts`                |
| 包車收據圖片（先遮住姓名和手機再放） | `public/images/`                     |
| 塞車預估                             | `src/data/traffic.ts`                |
| 住宿、入住退房時間、早晚餐           | `src/data/hotels.ts`                 |
| 航班、現金、行李、退稅等，以及分類   | `src/data/info.ts`                   |
| 各景點旁的廁所                       | `src/data/toilets.ts`                |
| PDF 清單、資料來源                   | `src/data/documents.ts`              |
| 地圖連結                             | `src/data/places.ts`                 |
| 每天的標題、日期                     | `src/data/days/index.ts`             |
| 顏色、字級、間距                     | `src/styles/tokens.css`              |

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

在 `main` commit 後會自動上傳並更新網站，不用另外 push：

1. `.githooks/post-commit` 把 commit 上傳到 GitHub。
2. `.github/workflows/deploy.yml` 檢查並更新 GitHub Pages，約 1 分鐘。檢查沒過就不會更新，網站維持舊版。

使用者打開或切回網站時，有新版會自動載入；正在看的時候會跳出提示。每頁最下面有更新時間。做法在 `src/composables/useSiteUpdate.ts`。

commit 後會直接公開，所以 commit 前先跑「上線前檢查」。還不想公開的改動，先放在其他分支。

重新 clone 後，要執行一次才會自動上傳：

```bash
git config core.hooksPath .githooks
```

上傳失敗時，commit 還在本機。先看錯誤訊息，修好後執行：

```bash
git push origin main
```

訊息是 `Permission denied (publickey)` 時，代表鑰匙圈裡沒有金鑰密碼。執行下面這行，輸入一次密碼：

```bash
ssh-add --apple-use-keychain ~/.ssh/id_ed25519_github
```
