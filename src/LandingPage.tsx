import CraftedFor from "./components/CraftedFor";
import CtaFooter from "./components/CtaFooter";
import FeaturedFilms from "./components/FeaturedFilms";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Aurora from "./components/Aurora";

const Divider = () => (
  <div className="w-full flex justify-center py-4">
    <div className="h-px w-full max-w-5xl bg-gradient-to-r from-transparent via-white/10 to-transparent" />
  </div>
);

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* BACKGROUND — matches /connect page Aurora */}
      <div className="absolute inset-0 -z-10">
        <Aurora
          colorStops={["#8F1E0D", "#F7F0DF", "#5C100A"]}
          blend={0.5}
          amplitude={1.0}
          speed={0.5}
        />
      </div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#090909]/20 via-[#5C100A]/50 to-[#090909]" />

      <Navbar />

      <main className="relative z-10">
        {/* HERO */}
        <Hero />

        {/* FEATURED FILMS (has its own background effect) */}
        <FeaturedFilms />

        <Divider />

        <CraftedFor />
        {/* CTA */}
        <div id="contact">
          <CtaFooter />
        </div>
      </main>
    </div>
  );
}
