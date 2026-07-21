// 彙整 trips/ 底下所有「遊記.md」的 frontmatter，產出 globe/trips.js 給地球儀用。
// 用法：node globe/build-trips.mjs
// 容錯原則：單趟資料有缺漏 → 印警告、能顯示多少算多少；只有缺座標或日期才會整趟跳過。

import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname, extname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const tripsDir = join(here, "..", "trips");
const outFile = join(here, "trips.js");

const COVER_MIME = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

// 極簡 YAML frontmatter 解析：只支援「key: 值」「key: [a, b]」與引號字串，夠用就好
function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const data = {};
  for (const rawLine of m[1].split(/\r?\n/)) {
    const line = rawLine.replace(/#(?![^"]*").*$/, "").trimEnd(); // 去掉行尾註解
    const kv = line.match(/^([A-Za-z_][A-Za-z0-9_]*):\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1];
    let val = kv[2].trim();
    if (val === "") { data[key] = null; continue; }
    if (val.startsWith("[")) {
      data[key] = val.replace(/^\[|\]$/g, "").split(",").map(s => s.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
      continue;
    }
    val = val.replace(/^["']|["']$/g, "");
    data[key] = val !== "" && !isNaN(Number(val)) ? Number(val) : val;
  }
  return data;
}

const trips = [];
const warnings = [];

function embedCover(tripDir, coverValue, tripName) {
  const coverPath = resolve(tripDir, String(coverValue));
  const relativePath = relative(tripDir, coverPath);
  if (!relativePath || relativePath.startsWith("..") || relativePath.includes(":")) {
    warnings.push(`${tripName}：cover 必須位於該趟旅行資料夾內，已忽略`);
    return "";
  }
  if (!existsSync(coverPath)) {
    warnings.push(`${tripName}：找不到封面 ${coverValue}，卡片將不顯示封面`);
    return "";
  }
  const mime = COVER_MIME[extname(coverPath).toLowerCase()];
  if (!mime) {
    warnings.push(`${tripName}：封面格式不支援（請用 JPG、PNG、WebP、GIF 或 SVG），已忽略`);
    return "";
  }
  const file = readFileSync(coverPath);
  if (file.length > 500 * 1024) {
    warnings.push(`${tripName}：封面超過 500 KB，會讓 globe.html 明顯變大，建議先壓縮`);
  }
  return `data:${mime};base64,${file.toString("base64")}`;
}

if (!existsSync(tripsDir)) {
  console.error(`找不到 trips 資料夾：${tripsDir}`);
  process.exit(1);
}

for (const dir of readdirSync(tripsDir, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  const tripDir = join(tripsDir, dir.name);
  const notePath = join(tripDir, "遊記.md");
  if (!existsSync(notePath)) { warnings.push(`${dir.name}：沒有 遊記.md，跳過`); continue; }

  let fm;
  try {
    fm = parseFrontmatter(readFileSync(notePath, "utf8"));
  } catch (e) {
    warnings.push(`${dir.name}：讀檔失敗（${e.message}），跳過`);
    continue;
  }
  if (!fm) { warnings.push(`${dir.name}：遊記.md 沒有 frontmatter，跳過`); continue; }

  if (typeof fm.lat !== "number" || typeof fm.lng !== "number") {
    warnings.push(`${dir.name}：缺 lat/lng 座標，無法上地球儀，跳過`);
    continue;
  }
  if (!fm.date_start) warnings.push(`${dir.name}：缺 date_start（卡片日期會空白）`);

  trips.push({
    folder: dir.name,
    notePath: `trips/${dir.name}/遊記.md`,
    title: fm.title || dir.name,
    country: fm.country || "",
    city: fm.city || "",
    lat: fm.lat,
    lng: fm.lng,
    dateStart: fm.date_start || "",
    dateEnd: fm.date_end || "",
    days: fm.days ?? null,
    status: fm.status || "已完成",
    companions: Array.isArray(fm.companions) ? fm.companions : [],
    // HTML Reader 會擋本機相對圖片；封面轉成 data URI 後，globe.html 才是真正的單一自足檔案。
    cover: fm.cover ? embedCover(tripDir, fm.cover, dir.name) : "",
    highlight: fm.highlight || "",
    currency: fm.currency || "TWD",
    costTotal: fm.cost_total ?? null,
    flights: Array.isArray(fm.flights) ? fm.flights : [],
    album: fm.album || "",
    notion: fm.notion || "",
    rating: fm.rating ?? null,
  });
}

trips.sort((a, b) => String(b.dateStart).localeCompare(String(a.dateStart)));

const banner = `// 本檔由 build-trips.mjs 自動產生（${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC），勿手改。\n`;
writeFileSync(outFile, banner + "window.TRIPS = " + JSON.stringify(trips, null, 2) + ";\n", "utf8");

console.log(`完成：${trips.length} 趟旅行寫入 trips.js`);

// 花費 Dashboard 是未來功能；累積到 2–3 趟有花費資料時，建置訊息會提示可以開始評估。
const withCost = trips.filter(t => t.costTotal != null).length;
if (withCost >= 2) {
  console.log(`💡 已有 ${withCost} 趟旅行填了花費，可以考慮加入「花費 Dashboard」功能。`);
}
for (const w of warnings) console.warn(`⚠ ${w}`);
