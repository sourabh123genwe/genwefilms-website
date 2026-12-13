import { ChevronDown, Maximize, Minimize, Volume2, VolumeX, Play } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState, useEffect, useCallback } from "react";
import MuxPlayer from "@mux/mux-player-react";
import { useVideo } from "./VideoContext";

export default function Hero() {
  const containerRef = useRef(null);
  const muxPlayerRef = useRef<any>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const isMountedRef = useRef(true);

  const [videoReady, setVideoReady] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [showLoadbar, setShowLoadbar] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [userManuallyPaused, setUserManuallyPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoId = "kAnPXCwZW9F4NzL02dcmVCTPs7l9h02UM4H4owiXTDxzM";

  const { requestPlay, releasePlay } = useVideo();

  // IntersectionObserver for visibility (35% threshold)
  useEffect(() => {
    if (!containerRef.current) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.35 }
    );

    observerRef.current.observe(containerRef.current);

    return () => {
      observerRef.current?.disconnect();
      observerRef.current = null;
    };
  }, []);

  // Single authoritative playback controller
  const play = useCallback(() => {
    const player = muxPlayerRef.current;
    if (!player || !isMountedRef.current) return;
    if (!player.paused) return;

    const canPlay = requestPlay(videoId);
    if (!canPlay) return;

    player
      .play()
      .then(() => {
        if (!isMountedRef.current) return;
        setIsPaused(false);
        setUserManuallyPaused(false);
      })
      .catch(() => {
        if (!isMountedRef.current) return;
        releasePlay(videoId);
        setIsPaused(true);
      });
  }, [videoId, requestPlay, releasePlay]);

  const pause = useCallback(() => {
    const player = muxPlayerRef.current;
    if (!player || !isMountedRef.current) return;
    if (player.paused) return;

    player.pause();
    releasePlay(videoId);
    setIsPaused(true);
    setUserManuallyPaused(true);
  }, [videoId, releasePlay]);

  const togglePlay = useCallback(() => {
    const player = muxPlayerRef.current;
    if (!player || !isMountedRef.current) return;

    if (player.paused) {
      play();
    } else {
      pause();
    }
  }, [play, pause]);

  const toggleMute = useCallback(() => {
    const player = muxPlayerRef.current;
    if (!player) return;
    setIsMuted((prev) => {
      const next = !prev;
      player.muted = next;
      return next;
    });
  }, []);

  const toggleFullscreen = useCallback(() => {
    const elem = containerRef.current;
    if (!elem) return;
    if (!isFullscreen) {
      elem.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.();
    }
    setIsFullscreen((prev) => !prev);
  }, [isFullscreen]);

  // Initial load
  useEffect(() => {
    const timer = setTimeout(() => setVideoReady(true), 1100);
    return () => clearTimeout(timer);
  }, []);

  // Sync fullscreen state
  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);

  // Sync mute state with native volume change events
  useEffect(() => {
    const player = muxPlayerRef.current;
    if (!player) return;
    const handler = () => setIsMuted(player.muted);
    player.addEventListener("volumechange", handler);
    return () => player.removeEventListener("volumechange", handler);
  }, []);

  // Auto play/pause based on visibility and manual pause state
  useEffect(() => {
    if (!isMountedRef.current) return;
    const player = muxPlayerRef.current;
    if (!player) return;

    const shouldPlay = isVisible && !userManuallyPaused;

    if (shouldPlay && player.paused) {
      play();
    } else if (!shouldPlay && !player.paused && !userManuallyPaused) {
      pause();
    }
  }, [isVisible, userManuallyPaused, play, pause]);

  // Initial autoplay when ready
  useEffect(() => {
    if (!videoReady || !isMountedRef.current) return;
    const player = muxPlayerRef.current;
    if (!player) return;
    if (!userManuallyPaused && isVisible) {
      play();
      setHasPlayed(true);
    }
  }, [videoReady, isVisible, userManuallyPaused, play]);

  // Cleanup on unmount
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      observerRef.current?.disconnect();
    };
  }, []);

  const scrollToFilms = () => {
    const el = document.getElementById("featured-films");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Click on video window toggles play/pause (stops propagation from mute/fullscreen)
  const handleVideoClick = useCallback((e: React.MouseEvent) => {
    // Don't toggle if clicking on interactive controls
    if ((e.target as HTMLElement).tagName === "BUTTON") return;
    togglePlay();
  }, [togglePlay]);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[calc(100vh-80px)] bg-black overflow-hidden flex flex-col pt-16 md:pt-24"
    >
      {/* 🏷️ "Genwe Films" label — just after navbar */}
      <div className="px-6 pt-2 md:pt-4 text-center shrink-0">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-white/40 text-[10px] tracking-[0.4em] uppercase block font-heading"
        >
          Genwe Films
        </motion.span>
      </div>

      {/* 🎥 Video — centered, no cropping */}
      <div className="flex-1 flex items-center justify-center px-4 min-h-[300px]">
        <div
          className="relative aspect-video w-full max-w-[1125px] max-h-full bg-black overflow-hidden shrink-0 group"
          onClick={handleVideoClick}
        >
          <MuxPlayer
            ref={muxPlayerRef}
            playbackId={videoId}
            autoPlay={!hasPlayed}
            muted={isMuted}
            loop={false}
            playsInline
            onLoadedMetadata={() => setVideoReady(true)}
            onPlay={() => {
              setIsPaused(false);
              setUserManuallyPaused(false);
            }}
            onPause={() => setIsPaused(true)}
            onEnded={() => {
              setHasPlayed(true);
              setIsPaused(true);
              setShowLoadbar(true);
            }}
            poster={`https://image.mux.com/${videoId}/thumbnail.jpg`}
            className="w-full h-full object-contain object-center"
          />

          {/* Play button — center, only when paused */}
          {isPaused && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
              className="absolute inset-0 flex items-center justify-center z-20 bg-black/40 backdrop-blur-sm hover:bg-black/60 transition-colors"
            >
              <div className="liquid-glass-strong rounded-full w-16 h-16 flex items-center justify-center">
                <Play className="w-8 h-8 text-white fill-white ml-1" />
              </div>
            </button>
          )}

          {/* Mute / Unmute — top left */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleMute();
            }}
            className="absolute top-3 left-3 z-30 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-white/20 transition-colors backdrop-blur-sm"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          {/* Fullscreen — bottom right (video only, not entire page) */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFullscreen();
            }}
            className="absolute bottom-3 right-3 z-30 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-white/20 transition-colors backdrop-blur-sm"
          >
            {isFullscreen ? (
              <Minimize className="w-4 h-4" />
            ) : (
              <Maximize className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* 📊 Loadbar timeline (5 second countdown) */}
      {showLoadbar && (
        <div className="w-full max-w-[1125px] mx-auto h-[4px] bg-white/20 shrink-0 mb-4">
          <div
            className="h-full bg-white transition-all duration-100 linear"
            style={{ width: `${loadProgress * 100}%` }}
          />
        </div>
      )}

      {/* 📝 Text — under the video */}
      <div className="px-6 pt-12 md:pt-16 pb-16 text-center shrink-0">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="space-y-3"
        >
          <motion.p
            className="text-white/70 text-sm md:text-base tracking-[0.28em] uppercase font-body"
          >
            Cinematic brand storytelling
          </motion.p>

          <motion.p
            className="text-white/40 text-[10px] tracking-[0.3em] uppercase font-body"
          >
            Powered by AI
          </motion.p>
        </motion.div>

        {/* ⬇️ CTA — View Showreel */}
        <motion.button
          onClick={scrollToFilms}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="mt-8 inline-flex flex-col items-center gap-1.5 group"
        >
          <span className="text-white/50 text-[10px] tracking-[0.25em] uppercase group-hover:text-white/80 transition font-heading">
            View Showreel
          </span>

          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-5 h-5 text-white/40 group-hover:text-white/70 transition" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
