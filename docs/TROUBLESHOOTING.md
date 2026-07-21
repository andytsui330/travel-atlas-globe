# 疑難排解

請依順序處理，不要一開始就重裝所有東西。

## 1. 先跑自動檢查

```powershell
npm run build
npm run verify
```

任何 `FAIL` 都先修正；`MANUAL` 代表需要人類完成的 Obsidian 步驟。

## 2. 瀏覽器完全空白

- 確認開的是 `globe/globe.html`，不是 `globe.template.html`。
- 重新跑 build。
- 用較新的 Edge、Chrome、Firefox 或 Safari；需支援 WebGL。
- 若公司政策停用 WebGL，可能只能換裝置或請 IT 開放。

## 3. Obsidian 空白或只有框架

- HTML Reader 必須啟用。
- Operating Mode 必須是 `Unrestricted Mode`；Balance 與 Low Restricted 都不會執行完整腳本。
- 改設定後關閉舊分頁，再重新開 `globe.html`。
- 還是不行時完整關閉並重啟 Obsidian，再先測瀏覽器版。

## 4. 地球有出現但封面不見

- 確認 frontmatter 的 `cover` 指向同一趟旅行資料夾內的檔案。
- 格式使用 JPG、PNG、WebP、GIF 或 SVG。
- 重新 build；verify 應顯示封面已內嵌。

## 5. 箭頭跳不到 Obsidian 筆記

- 確認 vault 名稱與 Obsidian 顯示名稱完全一致。
- 確認 `--folder` 是從 vault 根目錄到專案根目錄的相對路徑。
- 重新 configure、build、verify。
- 瀏覽器第一次呼叫 `obsidian://` 時可能詢問是否開啟外部應用程式，需由使用者允許。

## 6. 新旅行沒有出現

- 路徑必須是 `trips/<資料夾>/遊記.md`。
- 檔名必須是 `遊記.md`。
- frontmatter 必須有數字格式的 `lat`、`lng`。
- 執行 build 時查看 `⚠` 警告。

## 回報問題時請附

- 作業系統、Obsidian 與 HTML Reader 版本。
- 使用瀏覽器或 Obsidian。
- `npm run verify` 完整輸出。
- 畫面截圖與重現步驟。
- 不要附私人遊記全文、照片、vault 絕對路徑或任何登入資訊。
