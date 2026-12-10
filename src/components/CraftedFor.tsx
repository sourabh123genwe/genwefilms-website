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
    <section className="relative bg-[#090909] overflow-hidden border-t border-white/5">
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

      {/* BRANDS — names by default, horizontal logo scroll on hover per brand */}
      <div
        className="relative flex-1 flex flex-col items-center justify-center px-4 min-h-[300px]"
      >
        {/* Brand names layer (visible by default, hidden on group hover) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col gap-4 md:gap-6 text-center transition-opacity duration-300 group-hover:opacity-0"
        >
          {items.map((item) => (
            <span
              key={item.text}
              className="text-white/60 text-sm md:text-base tracking-[0.2em] uppercase font-body"
            >
              {item.text}
            </span>
          ))}
        </motion.div>

        {/* Logo scroll layer (hidden by default, visible on group hover) */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:gap-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        >
          {items.map((item) => (
            <div
              key={item.text}
              className="relative w-full max-w-[200px] overflow-hidden group-brand"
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
          ))}
        </div>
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
