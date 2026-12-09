import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const SRC = "Digibricks Assets/VFX ShowReel 2022 DigiBricks.mp4";
const OUT_DIR = "public/videos";
const SCRATCH =
  "C:/Users/akash/.gemini/antigravity/brain/4f062bb8-82f5-42a4-82e2-1e60478d167d/scratch/hero-enc";
fs.mkdirSync(SCRATCH, { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

const ffmpeg =
  "C:/Users/akash/.gemini/antigravity/brain/4f062bb8-82f5-42a4-82e2-1e60478d167d/scratch/ffmpeg-tool/node_modules/ffmpeg-static/ffmpeg.exe";
const ffprobe =
  "C:/Users/akash/.gemini/antigravity/brain/4f062bb8-82f5-42a4-82e2-1e60478d167d/scratch/ffmpeg-tool/node_modules/ffprobe-static/bin/win32/x64/ffprobe.exe";

function probe(file) {
  const out = execFileSync(ffprobe, [
    "-v",
    "quiet",
    "-print_format",
    "json",
    "-show_format",
    "-show_streams",
    file,
  ]).toString("utf8");
  return JSON.parse(out);
}

// 1. Extract crisp cinematic poster frame from 00:00:15 directly from original video
const tmpPoster = path.join(SCRATCH, "poster.png");
execFileSync(
  ffmpeg,
  ["-y", "-ss", "00:00:15", "-i", SRC, "-frames:v", "1", tmpPoster],
  { stdio: "inherit" }
);
await sharp(tmpPoster)
  .webp({ quality: 86 })
  .toFile(path.join(OUT_DIR, "hero-poster.webp"));

// 2. Mobile variant (854x480 480p H.264 + AAC, preserving 16:9 DAR, 24fps, faststart)
// Since source is 1280x720, 480p gives genuine mobile bandwidth savings without upscaling.
execFileSync(
  ffmpeg,
  [
    "-y",
    "-i",
    SRC,
    "-vf",
    "scale=854:480:flags=lanczos",
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    "25",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    "-c:a",
    "aac",
    "-b:a",
    "96k",
    path.join(OUT_DIR, "hero-showreel-mobile.mp4"),
  ],
  { stdio: "inherit" }
);

// 3. Compatibility Desktop MP4 (1280x720 original resolution, H.264 High/Main yuv420p + AAC + faststart)
execFileSync(
  ffmpeg,
  [
    "-y",
    "-i",
    SRC,
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    "24",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    "-c:a",
    "aac",
    "-b:a",
    "128k",
    path.join(OUT_DIR, "hero-showreel.mp4"),
  ],
  { stdio: "inherit" }
);

// 4. Primary Desktop WebM (1280x720 original resolution, VP9 + Opus)
execFileSync(
  ffmpeg,
  [
    "-y",
    "-i",
    SRC,
    "-c:v",
    "libvpx-vp9",
    "-b:v",
    "0",
    "-crf",
    "32",
    "-cpu-used",
    "4",
    "-row-mt",
    "1",
    "-threads",
    "16",
    "-c:a",
    "libopus",
    "-b:a",
    "96k",
    path.join(OUT_DIR, "hero-showreel.webm"),
  ],
  { stdio: "inherit" }
);

const outputs = [
  SRC,
  path.join(OUT_DIR, "hero-showreel.webm"),
  path.join(OUT_DIR, "hero-showreel.mp4"),
  path.join(OUT_DIR, "hero-showreel-mobile.mp4"),
];

const report = outputs.map((f) => {
  const info = probe(f);
  const v = info.streams.find((s) => s.codec_type === "video");
  const a = info.streams.find((s) => s.codec_type === "audio");
  return {
    file: f,
    sizeBytes: Number(info.format.size),
    sizeMB: (Number(info.format.size) / (1024 * 1024)).toFixed(2) + " MiB",
    durationSec: Number(info.format.duration).toFixed(2),
    overallBitrateKbps: Math.round(Number(info.format.bit_rate) / 1000),
    videoCodec: v?.codec_name,
    resolution: `${v?.width}x${v?.height}`,
    fps: v?.avg_frame_rate,
    audioCodec: a?.codec_name,
    audioBitrateKbps: a?.bit_rate ? Math.round(Number(a.bit_rate) / 1000) : null,
  };
});
report.push({
  file: path.join(OUT_DIR, "hero-poster.webp"),
  sizeBytes: fs.statSync(path.join(OUT_DIR, "hero-poster.webp")).size,
  sizeMB:
    (
      fs.statSync(path.join(OUT_DIR, "hero-poster.webp")).size /
      (1024 * 1024)
    ).toFixed(3) + " MiB",
});

fs.writeFileSync("_reports/hero-video-metrics.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
