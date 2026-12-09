export type VideoProvider = "youtube" | "vimeo" | "mux" | "mp4";

export interface VideoAsset {
  id: string;
  title: string;
  subtitle?: string;
  provider: VideoProvider;
  /** YouTube ID (supports standard & Shorts), Vimeo ID, Mux playbackId, or direct MP4 URL */
  sourceId: string;
  duration?: string;
  year?: number;
  thumbnail: string;
  thumbnailAlt: string;
  externalUrl?: string;
  isVertical?: boolean;
}

export interface HeroBackgroundSource {
  /** Primary desktop VP9 WebM stream (optional override via NEXT_PUBLIC_HERO_VIDEO_WEBM for CDN/R2) */
  webmUrl?: string;
  /** Compatibility H.264 MP4 stream (optional override via NEXT_PUBLIC_HERO_VIDEO_MP4) */
  mp4Url?: string;
  /** Lightweight mobile H.264 MP4 stream (optional override via NEXT_PUBLIC_HERO_VIDEO_MOBILE_MP4) */
  mobileMp4Url?: string;
  /** Official DigiBricks YouTube reel ID retained for the Watch Showreel modal player */
  youtubeFallbackId: string;
  posterImage: string;
  posterAlt: string;
}

export const HERO_BACKGROUND_VIDEO: HeroBackgroundSource = {
  webmUrl:
    process.env.NEXT_PUBLIC_HERO_VIDEO_WEBM || "/videos/hero-showreel.webm",
  mp4Url:
    process.env.NEXT_PUBLIC_HERO_VIDEO_MP4 || "/videos/hero-showreel.mp4",
  mobileMp4Url:
    process.env.NEXT_PUBLIC_HERO_VIDEO_MOBILE_MP4 ||
    "/videos/hero-showreel-mobile.mp4",
  youtubeFallbackId: "PnoJaVxTqR8",
  posterImage: "/videos/hero-poster.webp",
  posterAlt: "DigiBricks Entertainment official 2022 VFX showreel frame",
};

export function getYouTubeEmbedUrl(videoId: string, autoplay = true): string {
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
    autoplay: autoplay ? "1" : "0",
  });
  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
}

export function getYouTubeBackgroundEmbedUrl(videoId: string): string {
  // Intentionally omit `playlist` and `loop`: passing `playlist=` places YouTube's
  // embed into playlist mode, which forces center Previous / Play-Pause / Next
  // controls whenever buffering or paused. Looping is handled manually via JS API.
  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    controls: "0",
    fs: "0",
    rel: "0",
    iv_load_policy: "3",
    disablekb: "1",
    playsinline: "1",
    enablejsapi: "1",
  });
  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
}

export function getVimeoEmbedUrl(videoId: string, autoplay = true): string {
  const params = new URLSearchParams({
    dnt: "1",
    autoplay: autoplay ? "1" : "0",
    title: "0",
    byline: "0",
    portrait: "0",
  });
  return `https://player.vimeo.com/video/${videoId}?${params.toString()}`;
}

export const OFFICIAL_SHOWREELS: VideoAsset[] = [
  {
    id: "showreel-2025",
    title: "2025 VFX Showreel",
    subtitle: "DigiBricks Entertainment — Recent Visual Effects Highlights",
    provider: "youtube",
    sourceId: "d9pJlU9b644",
    year: 2025,
    thumbnail: "/videos/showreel-2025.webp",
    thumbnailAlt: "DigiBricks 2025 VFX Showreel thumbnail",
    externalUrl: "https://www.youtube.com/shorts/d9pJlU9b644",
    isVertical: true,
  },
  {
    id: "showreel-2022",
    title: "VFX ShowReel 2022 — Feature & Commercial Reel",
    subtitle: "Comprehensive studio reel spanning feature films, compositing & CGI",
    provider: "youtube",
    sourceId: "PnoJaVxTqR8",
    duration: "8:10",
    year: 2022,
    thumbnail: "/videos/showreel-2022.webp",
    thumbnailAlt: "DigiBricks VFX ShowReel 2022 thumbnail",
    externalUrl: "https://www.youtube.com/watch?v=PnoJaVxTqR8",
  },
  {
    id: "maari-2-reel",
    title: "Maari 2 — VFX Breakdown & Showreel",
    subtitle: "Visual effects sequences including set extensions and compositing",
    provider: "youtube",
    sourceId: "Yi8Zk2hoXug",
    duration: "2:32",
    year: 2018,
    thumbnail: "/videos/maari-2-reel.webp",
    thumbnailAlt: "Maari 2 VFX Breakdown Showreel thumbnail",
    externalUrl: "https://www.youtube.com/watch?v=Yi8Zk2hoXug",
  },
  {
    id: "love-reel",
    title: "Love — VFX Working Reel",
    subtitle: "In-studio VFX working reel for the Malayalam feature film Love",
    provider: "youtube",
    sourceId: "RZI96MWvk9s",
    duration: "1:09",
    year: 2020,
    thumbnail: "/videos/love-reel.webp",
    thumbnailAlt: "Love Malayalam film VFX working reel thumbnail",
    externalUrl: "https://www.youtube.com/watch?v=RZI96MWvk9s",
  },
  {
    id: "vr-360-reel",
    title: "Puthan Panam — 360° VR Experience",
    subtitle: "Immersive 360-degree virtual reality production showcase",
    provider: "youtube",
    sourceId: "w3V80l0gMiE",
    duration: "6:13",
    year: 2018,
    thumbnail: "/videos/vr-360-reel.webp",
    thumbnailAlt: "360 VR immersive showcase thumbnail",
    externalUrl: "https://www.youtube.com/watch?v=w3V80l0gMiE",
  },
];
