"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { VideoAsset } from "@/lib/media";
import { VideoModal } from "./VideoModal";

interface ShowreelContextValue {
  activeVideo: VideoAsset | null;
  openVideo: (video: VideoAsset) => void;
  closeVideo: () => void;
}

const ShowreelContext = createContext<ShowreelContextValue | undefined>(undefined);

export function ShowreelProvider({ children }: { children: ReactNode }) {
  const [activeVideo, setActiveVideo] = useState<VideoAsset | null>(null);

  const openVideo = useCallback((video: VideoAsset) => {
    setActiveVideo(video);
  }, []);

  const closeVideo = useCallback(() => {
    setActiveVideo(null);
  }, []);

  return (
    <ShowreelContext.Provider value={{ activeVideo, openVideo, closeVideo }}>
      {children}
      <VideoModal video={activeVideo} onClose={closeVideo} />
    </ShowreelContext.Provider>
  );
}

export function useShowreel() {
  const ctx = useContext(ShowreelContext);
  if (!ctx) {
    throw new Error("useShowreel must be used within a ShowreelProvider");
  }
  return ctx;
}
