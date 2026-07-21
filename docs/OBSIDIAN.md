# 在 Obsidian 內開啟地球儀

## 先釐清「在 Obsidian 使用」

Travel Atlas Globe 透過 HTML Reader，把 `globe/globe.html` 當成一個 Obsidian 分頁開啟。它不是 Obsidian 原生 Markdown，也不承諾能用 `![[globe.html]]` 嵌進任意筆記內容。

如果不需要留在 Obsidian 介面，直接用 Edge、Chrome、Safari 或 Firefox 雙擊 `globe.html` 是最簡單且風險最低的方式。

### 為什麼不能直接寫 `![[globe.html]]`？

`![[...]]` 是 Obsidian 把支援檔案顯示在 Markdown 筆記裡的語法；HTML Reader 目前提供的是「點擊 HTML 後，以獨立分頁開啟」，不是 Markdown 內嵌播放器。因此，現在的正式支援方式是從檔案樹開啟 `globe/globe.html`。

這不是永遠無法解決，而是另一項功能：需要額外的 Markdown 內嵌外掛，或為本專案開發專用 Obsidian 外掛，並重新測試 JavaScript、WebGL、檔案權限與安全性。為了讓第一版容易安裝且穩定，v0.1 暫不把內嵌模式列為承諾功能。

## 必要設定

1. `Settings` → `Community plugins` → 關閉 Restricted mode。
2. Browse 社群外掛，搜尋並安裝、啟用 `HTML Reader`。
3. `Settings` → `HTML Reader` → `Operating Mode`。
4. 選擇 `Unrestricted Mode`。
5. 關閉已開啟的舊 `globe.html` 分頁。
6. 從 Obsidian 檔案樹重新開啟 `globe/globe.html`。

HTML Reader 的預設 `Balance Mode` 不執行 JavaScript；地球儀依賴 JavaScript 與 WebGL，因此只安裝外掛仍會空白。官方也說明外部本機資源可能無法載入，因此本專案會把程式、地球材質、國旗、旅行資料與卡片封面全部內嵌到單一 HTML。

HTML Reader 官方文件：[nuthrash/obsidian-html-plugin](https://github.com/nuthrash/obsidian-html-plugin)

## 建議的捷徑與選用外掛

只有 **HTML Reader** 是在 Obsidian 內開啟地球儀的必要社群外掛。以下功能參考實際旅行 vault 的使用方式，可依個人習慣選用。

### 最簡單：使用內建 Bookmarks

1. 確認 Obsidian 的 `Settings` → `Core plugins` → `Bookmarks` 已開啟。
2. 在檔案樹對 `globe/globe.html` 按右鍵。
3. 選擇加入書籤；之後從左側 Bookmarks 一鍵開啟。

也可以把已開啟的地球儀分頁釘選，避免整理工作區時被其他筆記取代。這兩種方法都不需要再安裝外掛。

### 可選社群外掛

| 外掛 | 適合用途 | 是否必要 |
| :-- | :-- | :-- |
| HTML Reader | 在 Obsidian 分頁執行 `globe.html` | 必要 |
| Advanced Tables | 輸入、對齊及整理 Markdown 行程／預算表格 | 選用；不影響地球儀 |
| Homepage | 把旅行首頁設為啟動頁，再由首頁連到地球儀 | 選用 |
| Dataview | 自訂更多旅行查詢與統計頁 | 選用；建置程式不依賴它 |
| Iconize | 為旅行資料夾與檔案加圖示 | 選用，純外觀 |
| Notebook Navigator | 用兩欄式介面瀏覽旅行資料夾與筆記 | 選用，純導覽 |

Obsidian 內建的 **Bases** 也能顯示專案附帶的 `旅行總覽.base`，不需要 Dataview。不要一次安裝全部：先從 HTML Reader＋Bookmarks 開始，確定需求後再加其他工具。

AI Agent 協助安裝時，必須把必要與選用外掛分開說明；未取得使用者同意前，不得替使用者安裝、啟用或修改社群外掛設定。

## 安全風險

`Unrestricted Mode` 不會清理 HTML 裡的程式碼。惡意 HTML 理論上可能執行不安全腳本，外掛官方也明確不建議把此模式用於一般未知檔案。

- 只開啟自己建置、來源可信的 `globe.html`。
- 不要下載陌生 HTML 後直接在 Unrestricted Mode 開啟。
- 若 Obsidian 異常，先切回可正常開啟的筆記，移走問題 HTML，再把 HTML Reader 改回較安全模式。

## 箭頭如何跳回遊記？

專案安裝在 vault 子資料夾時，必須同時設定 vault 名稱與資料夾相對路徑：

```powershell
node globe/configure.mjs --vault "我的 Vault" --folder "Travel Atlas Globe"
npm run build
```

地球儀會產生類似下列連結：

```text
obsidian://open?vault=我的%20Vault&file=Travel%20Atlas%20Globe%2Ftrips%2F...
```

它只會開啟目前使用者電腦上的 vault，不會連到作者的私人資料。

## 空白畫面的快速判斷

| 症狀 | 最可能原因 | 處理方式 |
| :-- | :-- | :-- |
| 有框架但地球黑、統計為 0 | 仍是 Balance／Low Restricted Mode，JavaScript 未執行 | 改 Unrestricted，關閉舊分頁後重開 |
| 瀏覽器正常、Obsidian 空白 | HTML Reader 模式或舊分頁快取 | 確認模式、關分頁重開；必要時重啟 Obsidian |
| 地球正常但封面不見 | 使用舊版建置產物，封面未內嵌 | 重新執行 `npm run build` 與 `npm run verify` |
| 箭頭叫出 Obsidian但找不到筆記 | vault 名稱或 `--folder` 錯誤 | 重新執行 configure，再建置 |
| Obsidian 不穩定 | Unrestricted Mode 或問題 HTML | 移走 HTML、切回安全模式；改用瀏覽器 |

HTML Reader 與 Obsidian 是外部軟體，版本更新可能改變行為；每次正式發布前都應重新做一次 Obsidian 實機驗收。
