import fs from "node:fs";

const baseUrl = "http://localhost:3000";

async function checkUrl(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} on ${url}`);
  return res.status;
}

const ts = fs.readFileSync("content/projects.ts", "utf8");
const slugs = [...ts.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const posters = [...ts.matchAll(/posterImage:\s*"([^"]+)"/g)].map((m) => m[1]);

const routes = ["/", "/about", "/academy", "/services", "/careers", "/contact", "/work", "/sitemap.xml", "/robots.txt"];
for (const r of routes) await checkUrl(baseUrl + r);

// Check ALL /work/[slug] routes!
for (const slug of slugs) {
  await checkUrl(baseUrl + "/work/" + slug);
}

// Check ALL posters, founder portraits, and award images on disk + HTTP
const teamTs = fs.readFileSync("content/team.ts", "utf8");
const teamImgs = [...teamTs.matchAll(/portrait:\s*"([^"]+)"/g)].map((m) => m[1]);

const awardTs = fs.readFileSync("content/awards.ts", "utf8");
const awardImgs = [
  ...[...awardTs.matchAll(/ceremonyImage:\s*"([^"]+)"/g)].map((m) => m[1]),
  ...[...awardTs.matchAll(/src:\s*"([^"]+)"/g)].map((m) => m[1]),
];

const allImages = [...new Set([...posters, ...teamImgs, ...awardImgs])];
for (const img of allImages) {
  const disk = "public" + img;
  if (!fs.existsSync(disk)) throw new Error("Missing on disk: " + disk);
  await checkUrl(baseUrl + img);
}

const sitemap = await (await fetch(baseUrl + "/sitemap.xml")).text();
const missingInSitemap = slugs.filter((s) => !sitemap.includes(`/work/${s}`));
if (missingInSitemap.length > 0) throw new Error("Missing in sitemap: " + missingInSitemap.join(", "));

console.log(
  `Verified: ${routes.length} core routes OK | ${slugs.length} /work/[slug] routes OK | ${allImages.length} images OK | 100% present in sitemap.xml`
);
