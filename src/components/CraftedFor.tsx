"use client";

import { motion, useScroll, useTransform } from "motion/react";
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

      {/* BRANDS — names by default, vertical logo slide on hover */}
      <div
        className="relative flex-1 flex items-center justify-center px-4 min-h-[300px] group"
      >
        {/* Brand names (default state) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:gap-8 text-center transition-opacity duration-300 group-hover:opacity-0"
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

        {/* Logo marquee (hover state) */}
        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <div className="flex flex-col gap-4 md:gap-6 animate-marquee">
            {items.map((item) => (
              <img
                key={item.text}
                src={item.image}
                alt={item.text}
                className="w-24 md:w-32 h-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            ))}
            {items.map((item) => (
              <img
                key={item.text + "-2"}
                src={item.image}
                alt={item.text}
                className="w-24 md:w-32 h-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            ))}
          </div>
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
