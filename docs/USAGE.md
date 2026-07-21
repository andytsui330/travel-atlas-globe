# 使用指南

## 日常操作

- 拖曳：旋轉地球。
- 滾輪／觸控板：縮放。
- 點光點：打開旅行卡片。
- 點右側清單：移動到該地點並打開卡片。
- 點 `↗`：未設定 Obsidian時開 Markdown；設定後開 Obsidian 遊記。
- 互動會暫停自轉；閒置約 15 秒後恢復。
- 右側面板左緣可拖曳調整寬度。

## 新增旅行

1. 複製 `_templates/trip.md`。
2. 建立 `trips/YYYY-MM_地點名/遊記.md`。
3. 填寫必要欄位：`title`、`country`、`lat`、`lng`、`date_start`。
4. 如需封面，把圖片放進該趟資料夾，例如 `photos/cover.jpg`，並在 frontmatter 填 `cover: photos/cover.jpg`。
5. 執行：

   ```powershell
   npm run build
   npm run verify
   ```

重新開啟或重新整理 `globe/globe.html` 即可看到更新。

## 資料原則

- 每趟旅行一個資料夾，主筆記固定叫 `遊記.md`。
- 封面建議小於 500 KB；建置時會內嵌進 HTML。
- 大量原始照片留在相簿服務，遊記只放精選封面與相簿連結。
- `status: 規劃中` 可先記錄未出發行程。
- `rating`、花費、航班、相簿與 Notion 都是選填。

## 旅行總覽

`旅行總覽.base` 使用 Obsidian Bases 顯示卡片與表格，需要 Obsidian 1.9+ 並啟用 Bases 核心外掛。它和 3D 地球儀是兩個不同檢視，但共用 `trips/` 的 frontmatter。
