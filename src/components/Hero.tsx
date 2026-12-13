import { ChevronDown, Maximize, Minimize, Volume2, VolumeX, Play } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState, useEffect, useCallback } from "react";
import MuxPlayer from "@mux/mux-player-react";
import { useVideo } from "./VideoContext";

export default function Hero() {
  const containerRef = useRef(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const videoElRef = useRef<HTMLVideoElement | null>(null);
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

  // Cache the video element once found
  const getVideoElement = useCallback(() => {
    if (videoElRef.current) return videoElRef.current;
    if (!videoRef.current) return null;
    let video = videoRef.current.querySelector("video");
    if (video) {
      videoElRef.current = video;
      return video;
    }
    const muxPlayer = videoRef.current.querySelector("mux-player");
    if (muxPlayer?.shadowRoot) {
      video = muxPlayer.shadowRoot.querySelector("video");
      if (video) {
        videoElRef.current = video;
        return video;
      }
    }
    return null;
  }, []);

  // Initial load
  useEffect(() => {
    const timer = setTimeout(() => setVideoReady(true), 1100);
    return () => clearTimeout(timer);
  }, []);

  // IntersectionObserver for visibility (35% threshold)
  useEffect(() => {
    if (!videoRef.current) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.35 }
    );

    observerRef.current.observe(videoRef.current);

    return () => {
      observerRef.current?.disconnect();
      observerRef.current = null;
    };
  }, []);

  const handlePlay = useCallback(() => {
    if (!requestPlay(videoId)) return;
    setHasPlayed(true);
    setIsPaused(false);
    setShowLoadbar(false);
    setLoadProgress(0);
  }, [videoId, requestPlay]);

  const handlePause = useCallback(() => {
    releasePlay(videoId);
    setIsPaused(true);
  }, [videoId, releasePlay]);

  const handleEnded = useCallback(() => {
    setHasPlayed(true);
    setIsPaused(true);
    setShowLoadbar(true);
    let elapsed = 0;
    const interval = setInterval(() => {
      elapsed += 0.1;
      setLoadProgress(Math.min(elapsed / 5, 1));
      if (elapsed >= 5) {
        clearInterval(interval);
        setShowLoadbar(false);
        setLoadProgress(0);
        setHasPlayed(false);
        setIsPaused(false);
        requestPlay(videoId);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [videoId, requestPlay]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      const video = getVideoElement();
      if (video) video.muted = next;
      return next;
    });
  }, [getVideoElement]);

  const togglePlay = useCallback(() => {
    const video = getVideoElement();
    if (!video || !isMountedRef.current) return;

    if (video.paused) {
      // Resume playback
      const canPlay = requestPlay(videoId);
      if (!canPlay) return;
      video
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
    } else {
      // Pause playback
      video.pause();
      releasePlay(videoId);
      setIsPaused(true);
      setUserManuallyPaused(true);
    }
  }, [getVideoElement, requestPlay, releasePlay, videoId]);

  const toggleFullscreen = useCallback(() => {
    const elem = videoRef.current;
    if (!elem) return;
    if (!isFullscreen) {
      elem.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.();
    }
    setIsFullscreen((prev) => !prev);
  }, [isFullscreen]);

  // Sync fullscreen state
  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);

  // Sync mute state
  useEffect(() => {
    const video = getVideoElement();
    if (!video) return;
    const handler = () => setIsMuted(video.muted);
    video.addEventListener("volumechange", handler);
    return () => video.removeEventListener("volumechange", handler);
  }, [getVideoElement]);

  // Sync play/pause/ended state from native video events
  useEffect(() => {
    const video = getVideoElement();
    if (!video) return;

    const onPlay = () => {
      setIsPaused(false);
      setUserManuallyPaused(false);
    };
    const onPause = () => setIsPaused(true);
    const onEnded = () => setIsPaused(true);

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("ended", onEnded);

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("ended", onEnded);
    };
  }, [getVideoElement]);

  // Auto play/pause based on visibility and manual pause state
  useEffect(() => {
    if (!isMountedRef.current) return;
    const video = getVideoElement();
    if (!video) return;

    const shouldPlay = isVisible && !userManuallyPaused;

    if (shouldPlay && video.paused) {
      const canPlay = requestPlay(videoId);
      if (!canPlay) return;
      video
        .play()
        .then(() => {
          if (!isMountedRef.current) return;
          setIsPaused(false);
        })
        .catch(() => {
          if (!isMountedRef.current) return;
          releasePlay(videoId);
        });
    } else if (!shouldPlay && !video.paused && !userManuallyPaused) {
      video.pause();
      releasePlay(videoId);
      setIsPaused(true);
    }
  }, [isVisible, userManuallyPaused, getVideoElement, requestPlay, releasePlay, videoId]);

  // Initial autoplay when ready
  useEffect(() => {
    if (!videoReady || !isMountedRef.current) return;
    const video = getVideoElement();
    if (!video) return;
    if (!userManuallyPaused && isVisible) {
      const canPlay = requestPlay(videoId);
      if (!canPlay) return;
      video
        .play()
        .then(() => {
          if (!isMountedRef.current) return;
          setIsPaused(false);
          setHasPlayed(true);
        })
        .catch(() => {
          if (!isMountedRef.current) return;
          releasePlay(videoId);
          setIsPaused(true);
        });
    }
  }, [videoReady, isVisible, userManuallyPaused, getVideoElement, requestPlay, releasePlay]);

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
          ref={videoRef}
          className="relative aspect-video w-full max-w-[1125px] max-h-full bg-black overflow-hidden shrink-0 group"
        >
          <MuxPlayer
            playbackId={videoId}
            autoPlay={!hasPlayed}
            muted={isMuted}
            loop={false}
            playsInline
            onLoadedMetadata={() => setVideoReady(true)}
            onPlay={handlePlay}
            onPause={handlePause}
            onEnded={handleEnded}
            poster={`https://image.mux.com/${videoId}/thumbnail.jpg`}
            className="w-full h-full object-contain object-center"
          />

          {/* Play button — center, only when paused */}
          {isPaused && (
            <button
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center z-20 bg-black/40 backdrop-blur-sm hover:bg-black/60 transition-colors"
            >
              <div className="liquid-glass-strong rounded-full w-16 h-16 flex items-center justify-center">
                <Play className="w-8 h-8 text-white fill-white ml-1" />
              </div>
            </button>
          )}

          {/* Mute / Unmute — top left */}
          <button
            onClick={toggleMute}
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
            onClick={toggleFullscreen}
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
          animate={{ opacity: 1, y: 0 }}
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
