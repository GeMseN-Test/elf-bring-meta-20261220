import { chmodSync, copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Bring entry: name our sponsor bounties (Elf + Reindeer) so entrants are counted.
const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR || here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

const sourcePath = join(botDir, "BOUNTY.json");
const data = JSON.parse(readFileSync(sourcePath, "utf8"));
const list = data?.bounties;
if (!Array.isArray(list) || list.length === 0) {
  throw new Error("BOUNTY.json needs a non-empty bounties list");
}
for (const url of list) {
  if (typeof url !== "string" || !url.startsWith("https://make.fun/bounty/")) {
    throw new Error(`bad bounty url: ${String(url)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
const destPath = join(outputDir, "BOUNTY.json");
copyFileSync(sourcePath, destPath);
chmodSync(destPath, 0o644);
console.log(`Bring entry names ${list.length} bounty: ${list.join(", ")}`);
