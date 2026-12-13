"use client";

import { motion } from "motion/react";
import { useState, useCallback } from "react";
import { adani, amazon, itc, kia, sabyasachi } from "../assets/logos/index";

const items = [
  { text: "ADANI GROUP", image: adani },
  { text: "SABYASACHI", image: sabyasachi },
  { text: "AMAZON", image: amazon },
  { text: "ITC", image: itc },
  { text: "KIA", image: kia },
];

// Build one marquee sequence (logo + name repeated enough to cover viewport)
// and duplicate it for the seamless two-halves loop.
const buildMarqueeContent = (image: string, text: string) => {
  const unit = (
    <div key="unit" className="flex items-center gap-20 md:gap-32 shrink-0">
      <img
        src={image}
        alt={text}
        className="h-[31px] md:h-[43px] w-auto object-contain shrink-0"
        aria-hidden
        draggable={false}
      />
      <span
        className="text-[3.4vh] md:text-[30px] font-semibold text-black uppercase tracking-[0.08em] shrink-0 whitespace-nowrap pr-8 md:pr-12"
      >
        {text}
      </span>
    </div>
  );

  // Repeat unit ~10 times to guarantee coverage of even ultrawide viewports
  const sequence = [...Array(10)].map((_, i) => (
    <div key={`seq-${i}`} className="flex items-center gap-20 md:gap-32 shrink-0">
      {unit}
    </div>
  ));

  return sequence;
};

export default function CraftedFor() {
  const [activeBrand, setActiveBrand] = useState<string | null>(null);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleEnter = useCallback((text: string) => setActiveBrand(text), []);
  const handleLeave = useCallback(() => setActiveBrand(null), []);
  const handleTap = useCallback((text: string) => {
    setActiveBrand((prev) => (prev === text ? null : text));
  }, []);

  return (
    <section className="relative overflow-hidden">
      {/* HEADING */}
      <div className="px-6 pt-8 md:pt-12 pb-6 text-center shrink-0 w-full">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white/40 uppercase tracking-[0.5em] text-xs md:text-sm font-light"
        >
          CRAFTED FOR BRANDS LIKE
        </motion.p>
      </div>

      {/* BRAND STRIPS — vertically stacked, each its own full-width row */}
      <div className="w-full flex flex-col items-center justify-center shrink-0">
        {items.map((item, index) => {
          const isActive = activeBrand === item.text;
          const isLast = index === items.length - 1;
          const marqueeContent = buildMarqueeContent(item.image, item.text);

          return (
            <motion.div
              key={item.text}
              onMouseEnter={() => handleEnter(item.text)}
              onMouseLeave={handleLeave}
              onTouchStart={(e) => {
                e.preventDefault();
                handleTap(item.text);
              }}
              className="relative w-full group flex items-center justify-center"
              style={{ minHeight: "96px" }}
            >
              {/* Thin separator line between rows — full viewport width */}
              {!isLast && (
                <div
                  className="absolute inset-x-0 bottom-0 h-[1px] bg-white/10 pointer-events-none"
                />
              )}

              {/* Default brand name layer (transparent background) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isActive ? 0 : 1 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="absolute inset-y-0 left-0 right-0 z-10 flex items-center justify-center pointer-events-none"
              >
                <span className="text-white/70 uppercase tracking-[0.08em] text-[3.6vh] md:text-[32px] font-semibold">
                  {item.text}
                </span>
              </motion.div>

              {/* Active white marquee strip — full viewport width */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="absolute inset-x-0 top-0 bottom-0 z-0 bg-white pointer-events-none"
              >
                {/* Marquee viewport — clips content to strip bounds */}
                <div className="relative w-full h-full overflow-hidden">
                  <div
                    className={`flex items-center gap-20 md:gap-32 whitespace-nowrap h-full pt-6 md:pt-8 pb-6 md:pb-8 shrink-0 ${
                      prefersReducedMotion ? "" : "animate-marquee-scroll"
                    }`}
                    style={
                      prefersReducedMotion
                        ? {}
                        : {
                            animationPlayState: isActive ? "running" : "paused",
                          }
                    }
                  >
                    {/* Sequence A — repeated units wide enough to cover viewport */}
                    {marqueeContent}
                    {/* Sequence B — identical copy for seamless loop */}
                    {marqueeContent}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* FINAL LINE — "AND YOURS" */}
      <div className="border-t border-white/10 py-8 md:py-12 flex justify-center shrink-0 w-full">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white/70 uppercase tracking-[0.08em] text-[4vh] md:text-4xl font-semibold"
        >
          AND YOURS
        </motion.p>
      </div>
    </section>
  );
}
