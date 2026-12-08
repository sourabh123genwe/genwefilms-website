import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function CtaFooter() {
  return (
    <section className="px-6 pt-10 md:pt-16 pb-10 bg-gradient-to-b from-[#090909] via-[#5C100A]/20 to-[#090909] border-t border-white/5">
      <div className="max-w-3xl mx-auto text-center">

        {/* CTA Block */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden"
        >
          <div className="relative z-10 flex flex-col items-center gap-4 md:gap-6">

            <h2 className="text-4xl md:text-5xl font-heading italic text-white leading-[0.9] tracking-tight">
              Let’s create something unforgettable.
            </h2>

            <p className="text-white/50 font-body text-base md:text-lg max-w-xl leading-relaxed">
              AI-powered brand films designed to capture attention and scale storytelling.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
              <Link
                to="/connect#contact-form"
                className="relative bg-white text-black rounded-full px-8 md:px-10 py-3 md:py-4 font-heading text-sm md:text-base overflow-hidden group"
              >
                <span className="relative z-10 inline-block transition-transform duration-500 ease-out group-hover:scale-105">
                  Start your project
                </span>
                <ArrowUpRight className="w-4 h-4 relative z-10 inline-block transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                {/* Wavey highlight on hover */}
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/20 to-transparent group-hover:translate-x-full transition-all duration-700 ease-in-out" />
              </Link>

              <a
                href="mailto:contact@genwefilms.com"
                className="border border-white/20 text-white/70 rounded-full px-8 md:px-10 py-3 md:py-4 font-heading text-sm md:text-base hover:text-white hover:border-white/40 transition-all flex items-center justify-center"
              >
                contact@genwefilms.com
              </a>
            </div>

          </div>
        </motion.div>
      </div>

      {/* Footer links */}
      <div className="mt-10 md:mt-14 pt-6 border-t border-white/8 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-center md:text-left">

        <Link
          to="/privacy-policy"
          className="text-white/30 text-[10px] md:text-xs font-body tracking-wider uppercase hover:text-white/60 transition-colors"
        >
          Privacy
        </Link>

        <Link
          to="/terms"
          className="text-white/30 text-[10px] md:text-xs font-body tracking-wider uppercase hover:text-white/60 transition-colors"
        >
          Terms
        </Link>

      </div>
    </section>
  );
}
