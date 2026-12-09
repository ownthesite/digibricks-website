import fs from "node:fs";

const stats = JSON.parse(fs.readFileSync("_reports/optimization-stats.json", "utf8"));
const kb = (b) => (b / 1024).toFixed(1) + " KB";
const mb = (b) => (b / (1024 * 1024)).toFixed(2) + " MB";
const pct = (orig, opt) => (((orig - opt) / orig) * 100).toFixed(1) + "%";

const teamSrc = stats.teamOptimizations.reduce((s, x) => s + x.origSize, 0);
const teamOpt = stats.teamOptimizations.reduce((s, x) => s + x.optSize, 0);
const awardSrc = stats.awardOptimizations.reduce((s, x) => s + x.origSize, 0);
const awardOpt = stats.awardOptimizations.reduce((s, x) => s + x.optSize, 0);
const movSrc = stats.movieOptimizations.reduce((s, x) => s + x.origSize, 0);
const movOpt = stats.movieOptimizations.reduce((s, x) => s + x.optSize, 0);

const md = `# Image Optimization & Storage Savings Report

All images were converted deterministically via Sharp (\`scripts/reconcile-and-optimize.mjs\`) with automatic EXIF orientation normalization (\`.rotate()\`), metadata stripping, aspect-ratio preservation, zero upscaling (\`withoutEnlargement: true\`), and WebP output. Read-only originals inside \`Digibricks Assets/\` remain completely untouched.

## Summary Totals

| Asset Group | Count | Output Spec | Original Size | Optimized WebP Size | Savings |
| :--- | :---: | :--- | ---: | ---: | :---: |
| Founders Portraits (\`public/images/team/\`) | ${stats.teamOptimizations.length} | Max 1200×1500 · WebP Q85 | ${mb(teamSrc)} | ${mb(teamOpt)} | ${pct(teamSrc, teamOpt)} |
| Award Ceremony Photos (\`public/images/awards/\`) | ${stats.awardOptimizations.length} | Max 1920×1920 · WebP Q84 | ${mb(awardSrc)} | ${mb(awardOpt)} | ${pct(awardSrc, awardOpt)} |
| Movie Posters (\`public/images/movies/<year>/\`) | ${stats.movieOptimizations.length} | Max 1000×1500 · WebP Q85 | ${mb(movSrc)} | ${mb(movOpt)} | ${pct(movSrc, movOpt)} |
| **Total Optimized Assets** | **${stats.teamOptimizations.length + stats.awardOptimizations.length + stats.movieOptimizations.length}** | **WebP + Metadata Stripped** | **${mb(stats.summary.totalSrcBytes)}** | **${mb(stats.summary.totalOptBytes)}** | **${pct(stats.summary.totalSrcBytes, stats.summary.totalOptBytes)}** |

## Founders Portraits (${stats.teamOptimizations.length})

| Target | Dimensions | Original | Optimized |
| :--- | :---: | ---: | ---: |
${stats.teamOptimizations.map((t) => `| \`${t.dest}\` | ${t.width}×${t.height} | ${kb(t.origSize)} | ${kb(t.optSize)} |`).join("\n")}

## Selected Award Ceremony Photographs (${stats.awardOptimizations.length})

| Target | Dimensions | Original | Optimized |
| :--- | :---: | ---: | ---: |
${stats.awardOptimizations.map((a) => `| \`${a.dest}\` | ${a.width}×${a.height} | ${kb(a.origSize)} | ${kb(a.optSize)} |`).join("\n")}

## Movie Posters Summary (${stats.movieOptimizations.length} Unique Selected Posters)

Legacy website posters under \`public/posters/\` averaged \`285×445\` pixels. Optimization from the master asset archive upgraded poster resolution across the catalogue up to \`1000×1500\` while saving **${pct(movSrc, movOpt)}** against raw source originals (reducing especially high-res 2026 posters such as *Many Many Happy Returns*, *Bachelor Party D'eux*, *Hail Mary*, and *Cosmic Samson* from ~3–4 MB JPEGs down to ~80–180 KB crisp WebPs).

Top 10 largest source-to-WebP reductions:

| Title (Year) | Output Path | Dimensions | Source | Optimized | Savings |
| :--- | :--- | :---: | ---: | ---: | :---: |
${[...stats.movieOptimizations].sort((a, b) => b.origSize - a.origSize).slice(0, 10).map((m) => `| ${m.title} (${m.year}) | \`${m.dest}\` | ${m.width}×${m.height} | ${kb(m.origSize)} | ${kb(m.optSize)} | ${pct(m.origSize, m.optSize)} |`).join("\n")}
`;

fs.writeFileSync("_reports/image-optimization.md", md);
console.log("Wrote _reports/image-optimization.md");
