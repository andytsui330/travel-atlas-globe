# 發布前驗收清單

不要因為 `npm run verify` 通過就宣稱所有環境完全沒問題。每個正式版本都要完成自動檢查與人工互動測試。

## 自動檢查

- [ ] 從不含產出檔與本機設定的乾淨副本執行 `npm run build`。
- [x] 純瀏覽器模式執行 `npm run verify`，沒有 `FAIL`。
- [x] 設定測試 vault 與巢狀 `--folder` 後再次 build／verify。
- [x] `globe.html` 沒有外部 script／stylesheet，地球材質、國旗、旅行資料與封面都已內嵌。
- [x] 所有本機 Markdown 文件連結存在。
- [x] 隱私掃描沒有私人旅行、照片、vault 名稱、絕對路徑、密碼、token 或 API key。
- [x] 第三方來源與授權檔仍完整。

## 桌面瀏覽器人工測試

- [x] Edge／Chrome 至少一種 Chromium 瀏覽器（Windows Edge）。
- [ ] Firefox 或 Safari 至少一種非 Chromium 瀏覽器（可由貢獻者協助）。
- [x] 地球、星空、面板、國旗、範例封面完整顯示（Obsidian HTML Reader）。
- [x] 自轉、拖曳、縮放、光點、清單與卡片正常（多地區篩選仍待多筆資料複驗）。
- [x] 互動後停止，閒置約 15 秒恢復自轉。
- [x] 清單箭頭與卡片箭頭都開到同一篇 Markdown。
- [x] 視窗縮放不會造成主要面板或卡片嚴重重疊；右側欄寬調整功能已於 v0.1 移除。

## Obsidian 桌面版人工測試

- [x] 記錄版本：Windows Obsidian 1.12.7、HTML Reader 1.0.15。
- [x] HTML Reader 設為 Unrestricted Mode，關閉舊分頁後重開。
- [x] 完成目前可由單筆範例驗證的互動項目。
- [x] 兩個箭頭都能叫出 Obsidian 並開到正確的 vault 子資料夾遊記。
- [x] 關閉並重開 Obsidian 後仍能使用。
- [x] 向使用者顯示 Unrestricted Mode 的安全提醒與瀏覽器備案。

## 公開內容

- [x] README 有最新且不含個資的成品截圖。
- [ ] README、INSTALL、Obsidian、Usage、Structure、Troubleshooting 互相連結正確。
- [ ] `AGENTS.md` 與 `CLAUDE.md` 指向同一份安裝規格。
- [ ] 用另一個乾淨 coding-agent session，只提供 GitHub URL 與安裝要求，完成一次安裝演練。
- [x] 檢查準備提交的精確檔案清單；建置產物與本機 config 未被加入。
- [x] 取得維護者當次明確同意後才建立／推送公開版本。

## 初版支援範圍

- 正式支援：桌面瀏覽器；Windows／macOS 桌面版 Obsidian 為選用整合。
- 暫不承諾：Obsidian Mobile、手機瀏覽器、用 `![[globe.html]]` 嵌進 Markdown、受公司政策停用 WebGL 的裝置。
