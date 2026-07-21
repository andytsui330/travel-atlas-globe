// Read-only product check. Run after build: node globe/doctor.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const failures = [];
const warnings = [];
const passes = [];

function check(condition, success, failure) {
  if (condition) passes.push(success);
  else failures.push(failure);
}

const nodeMajor = Number(process.versions.node.split(".")[0]);
check(nodeMajor >= 18, `Node.js ${process.versions.node}`, `需要 Node.js 18+，目前是 ${process.versions.node}`);

const required = [
  "README.md", "INSTALL.md", "AGENTS.md", "CLAUDE.md", "LICENSE",
  "_templates/trip.md", "旅行總覽.base", "globe/build.mjs",
  "globe/globe.template.html", "globe/globe.html", "globe/trips.js",
  "globe/textures.js", "globe/flags.js", "globe/lib/globe.gl.min.js",
];
for (const file of required) check(existsSync(join(root, file)), `存在：${file}`, `缺少必要檔案：${file}`);

const htmlPath = join(here, "globe.html");
if (existsSync(htmlPath)) {
  const html = readFileSync(htmlPath, "utf8");
  check(html.length > 1024 * 1024, "globe.html 已組裝完整內容", "globe.html 過小，可能尚未正確建置");
  check(!/<!--INJECT:[A-Z_]+-->/.test(html), "所有建置插槽已注入", "globe.html 仍含未處理的 INJECT 插槽");
  check(!/<script\b[^>]*\bsrc\s*=/i.test(html), "沒有外部 script 依賴", "globe.html 仍引用外部 script，HTML Reader 可能阻擋");
  check(!/<link\b[^>]*\bhref\s*=/i.test(html), "沒有外部 stylesheet 依賴", "globe.html 仍引用外部 stylesheet");
  check(html.includes("window.TEXTURES") && html.includes("data:image/"), "地球材質已內嵌", "找不到內嵌地球材質");
  check(html.includes("window.FLAGS") && html.includes("window.TRIPS"), "國旗與旅行資料已內嵌", "國旗或旅行資料未內嵌");
  check(html.includes("IDLE_RESUME_MS = 15000"), "15 秒閒置恢復自轉邏輯存在", "找不到 15 秒閒置恢復自轉邏輯");
  check(html.includes('class="ti-arrow"') && html.includes('id="c-note"'), "清單與卡片遊記連結存在", "缺少清單或卡片遊記連結");
  check(
    /<html[^>]*style="[^"]*overflow\s*:\s*hidden/i.test(html)
      && /<body[^>]*style="[^"]*overflow\s*:\s*hidden/i.test(html)
      && /#globe canvas\s*\{[^}]*display:\s*block/i.test(html),
    "外層頁面已鎖定，不會被 HTML Reader 加上整頁捲軸",
    "缺少 HTML Reader 外層捲軸防護",
  );
}

const tripsPath = join(here, "trips.js");
if (existsSync(tripsPath)) {
  try {
    const source = readFileSync(tripsPath, "utf8");
    const trips = JSON.parse(source.slice(source.indexOf("["), source.lastIndexOf("]") + 1));
    check(trips.length > 0, `旅行資料：${trips.length} 趟`, "沒有可顯示的旅行資料");
    for (const trip of trips) {
      check(existsSync(join(root, ...String(trip.notePath).split("/"))), `遊記存在：${trip.notePath}`, `找不到遊記：${trip.notePath}`);
      check(!trip.cover || String(trip.cover).startsWith("data:image/"), `封面已內嵌：${trip.title}`, `封面仍是外部路徑：${trip.title}`);
    }
  } catch (error) {
    failures.push(`無法解析 globe/trips.js：${error.message}`);
  }
}

const configPath = join(here, "globe.config.local.js");
if (!existsSync(configPath)) {
  warnings.push("尚未建立 Obsidian 本機設定；箭頭將以瀏覽器開啟 Markdown（純瀏覽器模式可接受）");
} else {
  const config = readFileSync(configPath, "utf8");
  check(/vaultName\s*:\s*["'][^"']+["']/.test(config), "已設定 Obsidian vault 名稱", "本機設定缺少 vaultName");
  check(/vaultFolder\s*:/.test(config), "已設定 vault 內相對資料夾", "本機設定缺少 vaultFolder，子資料夾安裝時會跳錯筆記");
}

console.log("\nTravel Atlas Globe verification\n");
for (const item of passes) console.log(`PASS  ${item}`);
for (const item of warnings) console.warn(`MANUAL ${item}`);
for (const item of failures) console.error(`FAIL  ${item}`);
console.log("\nObsidian 手動驗收仍必要：HTML Reader → Operating Mode → Unrestricted Mode，關閉舊分頁後重開 globe.html。\n");

if (failures.length) process.exit(1);
