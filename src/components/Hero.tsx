import { ChevronDown, Maximize, Minimize } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState, useEffect, useCallback } from "react";
import MuxPlayer from "@mux/mux-player-react";
import { useVideo } from "./VideoContext";

export default function Hero() {
  const containerRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [showLoadbar, setShowLoadbar] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const videoId = "kAnPXCwZW9F4NzL02dcmVCTPs7l9h02UM4H4owiXTDxzM";

  const { requestPlay, releasePlay } = useVideo();

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  useEffect(() => {
    const timer = setTimeout(() => setVideoReady(true), 1100);
    return () => clearTimeout(timer);
  }, []);

  const handleLoadedMetadata = useCallback(() => {
    setVideoReady(true);
  }, []);

  const handlePlay = useCallback(() => {
    if (!requestPlay(videoId)) return;
    setHasPlayed(true);
    setShowLoadbar(false);
    setLoadProgress(0);
  }, [videoId, requestPlay]);

  const handlePause = useCallback(() => {
    releasePlay(videoId);
  }, [videoId, releasePlay]);

  const handleEnded = useCallback(() => {
    setHasPlayed(true);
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
        // Re-request play after loadbar completes (loop)
        requestPlay(videoId);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [videoId, requestPlay]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yVideo = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const yContent = useTransform(scrollYProgress, [0, 1], [0, -20]);

  const scrollToFilms = () => {
    const el = document.getElementById("featured-films");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const toggleFullscreen = () => {
    setIsFullscreen((prev) => {
      if (!prev) {
        const elem = containerRef.current;
        if (elem) {
          elem.requestFullscreen?.();
        }
      } else {
        document.exitFullscreen?.();
      }
      return !prev;
    });
  };

  const heroHeight = isFullscreen
    ? "h-screen"
    : "min-h-[calc(100vh-96px)] max-h-[700px]";

  return (
    <section
      ref={containerRef}
      className={`relative ${heroHeight} flex items-center justify-start overflow-hidden bg-black`}
    >
      {/* Fullscreen toggle (mobile only) */}
      {isMobile && (
        <button
          onClick={toggleFullscreen}
          className="absolute top-4 right-4 z-50 p-2 bg-black/60 text-white rounded-full hover:bg-white/20 transition-colors"
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
        >
          {isFullscreen ? (
            <Minimize className="w-5 h-5" />
          ) : (
            <Maximize className="w-5 h-5" />
          )}
        </button>
      )}

      {/* 🎥 Background Video */}
      <motion.div
        style={{ y: yVideo }}
        className="bg-video-container pointer-events-none w-full h-full relative"
      >
        <MuxPlayer
          playbackId={videoId}
          autoPlay={!hasPlayed}
          muted
          loop={false}
          playsInline
          onLoadedMetadata={handleLoadedMetadata}
          onPlay={handlePlay}
          onPause={handlePause}
          onEnded={handleEnded}
          poster={`https://image.mux.com/${videoId}/thumbnail.jpg`}
          className="bg-video w-full h-full object-cover object-center"
        />

        {/* Loadbar timeline (5 second countdown) */}
        {showLoadbar && (
          <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-white/20 z-20">
            <div
              className="h-full bg-white transition-all duration-100 linear"
              style={{ width: `${loadProgress * 100}%` }}
            />
          </div>
        )}
      </motion.div>

      {/* 🎬 Overlays */}
      <div className="absolute inset-0 z-[10]">

        {/* 🖤 TRUE BLACK INITIAL */}
        {!videoReady && (
          <div className="absolute inset-0 z-[20] bg-black" />
        )}

        {/* 🎬 REVEAL */}
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: videoReady ? "-100%" : "0%" }}
          transition={{
            duration: 0.9,
            ease: [0.77, 0, 0.175, 1],
          }}
          className="absolute inset-0 z-[15] pointer-events-none"
        >
          <div className="absolute inset-0 bg-black" />
          <div className="absolute right-0 top-0 h-full w-[20%] bg-gradient-to-r from-black to-transparent" />
          <div className="absolute right-0 top-0 h-full w-[2px] bg-white/20 blur-sm" />
        </motion.div>

        {/* 🌫️ LIGHTING */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-[30%] bg-gradient-to-b from-transparent to-black/70" />

        {/* 🎯 LEFT VIGNETTE */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-0 top-0 h-full w-[30%] bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
        </div>
      </div>

      {/* 🎯 Content - "Genwe Films" label under nav bar */}
      <div className="absolute top-0 left-0 w-full z-20 px-6 md:px-12 pt-16">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-white/40 text-[10px] tracking-[0.4em] uppercase block text-center"
        >
          Genwe Films
        </motion.span>
      </div>

      {/* 🎯 Content - Text block under video */}
      <div className="absolute bottom-0 left-0 w-full z-20 px-6 md:px-12 pb-12 flex flex-col items-center">
        <motion.div
          style={{ y: yContent }}
          className="relative max-w-[680px] md:max-w-[760px] w-full text-center"
        >
          {/* 🔥 STAGGERED TEXT BLOCK */}
          <div className="mt-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="
                text-white/70
                text-sm md:text-base
                tracking-[0.28em]
                uppercase
              "
            >
              Cinematic brand storytelling
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.6 }}
              className="
                text-white/40
                text-[10px]
                tracking-[0.3em]
                uppercase
                mt-2
              "
            >
              Powered by AI
            </motion.p>
          </div>
        </motion.div>

        {/* ⬇️ CTA - View Showreel */}
        <motion.button
          onClick={scrollToFilms}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 flex flex-col items-center gap-1 group"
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
