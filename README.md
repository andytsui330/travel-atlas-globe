# Travel Atlas Globe

把 Markdown 旅行筆記變成一顆可離線使用的 3D 足跡地球儀。支援直接用瀏覽器開啟，也能放進 Obsidian vault，透過 HTML Reader 在 Obsidian 分頁內操作。

![Travel Atlas Globe v0.1](docs/images/travel-atlas-globe-v0.1.png)

> 🎬 **30 秒產品展示影片**：[在 Threads 觀看完整影片](https://www.threads.com/@andytsui_1220/post/DhX081VjGcq)

> 目前為 v0.1 初版。已完成 Windows Edge 與 Obsidian 1.12.7＋HTML Reader 1.0.15 實機驗收；其他作業系統與非 Chromium 瀏覽器仍歡迎協助測試。

## 你會得到什麼？

- 3D 地球、星空、自轉、拖曳與縮放。
- 旅行光點、右側清單、地區篩選與旅行卡片。
- 地區分布、年度足跡、旅行／國家／年份統計。
- 互動後暫停，閒置 15 秒自動恢復旋轉。
- 每趟旅行一篇 Markdown，資料由 frontmatter 產生。
- 單一自足 `globe.html`：程式、地球材質、國旗、旅行資料與卡片封面全部內嵌。
- 未設定 Obsidian 時，箭頭開 Markdown；設定後跳到使用者自己的 Obsidian 筆記。

專案只附一筆完全虛構的東京範例，不含作者的私人旅行、照片或 vault 名稱。

## 最快安裝：把 GitHub 連結交給 AI Agent

可把 repo 網址與下面這句交給具備「本機檔案、終端機與網路權限」的 Claude Code、Codex 或其他 coding agent：

```text
請讀這個 repo 根目錄的 AGENTS.md 和 INSTALL.md，幫我安裝 Travel Atlas Globe。
先問我要純瀏覽器版，還是安裝進 Obsidian vault；不要覆蓋既有檔案。完成後跑 build 與 verify，並告訴我還有哪些 Obsidian 手動步驟。
```

這不是所有聊天型 AI 都能做到：只有能存取使用者電腦檔案與執行命令的 coding agent 才能代為安裝。Obsidian 社群外掛與 `Unrestricted Mode` 涉及安全設定，AI 應說明後交由使用者確認，不應暗中打開。

## 人工快速開始

需要 Node.js 18 或更新版本；不需要安裝 npm 套件。

```powershell
git clone https://github.com/andytsui330/travel-atlas-globe.git
cd travel-atlas-globe
npm run build
npm run verify
```

完成後雙擊 `globe/globe.html`。如果 repo 尚未正式公開，也可下載 ZIP、解壓縮後在資料夾內執行同樣兩個命令。

## 放進 Obsidian

建議把整個專案放在 vault 內的獨立資料夾，例如：

```text
我的 Vault/
└── Travel Atlas Globe/
```

接著設定 vault 顯示名稱與專案相對位置：

```powershell
node globe/configure.mjs --vault "我的 Vault" --folder "Travel Atlas Globe"
npm run build
npm run verify
```

Obsidian 原生不會執行這種互動式 HTML。需安裝並啟用 [HTML Reader](https://obsidian.md/plugins?id=obsidian-html-plugin)，再到其設定把 `Operating Mode` 改成 `Unrestricted Mode`；改完要關閉舊的地球儀分頁並重開檔案。此模式會執行 HTML 內的 JavaScript，只能開啟你信任的檔案。完整步驟與空白畫面排除請看 [Obsidian 指南](docs/OBSIDIAN.md)。

HTML Reader 的作用是「在 Obsidian 分頁內開啟 `globe.html`」，不是保證可用 `![[globe.html]]` 嵌入任意 Markdown 筆記。

### Obsidian 推薦搭配

除了必要的 HTML Reader，也可依需求搭配下列功能；全部都是選用，不影響地球儀建置：

- **Bookmarks（Obsidian 內建）**：把 `globe/globe.html` 加到書籤，之後可從側邊欄一鍵開啟。
- **Advanced Tables**：改善 Markdown 表格的輸入、對齊與編輯；適合整理旅行預算或行程表，但不會改變地球儀畫面。
- **Homepage**：把旅行首頁設為 Obsidian 啟動頁，再從首頁連到地球儀。
- **Dataview 或內建 Bases**：額外整理旅行清單與統計；本專案已附 `旅行總覽.base`，地球儀本身不依賴 Dataview。
- **Iconize／Notebook Navigator**：改善旅行資料夾的圖示與瀏覽方式，純屬外觀與導覽增強。

安裝 AI 不應擅自替使用者裝這些選用外掛；應先說明用途，再由使用者決定。完整建議與捷徑做法請看 [Obsidian 指南](docs/OBSIDIAN.md)。

## 文件導覽

| 想知道什麼 | 文件 |
| :-- | :-- |
| 完整安裝流程（人類與 AI Agent） | [INSTALL.md](INSTALL.md) |
| Obsidian、HTML Reader、空白畫面與安全風險 | [docs/OBSIDIAN.md](docs/OBSIDIAN.md) |
| 新增旅行、重建與介面操作 | [docs/USAGE.md](docs/USAGE.md) |
| 資料夾定義、欄位與運作原理 | [docs/PROJECT-STRUCTURE.md](docs/PROJECT-STRUCTURE.md) |
| 常見問題與排除順序 | [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) |
| 每次正式發布前的完整驗收清單 | [docs/RELEASE-CHECKLIST.md](docs/RELEASE-CHECKLIST.md) |
| 第一次公開到 GitHub 的注意事項 | [GITHUB-PUBLISHING-GUIDE.zh-TW.md](GITHUB-PUBLISHING-GUIDE.zh-TW.md) |

## `globe.template.html` 與 `globe.html`

- `globe/globe.template.html` 是介面與功能的原稿。
- `globe/globe.html` 是 `npm run build` 產生的完成品。
- 不要直接修改 `globe.html`；下次建置會覆蓋它。

## 隱私與公開

本機 vault 設定與所有建置產物都在 `.gitignore`。公開自己的 fork 前，仍須人工檢查 `trips/`、照片、同行者、花費、相簿連結與版本歷史；Git 無法替你判斷哪些旅行內容屬於隱私。

## 授權

專案採 [MIT License](LICENSE)。第三方程式、國旗與地球材質的來源與授權見 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
