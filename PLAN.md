# Travel Atlas Globe — 專案主檔

## 目標

把私用的 Obsidian 旅行地球儀抽成可公開分享的工具：使用者加入自己的旅行筆記後，可產生離線可開啟的單一 3D 足跡地球儀。

## 已完成（2026-07-21）

- 建立獨立專案骨架與一筆完全虛構的範例旅行。
- 移除真實旅行、照片與私用 vault 名稱；恢復原版地球／星空材質並確認上游來源與 MIT 授權。
- 加入可設定且不提交的 vault 設定、HTML 建置腳本、README、AI 安裝 SOP、MIT 授權與第三方聲明。
- 完成 Node 語法、建置、資料輸出與公開原始碼隱私掃描。
- 介面、自轉與卡片邏輯已逐段對照私人版本；公開版只保留虛構東京範例。
- 右側清單箭頭與卡片按鈕已改為雙模式：未設定 vault 時開專案內 Markdown，設定後開使用者自己的 Obsidian；兩條連結路徑測試通過。
- 補齊 `AGENTS.md`／`CLAUDE.md` 安裝入口、產品化 README、分頁文件與發布驗收清單；coding agent 進 repo 後有明確安裝契約。
- 封面改為 data URI 內嵌，排除 HTML Reader 封鎖本機相對圖片；Obsidian 設定新增 vault 子資料夾相對路徑，避免跳錯遊記。
- 新增 `npm run verify` 唯讀檢查；已用不含產出檔／本機設定的乾淨副本完成純瀏覽器與巢狀 Obsidian 設定兩條 build／verify 測試。
- Andy 已在 OpenSource 專案資料夾內，以 Obsidian HTML Reader 成功開啟公開版並確認完整畫面。
- 公開版與私人版皆已移除右側欄寬調整把手，並隱藏清單／卡片捲軸外觀；內容仍保留滑鼠滾輪捲動能力。
- 已在 Windows 版 Obsidian 1.12.7 分別實測私人版與公開測試 vault：地球自轉、拖曳、閒置約 15 秒恢復自轉、地標開卡片、清單箭頭與卡片箭頭皆通過。
- 公開版已建立僅限本機且被 `.gitignore` 排除的 vault 設定；兩個箭頭都會開到公開專案自己的 `trips/...`，不會連到私人 vault。
- Windows Edge 與 Obsidian 1.12.7＋HTML Reader 1.0.15 的 v0.1 人工驗收完成；外層頁面捲軸已修正，並加入自動防回歸檢查。
- README、安裝規格與 Obsidian 指南已補上 Bookmarks 捷徑及 Advanced Tables、Homepage、Dataview／Bases、Iconize、Notebook Navigator 等選用增強，並要求安裝 AI 不得擅自啟用。
- v0.1 公開來源已完成發布前精確檔案審查；本機 vault 設定與所有建置產物均未納入提交。
- 已由公開版虛構東京資料輸出兩張不含個資的成品截圖；主畫面加入 README，卡片畫面保留作為社群素材。
- 正式示範影片已歸檔至 `docs/media/travel-atlas-globe-demo-12s.mp4`，並連同截圖推送到公開 repo。
- Threads 社群貼文已發布。
- 已由全新 coding-agent 對話僅提供 GitHub URL，成功安裝瀏覽器版至空白資料夾 `D:\Test`；Node.js v24.12.0、`npm run build`、`npm run verify` 全部 PASS，且人工確認地球儀功能正常。

## v0.1 結案狀態

v0.1 已結案，可作為公開作品集素材。瀏覽器版已完成全新 Agent 安裝驗證；Obsidian 模式已人工驗收，但尚未做「全新 Agent 安裝到全新 Obsidian Vault」的獨立演練，列為非阻擋的後續回歸測試。

## 後續版本候選

- Markdown 筆記內的 `![[globe.html]]` 類似內嵌體驗：需另做 Obsidian 內嵌外掛方案與安全測試，不列入 v0.1 發布阻擋項目。

## 不可跨越的界線

- 不放真實旅行、私人照片、同行者、花費、相簿連結或 vault 名稱。
- 不因建立本機骨架而自動初始化 Git 或發佈到 GitHub。
