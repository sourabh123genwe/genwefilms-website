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
      <div className="px-6 pt-8 md:pt-12 pb-6 text-center shrink-0">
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
      <div className="flex flex-col items-center justify-center px-4 shrink-0">
        {items.map((item, index) => {
          const isActive = activeBrand === item.text;
          const isLast = index === items.length - 1;

          return (
            <motion.div
              key={item.text}
              onMouseEnter={() => handleEnter(item.text)}
              onMouseLeave={handleLeave}
              onTouchStart={(e) => {
                e.preventDefault();
                handleTap(item.text);
              }}
              className="relative w-full max-w-[640px] overflow-hidden group flex items-center justify-center"
              style={{ minHeight: "96px" }}
            >
              {/* Thin separator line between rows — full viewport width */}
              {!isLast && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 w-[100vw] bottom-0 h-[1px] bg-white/10 pointer-events-none"
                />
              )}

              {/* Default brand name layer (transparent background) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isActive ? 0 : 1 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="absolute inset-y-0 left-0 right-0 z-10 flex items-center justify-center pointer-events-none"
              >
                <span className="text-white/70 uppercase tracking-[0.08em] text-[4vh] md:text-4xl font-semibold">
                  {item.text}
                </span>
              </motion.div>

              {/* Active white marquee strip — full viewport width */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[100vw] z-0 bg-white pointer-events-none"
              >
                <div className="relative w-full h-full overflow-hidden">
                  <div
                    className={`flex items-center gap-8 md:gap-12 whitespace-nowrap h-full pt-6 md:pt-8 pb-6 md:pb-8 ${prefersReducedMotion ? "" : "animate-marquee-scroll"}`}
                    style={
                      prefersReducedMotion
                        ? {}
                        : {
                            animationPlayState: isActive ? "running" : "paused",
                          }
                    }
                  >
                    {/* Repeat 4x for seamless loop */}
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="flex items-center gap-8 md:gap-12 shrink-0"
                      >
                        <img
                          src={item.image}
                          alt={item.text}
                          className="h-8 md:h-12 w-auto object-contain shrink-0"
                          aria-hidden
                          draggable={false}
                        />
                        <span className="text-black uppercase tracking-[0.08em] text-sm md:text-base font-semibold shrink-0 whitespace-nowrap">
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* FINAL LINE — "AND YOURS" */}
      <div className="border-t border-white/10 py-8 md:py-12 flex justify-center shrink-0">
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
