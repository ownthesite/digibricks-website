import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

const SCRATCH =
  "C:\\Users\\akash\\.gemini\\antigravity\\brain\\4f062bb8-82f5-42a4-82e2-1e60478d167d\\scratch";

fs.mkdirSync(SCRATCH, { recursive: true });
fs.mkdirSync("_reports", { recursive: true });

function walkFiles(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walkFiles(p));
    else out.push(p);
  }
  return out;
}

function escXml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function buildContactSheets(
  files,
  prefix,
  cols = 4,
  rows = 4,
  cellW = 360,
  cellH = 440
) {
  const thumbW = cellW - 16;
  const thumbH = cellH - 58;
  const perSheet = cols * rows;
  const metaList = [];

  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    const buf = fs.readFileSync(f);
    const sha256 = crypto.createHash("sha256").update(buf).digest("hex");
    let meta = {
      width: 0,
      height: 0,
      format: path.extname(f).slice(1).toLowerCase(),
      orientation: 1,
    };
    try {
      const m = await sharp(buf).metadata();
      meta = {
        width: m.width || 0,
        height: m.height || 0,
        format: m.format || meta.format,
        orientation: m.orientation || 1,
      };
    } catch (err) {
      meta.error = err.message;
    }
    metaList.push({
      index: i + 1,
      relPath: f.replace(/\\/g, "/"),
      sizeBytes: buf.length,
      sha256,
      ...meta,
    });
  }

  for (let s = 0; s < metaList.length; s += perSheet) {
    const chunk = metaList.slice(s, s + perSheet);
    const sheetIdx = Math.floor(s / perSheet) + 1;
    const sheetH = Math.ceil(chunk.length / cols) * cellH;
    const sheetW = cols * cellW;
    const composites = [];

    for (let j = 0; j < chunk.length; j++) {
      const item = chunk[j];
      const col = j % cols;
      const row = Math.floor(j / cols);
      const x = col * cellW;
      const y = row * cellH;

      try {
        const thumb = await sharp(item.relPath)
          .rotate()
          .resize(thumbW, thumbH, { fit: "inside", withoutEnlargement: true })
          .png()
          .toBuffer();
        const tm = await sharp(thumb).metadata();
        const tx = x + Math.floor((cellW - (tm.width || thumbW)) / 2);
        const ty = y + 8 + Math.floor((thumbH - (tm.height || thumbH)) / 2);
        composites.push({ input: thumb, left: tx, top: ty });
      } catch {
        // leave empty on decode error
      }

      const relSub = item.relPath
        .replace(/^Digibricks Assets\/movie data base \(posters year wise\)\//, "")
        .replace(/^Digibricks Assets\/award ceremony photos\//, "");
      const line1 = `#${item.index} ${item.width}x${item.height}`;
      const line2 = relSub.slice(-36);
      const labelSvg = Buffer.from(
        `<svg width="${cellW}" height="50" xmlns="http://www.w3.org/2000/svg">` +
          `<rect width="100%" height="100%" fill="#18181B"/>` +
          `<text x="8" y="19" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#F0445E">${escXml(line1)}</text>` +
          `<text x="8" y="38" font-family="Arial, sans-serif" font-size="11" fill="#E4E4E7">${escXml(line2)}</text>` +
          `</svg>`
      );
      composites.push({ input: labelSvg, left: x, top: y + cellH - 50 });
    }

    const outPath = path.join(
      SCRATCH,
      `${prefix}-sheet-${String(sheetIdx).padStart(2, "0")}.jpg`
    );
    await sharp({
      create: {
        width: sheetW,
        height: sheetH,
        channels: 3,
        background: { r: 16, g: 16, b: 19 },
      },
    })
      .composite(composites)
      .jpeg({ quality: 82 })
      .toFile(outPath);
    console.log("Wrote:", outPath);
  }
  return metaList;
}

const awardFiles = walkFiles("Digibricks Assets/award ceremony photos").sort();
const awardMeta = await buildContactSheets(awardFiles, "awards", 4, 3, 400, 340);

const movieFiles = walkFiles(
  "Digibricks Assets/movie data base (posters year wise)"
).sort();
const movieMeta = await buildContactSheets(movieFiles, "movies", 5, 4, 300, 410);

fs.writeFileSync(
  "_reports/raw-asset-metadata.json",
  JSON.stringify({ awardMeta, movieMeta }, null, 2)
);
console.log("Done! Awards:", awardMeta.length, "Movies:", movieMeta.length);
