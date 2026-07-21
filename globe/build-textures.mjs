// 把 lib/ 底下的地球材質圖轉成 base64、寫進 textures.js，讓 globe.html 直接雙擊（file://）也能顯示地球，不需要伺服器。
// 用法：node globe/build-textures.mjs
// 什麼時候要跑：換了 lib/ 裡的材質圖檔之後（例如想換一顆不同風格的地球）。

import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const lib = join(here, "lib");

const SOURCES = {
  dayMap: "earth-atmos-day.jpg",
  topology: "earth-topology.png",
  nightSky: "night-sky.png",
};

const mime = ext => ({ ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png" }[ext] || "application/octet-stream");

const entries = Object.entries(SOURCES).map(([key, file]) => {
  const path = join(lib, file);
  const data = readFileSync(path).toString("base64");
  return `  ${key}: "data:${mime(extname(file))};base64,${data}",`;
});

const out = `// 地球材質圖的內嵌版（base64），讓 globe.html 直接雙擊(file://)也能顯示地球，不需要伺服器。
// 這是產出檔，內容很大、不用手改；要換材質改 lib/ 裡的圖後重跑 build-textures.mjs。
window.TEXTURES = {
${entries.join("\n")}
};
`;

writeFileSync(join(here, "textures.js"), out, "utf8");
console.log(`完成：${Object.keys(SOURCES).length} 張材質圖已內嵌進 textures.js`);
