/*
 * HeroSection — Brasil Forte Portas (Modern Tech)
 * Design: Clean, tech-forward hero with image on right
 * Minimal text, clear value proposition
 * Blue accent, no gold, no ultra-luxury
 */

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663604854730/NyA7gpxQdEDkPN23zQCiSm/hero-door-kFdVERihLiWJfu52vhfkoE.webp";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  const handleScrollDown = () => {
    const el = document.querySelector("#produtos");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-white pt-14"
    >
      {/* Left — Text Column */}
      <motion.div
        className="relative z-10 w-full md:w-[48%] px-6 md:pl-12 lg:pl-20 py-20 md:py-0 flex flex-col justify-center"
      >
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="label-section mb-6"
        >
          Portas Pivotantes Premium
        </motion.div>

        {/* Main headline */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(2.5rem,5vw,5rem)] font-semibold text-[#1D1D1D] leading-[1.1]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Arquitetura em movimento.
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-[1rem] font-400 text-[#666666] leading-relaxed max-w-sm mb-8"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Portas pivotantes em tamanhos padrão, fabricadas com precisão técnica e design contemporâneo. Pronta entrega em Biguaçu.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <button
            onClick={() => {
              const el = document.querySelector("#produtos");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-primary flex items-center gap-2"
          >
            Ver Modelos
            <ArrowRight size={14} strokeWidth={1.5} />
          </button>
          <button
            onClick={() => {
              const el = document.querySelector("#contato");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-secondary"
          >
            Solicitar Orçamento
          </button>
        </motion.div>

        {/* Features row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex items-center gap-8 mt-12 pt-8 border-t border-[#E5E5E5]"
        >
          {[
            { value: "15+", label: "Anos" },
            { value: "800+", label: "Projetos" },
            { value: "100%", label: "Nacional" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span
                className="text-2xl font-semibold text-[#1D1D1D]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {stat.value}
              </span>
              <span
                className="text-[0.7rem] font-500 tracking-[0.05em] uppercase text-[#666666] mt-1"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Right — Image Column */}
      <div className="hidden md:block absolute right-0 top-0 w-[54%] h-full overflow-hidden">
        <motion.div
          style={{ y: imageY }}
          className="w-full h-[110%] -mt-[5%]"
        >
          <img
            src={HERO_IMAGE}
            alt="Porta Pivotante Moderna"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-white/5 to-white/30" />
        </motion.div>
      </div>

      {/* Mobile image */}
      <div className="md:hidden absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Porta Pivotante Moderna"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/75" />
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.5 }}
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-8 flex flex-col items-center gap-2 text-[#666666] hover:text-[#0066FF] transition-colors z-10"
      >
        <span className="label-section text-[0.65rem]">Explorar</span>
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} strokeWidth={1.5} />
        </motion.div>
      </motion.button>
    </section>
  );
}
