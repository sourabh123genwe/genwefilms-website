import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState, useEffect, useCallback } from "react";
import MuxPlayer from "@mux/mux-player-react";
import { useVideo } from "./VideoContext";

export default function Hero() {
  const containerRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [showLoadbar, setShowLoadbar] = useState(false);
  const videoId = "kAnPXCwZW9F4NzL02dcmVCTPs7l9h02UM4H4owiXTDxzM";

  const { requestPlay, releasePlay } = useVideo();

  useEffect(() => {
    const timer = setTimeout(() => setVideoReady(true), 1100);
    return () => clearTimeout(timer);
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
        requestPlay(videoId);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [videoId, requestPlay]);

  const scrollToFilms = () => {
    const el = document.getElementById("featured-films");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[calc(100vh-80px)] bg-black overflow-hidden flex flex-col pt-24 md:pt-32"
    >
      {/* 🏷️ "Genwe Films" label — clearly below navbar */}
      <div className="px-6 pt-6 md:pt-10 text-center shrink-0">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-white/40 text-[10px] tracking-[0.4em] uppercase block font-heading"
        >
          Genwe Films
        </motion.span>
      </div>

      {/* 🎥 Video — fits screen, no cropping, original aspect ratio */}
      <div className="flex-1 flex items-center justify-center px-4 min-h-[300px]">
        <div
          className="relative aspect-video w-full max-w-[900px] max-h-[600px] bg-black overflow-hidden shrink-0"
        >
          <MuxPlayer
            playbackId={videoId}
            autoPlay={!hasPlayed}
            muted
            loop={false}
            playsInline
            onLoadedMetadata={() => setVideoReady(true)}
            onPlay={handlePlay}
            onPause={handlePause}
            onEnded={handleEnded}
            poster={`https://image.mux.com/${videoId}/thumbnail.jpg`}
            className="w-full h-full object-contain object-center"
          />
        </div>
      </div>

      {/* 📊 Loadbar timeline (5 second countdown) */}
      {showLoadbar && (
        <div className="w-full max-w-[900px] mx-auto h-[4px] bg-white/20 shrink-0 mb-4">
          <div
            className="h-full bg-white transition-all duration-100 linear"
            style={{ width: `${loadProgress * 100}%` }}
          />
        </div>
      )}

      {/* 📝 Text — under the video */}
      <div className="px-6 pt-8 md:pt-12 pb-12 text-center shrink-0">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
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
          transition={{ delay: 1, duration: 0.6 }}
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
