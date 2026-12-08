import { createContext, useContext, useState, useCallback, ReactNode } from "react";

interface VideoContextType {
  playingVideoId: string | null;
  requestPlay: (id: string) => boolean;
  releasePlay: (id: string) => void;
}

const VideoContext = createContext<VideoContextType | undefined>(undefined);

export function VideoProvider({ children }: { children: ReactNode }) {
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  const requestPlay = useCallback((id: string): boolean => {
    // Only one video may play at a time
    if (playingVideoId && playingVideoId !== id) return false;
    setPlayingVideoId(id);
    return true;
  }, [playingVideoId]);

  const releasePlay = useCallback((id: string) => {
    setPlayingVideoId((prev) => (prev === id ? null : prev));
  }, []);

  return (
    <VideoContext.Provider value={{ playingVideoId, requestPlay, releasePlay }}>
      {children}
    </VideoContext.Provider>
  );
}

export const useVideo = () => {
  const context = useContext(VideoContext);
  if (!context) throw new Error("useVideo must be used within VideoProvider");
  return context;
};
