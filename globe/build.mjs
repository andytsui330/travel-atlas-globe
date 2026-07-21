// 總彙整腳本：材質 → 旅行資料 → 國旗 → 組裝成單一自足檔案 globe.html。
// 用法：node globe/build.mjs

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

console.log("1/4 更新地球材質…");
execFileSync(process.execPath, [join(here, "build-textures.mjs")], { stdio: "inherit" });

console.log("2/4 彙整旅行資料…");
execFileSync(process.execPath, [join(here, "build-trips.mjs")], { stdio: "inherit" });

console.log("3/4 彙整國旗圖示…");
execFileSync(process.execPath, [join(here, "build-flags.mjs")], { stdio: "inherit" });

console.log("4/4 組裝單一自足檔案 globe.html…");
const template = readFileSync(join(here, "globe.template.html"), "utf8");
const libJs = readFileSync(join(here, "lib", "globe.gl.min.js"), "utf8");
const texturesJs = readFileSync(join(here, "textures.js"), "utf8");
const tripsJs = readFileSync(join(here, "trips.js"), "utf8");
const flagsJs = readFileSync(join(here, "flags.js"), "utf8");
const configPath = existsSync(join(here, "globe.config.local.js"))
  ? join(here, "globe.config.local.js")
  : join(here, "globe.config.example.js");
const configJs = readFileSync(configPath, "utf8");

// 用替換函式，避免第三方程式內的 $ 字元被 String.replace 當成特殊語法解讀。
const body = template
  .replace("<!--INJECT:GLOBE_LIB-->", () => `<script>\n${libJs}\n</script>`)
  .replace("<!--INJECT:TEXTURES-->", () => `<script>\n${texturesJs}\n</script>`)
  .replace("<!--INJECT:CONFIG-->", () => `<script>\n${configJs}\n</script>`)
  .replace("<!--INJECT:TRIPS-->", () => `<script>\n${tripsJs}\n</script>`)
  .replace("<!--INJECT:FLAGS-->", () => `<script>\n${flagsJs}\n</script>`);

const warning = `<!--\n  ⚠️ 這是自動產生的檔案，請勿手動編輯，改了下次建置會被覆蓋。\n  要改介面／邏輯請改 globe.template.html，改完跑：node globe/build.mjs\n-->\n`;
const assembled = warning + body;

writeFileSync(join(here, "globe.html"), assembled, "utf8");
console.log(`完成：globe.html 已是單一自足檔案（約 ${(assembled.length / 1024 / 1024).toFixed(1)} MB）。`);
