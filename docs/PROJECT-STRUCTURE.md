# 專案結構與運作原理

## 資料夾定義

```text
travel-atlas-globe/
├── README.md                    # GitHub 首頁與產品入口
├── INSTALL.md                   # 人類／AI Agent 安裝規格
├── AGENTS.md                    # Codex 等 coding agent 的入口
├── CLAUDE.md                    # Claude Code 的入口
├── package.json                 # build／verify 指令
├── _templates/
│   └── trip.md                  # 新旅行筆記模板
├── trips/
│   └── YYYY-MM_地點名/
│       ├── 遊記.md              # 旅行資料來源
│       └── photos/cover.jpg     # 選用封面
├── globe/
│   ├── globe.template.html      # UI 與互動原稿
│   ├── globe.html               # 建置完成品，不手改、不提交
│   ├── build.mjs                # 總建置入口
│   ├── build-trips.mjs          # Markdown → trips.js，並內嵌封面
│   ├── build-textures.mjs       # 地球／星空材質 → textures.js
│   ├── build-flags.mjs          # 國旗 SVG → flags.js
│   ├── configure.mjs            # 寫入本機 Obsidian 設定
│   ├── doctor.mjs               # 唯讀產品檢查
│   ├── globe.config.example.js  # 可公開的空白設定
│   ├── globe.config.local.js    # 本機設定，不提交
│   ├── flags/                   # 國旗來源 SVG
│   └── lib/                     # Globe.gl 與地球材質原料
├── docs/                        # 使用、Obsidian、結構、疑難排解
└── 旅行總覽.base                 # Obsidian Bases 檢視
```

## 建置流程

```text
trips/*.md + cover images ──> build-trips.mjs ──> trips.js
earth textures ─────────────> build-textures.mjs -> textures.js
flags/*.svg ────────────────> build-flags.mjs ──> flags.js
template + library + config + 上述資料 ──> build.mjs ──> globe.html
```

最終 `globe.html` 不需要伺服器或網路；所有執行資源和封面都已內嵌。Markdown 原始筆記不會被塞入 HTML 全文，只會轉換地球儀卡片需要的欄位。

## Frontmatter 欄位

| 欄位 | 必要 | 用途 |
| :-- | :--: | :-- |
| `title` | 建議 | 卡片與清單標題 |
| `country` | 建議 | 國旗、地區分類與國家統計 |
| `city` | 否 | 主要城市／地區 |
| `lat`, `lng` | 是 | 地球光點座標；缺少會跳過整趟 |
| `date_start` | 是 | 日期、年度統計與排序 |
| `date_end`, `days` | 否 | 卡片日期資訊 |
| `status` | 否 | `已完成`／`規劃中` |
| `cover` | 否 | 旅行資料夾內的封面相對路徑 |
| `highlight` | 否 | 卡片亮點文字 |
| `rating` | 否 | 1–5 星推薦指數 |
| `currency`, `cost_total` | 否 | 卡片花費 |
| `flights` | 否 | 航班／交通陣列 |
| `album`, `notion` | 否 | 外部相簿或規劃連結 |

## 來源檔與產出檔

應修改：`trips/`、`_templates/`、`globe/globe.template.html`、各 build 腳本。

不要修改：`globe/globe.html`、`globe/trips.js`、`globe/textures.js`、`globe/flags.js`。它們每次建置都會重產生，而且不進 Git。
