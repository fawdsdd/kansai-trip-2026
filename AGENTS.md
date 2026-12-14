# AGENTS.md — 《橘光關西・九日漫遊日誌》專案開發與修改守則

本文件為本專案之最高架構與編修規則。日後任何調整、文案微調、時間鎖變更或樣式修正，均須嚴格遵守以下守則。

---

## 1. 零編譯純靜態架構（No Build Step）

- 本專案為**純靜態單頁 PWA（Vanilla HTML / CSS / JavaScript）**，專為 **GitHub Pages** 部署而設。
- **嚴禁**引入 `npm`、`package.json`、Vite、Webpack、Parcel、React、Vue、Tailwind CLI 或任何需要編譯／打包的工具鏈。
- 所有檔案可直接透過靜態伺服器或 GitHub Pages 運行，無需任何建置步驟。

## 2. GitHub Pages 相對路徑防雷（Relative Paths Only）

- 所有內部資源引用（CSS、JS、圖片、圖示、`manifest.json`、`sw.js` 註冊與快取清單）**一律使用 `./` 開頭的相對路徑**（例如 `./style.css`、`./quests.js`、`./assets/hero-kansai.jpg`）。
- **嚴禁**使用 `/` 開頭的絕對根路徑，以免部署至 `https://<user>.github.io/<repo>/` 子路徑時破圖或 Service Worker 註冊失敗。

## 3. 嚴格檔案職責分離（Data vs. UI/Logic）

| 檔案 | 職責 | 修改原則 |
| --- | --- | --- |
| `AGENTS.md` | 專案架構與防踩雷守則 | 規則有變才小幅更新 |
| `index.html` | 語意化骨架與 4 分頁容器 | **不可**硬編碼每日卡片文案或餐廳資料 |
| `style.css` | 水彩旅行手帳風設計系統、RWD、微動畫 | 善用 CSS Variables；維持 `prefers-reduced-motion` |
| `app.js` | 分頁切換、JST 時間鎖、Preview Mode、清單狀態、美食卡互動、餐廳篩選 | 保持純原生 JS、零外部依賴 |
| `quests.js` | **純資料檔**：Day 0 清單、Day 1–9 卡片逐字稿、JST 時間鎖、Google Maps 連結、8 張命運美食卡、旅途小幫手內容、`tenki.jp` 天氣連結 | 修改行程或文字時，只修補對應欄位 |
| `restaurants.js` | **純資料檔**：60 間關西獨遊餐廳資料庫 | 新增／下架餐廳時，僅增刪對應物件 |
| `manifest.json` | PWA 安裝設定（`start_url: "./"`、`scope: "./"`） | 維持相對路徑 |
| `sw.js` | Cache-First 離線快取與版本控管 | 每次更新必須遞增 `CACHE_VERSION` |
| `assets/` | 壓縮後的水彩插畫、每日實景照片與 PWA 圖示 | 維持輕量，確保離線快取快速 |

## 4. 局部修改原則（Surgical Edits Only）

- 日後進行文案微調、時間調整、連結更新或單一樣式修正時，**嚴禁重寫整個檔案**。
- 僅針對指定的卡片 ID（如 `d3-c1`）、資料欄位、單一函式或 CSS 選擇器做精準修補（Patch）。

## 5. PWA 快取版本遞增規則（Cache Busting）

- **每次修改任何 HTML / CSS / JS / 資料檔 / 圖片資產時，必須將 `sw.js` 頂部的 `CACHE_VERSION` 加 1**（例如 `kansai-v1` → `kansai-v2`）。
- `sw.js` 的 `activate` 事件須自動清除所有舊版快取，並於頁面支援更新提示，確保 iPhone Safari 推送至 GitHub Pages 後能正常取得最新版本。
- 若新增任何靜態圖片或檔案，務必同步加入 `sw.js` 的 `PRECACHE_ASSETS` 陣列（使用 `./` 相對路徑）。

## 6. 全站絕對紅線（不可違反）

1. **零積分、零壓力、Optional 不阻塞**：
   - 不可出現分數、積分、排行榜、成就系統或強制打卡機制。
   - 任何 Optional 活動（中崎町、NOLL／CLEW 單車、抱石邀約晚餐、京都夜爬 Bonus）即使跳過或未成功，**絕不可**阻礙下一張卡片解鎖。
2. **零輸入框／零站內表單原則**：
   - 全站**不可出現** `<input type="text">`、`<input type="search">`、`<textarea>`、站內日記編輯器、表單送出或匯出文字功能。
   - 所有寫信、日記、感想一律溫柔引導使用 **iPhone 備忘錄（Notes）**。
   - 獨遊餐廳清單僅使用點擊式篩選標籤（Filter Chips），不可加入搜尋框。
3. **無 Open When 分頁**：
   - 底部固定 4 分頁僅為：大本營（`base`）、每日關卡（`quests`）、命運美食卡（`oracle`）、旅途小幫手（`kit`）。
   - 不可建立 Open When 分頁或額外急救信封。
4. **隱私與防劇透紅線**：
   - 全站文案與程式碼內**不可出現朋友真實姓名**、酒店詳細地址／訂單編號、KKday 憑證或 QR Code。
   - 送出的禮物一律稱作「禮物」，**不可使用「無條件」字眼**。
   - **Day 3（12/24）嚴格防劇透**：在 Day 3 Card 01 及之前所有預告中，嚴禁提及「東館 / East」、「8 樓」、「VR」、「Horizon of Khufu」、「溫泉」或「REN」；希爾頓廣場地圖連結僅導向建築本體。
   - **天氣防劇透**：`tenki.jp` 天氣按鈕須綁定該日 Card 01 的 JST 解鎖時間，未解鎖前隱藏城市名稱；Day 1 Card 06 只顯示大阪市天氣。
5. **已取消項目嚴禁恢復**：
   - 保護貓 Cafe（Day 2/3）、VEGAN café “neu”（Day 3）、舊版 Day 2 溫泉、宇治市源氏物語博物館（Day 8，官方年末年始休館）、清水寺 1000 Market 與東本願寺市集（Day 9）。
6. **JST 時間鎖與 Preview Mode**：
   - 所有時間鎖必須採用明確的日本標準時間 ISO 格式（`+09:00`）。
   - 保留隱藏 Preview Mode：網址加上 `?preview=true` 或連續點擊大本營主標題 5 次即可切換。
