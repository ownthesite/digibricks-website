import fs from "node:fs";
const ts = fs.readFileSync("content/projects.ts", "utf8");
const blocks = [...ts.matchAll(/  \{\r?\n    id:\s*"([^"]+)"[\s\S]*?\r?\n  \},/g)];
console.log("Parsed blocks:", blocks.length);
for (const m of blocks) {
  const b = m[0];
  const flags = [];
  if (b.includes("featured: true")) flags.push("featured");
  if (b.includes("video:")) flags.push("video");
  if (b.includes("awardBadge:")) flags.push("award");
  if (flags.length) console.log(m[1], flags.join(","));
}
