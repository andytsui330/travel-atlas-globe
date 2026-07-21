# Travel Atlas Globe 安裝規格

本文件同時給人類與 AI coding agent 使用。開始前先讀完整份文件。

## 先確認三件事

1. **使用模式**：純瀏覽器，或安裝進 Obsidian vault。
2. **安裝位置**：不得猜測路徑；先由使用者指定或確認。
3. **既有資料**：若目標存在 `trips/`、`globe/`、`_templates/` 或同名檔案，先列出衝突，讓使用者選擇合併、換位置或停止，不能直接覆蓋。

## 環境需求

- Node.js 18 或更新版本。
- 不需要 `npm install`；專案沒有 npm 套件相依。
- 純瀏覽器模式不需要 Obsidian。
- Obsidian 模式需要桌面版 Obsidian 與 HTML Reader 社群外掛。
- Obsidian 的 Bookmarks、Advanced Tables、Homepage、Dataview、Iconize 與 Notebook Navigator 都是選用增強，不得當成必要相依，也不得未詢問就自動安裝。

## A. 純瀏覽器安裝

1. Clone repo 或解壓縮 ZIP 到使用者確認的獨立資料夾。
2. 在專案根目錄執行：

   ```powershell
   npm run build
   npm run verify
   ```

3. 雙擊 `globe/globe.html`。
4. 驗證地球與星空出現、會自轉、右側有虛構東京範例、卡片可開。
5. 點清單與卡片箭頭；未設定 Obsidian 時，應在新分頁開啟專案內對應的 Markdown。

## B. Obsidian 安裝

### 1. 決定 vault 內位置

建議安裝到獨立子資料夾：

```text
<vault 根目錄>/Travel Atlas Globe/
```

不要直接把 `_templates/`、`trips/`、`globe/` 混進已有同名資料夾。若使用者要自訂名稱或放進更深層，例如 `Projects/Travel Atlas Globe/`，後面的 `--folder` 必須填完整相對路徑。

### 2. 設定 Obsidian 跳轉

`--vault` 是 Obsidian 左下角顯示的 vault 名稱；`--folder` 是從 vault 根目錄到本專案根目錄的相對路徑。

```powershell
node globe/configure.mjs --vault "我的 Vault" --folder "Travel Atlas Globe"
npm run build
npm run verify
```

若專案本身就在 vault 根目錄，省略 `--folder`：

```powershell
node globe/configure.mjs --vault "我的 Vault"
```

本機設定會寫進 `globe/globe.config.local.js`，已被 `.gitignore` 排除。

### 3. 安裝與設定 HTML Reader（需要使用者確認）

1. Obsidian → `Settings` → `Community plugins`。
2. 關閉 Obsidian 的 Restricted mode（若尚未關閉）。
3. `Browse` → 搜尋 `HTML Reader` → `Install` → `Enable`。
4. 回到 `Settings` → 左側 `HTML Reader`。
5. 把 `Operating Mode` 從預設 `Balance Mode` 改成 `Unrestricted Mode`。
6. 關閉先前已開啟的 `globe.html` 分頁，再從檔案樹重新開啟 `globe/globe.html`。

`Balance Mode` 會移除／封鎖 JavaScript，因此常見症狀是只有框架、黑畫面、統計為 0 或整頁近乎空白。單純安裝外掛不足以運作。

`Unrestricted Mode` 會執行 HTML 裡的 JavaScript。只能對這個已檢查的本機產出檔使用，不要用它開啟來路不明的 HTML；AI Agent 不得未經說明就替使用者打開此設定。

### 4. Obsidian 完成條件

以下全部成立才算完成：

- 地球、星空、左右面板與右側清單完整顯示。
- 地球會自轉、可拖曳與縮放。
- 拖曳後閒置約 15 秒會恢復自轉。
- 點標記與清單會飛到地點並打開卡片。
- 範例封面可顯示。
- 清單 `↗` 與卡片按鈕都能打開同一篇 Obsidian 遊記。
- `npm run verify` 沒有 `FAIL`。

AI 無法操作使用者 Obsidian UI 時，必須把第 3、4 節列為待使用者完成，不得宣稱已完全安裝成功。

### 5. 詢問是否需要使用體驗增強

必要功能驗收成功後，AI 才能詢問使用者是否需要：

- 用 Obsidian 內建 Bookmarks 幫 `globe/globe.html` 建立一鍵入口。
- 安裝 Advanced Tables 改善旅行筆記內的 Markdown 表格。
- 用 Homepage 建立旅行啟動頁。
- 用 Dataview／內建 Bases、Iconize 或 Notebook Navigator 改善清單、圖示與資料夾導覽。

這些都不會修復地球儀，也不是執行 `npm run build` 的必要條件。應先解釋差異並取得同意；若 AI 無法安全操作 Obsidian UI，就提供步驟讓使用者自行完成。

## 新增自己的旅行

1. 複製 `_templates/trip.md` 到 `trips/YYYY-MM_地點名/遊記.md`。
2. 填入至少 `title`、`country`、`lat`、`lng`、`date_start`。
3. 封面放在同一趟旅行資料夾內，例如 `photos/cover.jpg`，建議小於 500 KB。
4. 再執行 `npm run build` 與 `npm run verify`。

## 更新與移除

- 更新前先備份使用者的 `trips/` 與 `globe/globe.config.local.js`，再檢視新版差異；不要整包覆蓋。
- 移除程式時也不要順手刪除 `trips/`。旅行筆記與照片應視為使用者資料，除非使用者明確要求刪除。

## 完成回報格式

AI Agent 應回報：安裝模式、實際路徑、建立／修改檔案、Node 版本、build 與 verify 結果、Obsidian 手動驗收結果、尚未完成的步驟，以及如何安全移除。
