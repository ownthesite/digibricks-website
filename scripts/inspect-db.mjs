import fs from "node:fs";
import path from "node:path";

const raw = JSON.parse(fs.readFileSync("_reports/raw-asset-metadata.json", "utf8"));
const ts = fs.readFileSync("content/projects.ts", "utf8");
const ids = [...ts.matchAll(/id:\s*"([^"]+)"/g)].map((m) => m[1]);
const titles = [...ts.matchAll(/title:\s*"([^"]+)"/g)].map((m) => m[1]);
const years = [...ts.matchAll(/releaseYear:\s*(\d+)/g)].map((m) => m[1]);

console.log("=== EXISTING PROJECTS (" + ids.length + ") ===");
titles.forEach((t, i) => console.log(`${i + 1}. ${t} | ${ids[i]} | ${years[i] || ""}`));

function walk(d) {
  if (!fs.existsSync(d)) return [];
  let o = [];
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) o = o.concat(walk(p));
    else o.push(p.replace(/\\/g, "/"));
  }
  return o;
}
console.log("\n=== PUBLIC FILES ===");
console.log(walk("public").join("\n"));

// Check exact SHA-256 duplicates across all 324 movie files and 37 award files
function dupReport(list, label) {
  const byHash = new Map();
  for (const item of list) {
    if (!byHash.has(item.sha256)) byHash.set(item.sha256, []);
    byHash.get(item.sha256).push(item);
  }
  console.log(`\n=== EXACT DUPLICATES (${label}) ===`);
  for (const [h, arr] of byHash.entries()) {
    if (arr.length > 1) {
      console.log(h.slice(0, 12), arr.map((a) => `#${a.index}:${a.relPath}`).join(" == "));
    }
  }
}
dupReport(raw.awardMeta, "Awards");
dupReport(raw.movieMeta, "Movies");

// Write full indexed movie table to _reports/movie-index-dump.txt for script building
const lines = raw.movieMeta.map(
  (m) => `${m.index}\t${m.width}x${m.height}\t${m.sizeBytes}\t${m.sha256.slice(0, 12)}\t${m.relPath}`
);
fs.writeFileSync("_reports/movie-index-dump.txt", lines.join("\n"));
console.log("\nWrote _reports/movie-index-dump.txt (" + lines.length + " rows)");
