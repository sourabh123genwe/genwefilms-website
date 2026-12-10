"use client";

import { motion } from "motion/react";
import {
  adani,
  amazon,
  itc,
  kia,
  sabyasachi,
} from "../assets/logos/index";

const items = [
  { text: "Adani Group", image: adani },
  { text: "Sabyasachi", image: sabyasachi },
  { text: "Amazon", image: amazon },
  { text: "ITC", image: itc },
  { text: "Kia", image: kia },
];

export default function CraftedFor() {
  return (
    <section className="relative overflow-hidden border-t border-white/5">
      {/* INTRO */}
      <div className="px-6 pt-8 md:pt-12 pb-6 text-center shrink-0">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white/40 uppercase tracking-[0.5em] text-xs md:text-sm font-light"
        >
          Crafted for brands like
        </motion.p>
      </div>

      {/* BRAND STRIPS — each separate, name visible by default, horizontal PNG slide on hover */}
      <div className="flex flex-col items-center justify-center gap-4 md:gap-8 px-4 shrink-0">
        {items.map((item) => (
          <motion.div
            key={item.text}
            whileHover={{ scale: 1.02 }}
            className="relative w-full max-w-[300px] overflow-hidden group-brand flex items-center justify-center"
          >
            {/* Brand name strip */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-y-0 left-0 right-0 flex items-center justify-center z-10 transition-opacity duration-300 group-hover:opacity-0"
            >
              <span className="text-white/70 uppercase tracking-[0.08em] text-[4vh] md:text-4xl font-semibold">
                {item.text}
              </span>
            </motion.span>

            {/* Horizontal logo scroll on hover */}
            <div
              className="absolute inset-0 z-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            >
              <div className="flex items-center gap-4 md:gap-6 animate-logo-scroll">
                <img
                  src={item.image}
                  alt={item.text}
                  className="h-10 md:h-12 w-auto object-contain grayscale"
                />
                <img
                  src={item.image}
                  alt={item.text}
                  className="h-10 md:h-12 w-auto object-contain grayscale"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* FINAL LINE */}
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
