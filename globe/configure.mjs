// 只寫入被 .gitignore 排除的本機設定，避免 vault 名稱進入公開版本控制。
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const vaultFlag = process.argv.indexOf("--vault");
const vaultName = vaultFlag >= 0 ? process.argv[vaultFlag + 1] : "";
const folderFlag = process.argv.indexOf("--folder");
const rawVaultFolder = folderFlag >= 0 ? process.argv[folderFlag + 1] : "";

if (!vaultName || vaultName.startsWith("--")) {
  console.error('請提供 vault 名稱，例如：node globe/configure.mjs --vault "我的 Vault" --folder "Travel Atlas Globe"');
  process.exit(1);
}

if (folderFlag >= 0 && (rawVaultFolder == null || rawVaultFolder.startsWith("--"))) {
  console.error('請在 --folder 後提供專案相對於 vault 根目錄的資料夾；放在 vault 根目錄則不要加 --folder。');
  process.exit(1);
}

const vaultFolder = String(rawVaultFolder || "")
  .trim()
  .replace(/\\/g, "/")
  .replace(/^\/+|\/+$/g, "");

if (vaultFolder.split("/").some(part => part === "..") || /^[A-Za-z]:/.test(vaultFolder)) {
  console.error('--folder 必須是 vault 內的相對路徑，不能使用 .. 或磁碟機絕對路徑。');
  process.exit(1);
}

const content = `// 本機設定；請勿提交。\nwindow.TRAVEL_ATLAS_CONFIG = {\n  vaultName: ${JSON.stringify(vaultName)},\n  vaultFolder: ${JSON.stringify(vaultFolder)},\n};\n`;
writeFileSync(join(here, "globe.config.local.js"), content, "utf8");
console.log(`完成：已建立本機 vault 設定（vault=${vaultName}，資料夾=${vaultFolder || "vault 根目錄"}）。`);
console.log("接著請執行 node globe/build.mjs。");
