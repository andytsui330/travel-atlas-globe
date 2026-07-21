// 彙整 flags/ 底下所有國旗 SVG，產出 globe/flags.js 給地球儀用。
// 用法：node globe/build-flags.mjs
// 素材來源：flags/*.svg 取自 flag-icons（MIT License，https://github.com/lipis/flag-icons），
// 檔名＝ISO 3166-1 alpha-2 小寫代碼。新增國家只要把對應 SVG 放進 flags/ 就會自動收錄，
// COUNTRY_META（在 globe.template.html）裡沒有對應 SVG 的國家會自動退回文字徽章，不會壞版面。

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const flagsDir = join(here, "flags");
const outFile = join(here, "flags.js");

const flags = {};
for (const entry of readdirSync(flagsDir, { withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".svg")) continue;
  const code = entry.name.replace(/\.svg$/, "").toUpperCase();
  flags[code] = readFileSync(join(flagsDir, entry.name), "utf8").trim();
}

const banner = `// 本檔由 build-flags.mjs 自動產生，勿手改。\n`;
writeFileSync(outFile, banner + "window.FLAGS = " + JSON.stringify(flags) + ";\n", "utf8");

console.log(`完成：${Object.keys(flags).length} 面國旗寫入 flags.js`);
