/*
 * SpecsSection — Brasil Forte Portas
 * Design: Technical specifications in clean grid
 * Inspired by Apple and BMW tech specs
 * Minimal, precise, informative
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, Gauge, Shield, Wrench } from "lucide-react";

const SPEC_CATEGORIES = [
  {
    icon: Zap,
    title: "Pivôs Ajustáveis",
    desc: "Sistema de pivôs de precisão suíça com ajuste fino em 3 eixos. Garante movimento suave e duradouro.",
    specs: ["Carga até 150kg", "Abertura 120°", "Fechamento automático"],
  },
  {
    icon: Gauge,
    title: "Medidas Padrão",
    desc: "Todas as portas fabricadas em tamanhos padrão com tolerância de ±1mm para encaixe perfeito.",
    specs: ["Altura: 2.40m a 3.00m", "Largura: 0.90m a 1.10m", "Espessura: 45mm"],
  },
  {
    icon: Shield,
    title: "Materiais Premium",
    desc: "Madeiras nobres selecionadas e vidros temperados. Ferragens importadas com acabamento duradouro.",
    specs: ["Madeira maciça ou MDF", "Vidro temperado 8mm", "Ferragens inox/bronze"],
  },
  {
    icon: Wrench,
    title: "Instalação Técnica",
    desc: "Equipe especializada para instalação profissional. Alinhamento, regulagem e teste completo.",
    specs: ["Garantia 2 anos", "Suporte técnico 24h", "Revisão aos 6 meses"],
  },
];

export default function SpecsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="specs" className="py-20 md:py-28 bg-[#F5F5F5]">
      <div className="container">
        {/* Header */}
        <div ref={ref} className="mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="label-section mb-4"
          >
            Especificações
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(2rem,3.5vw,3.5rem)] font-semibold text-[#1D1D1D] leading-[1.1] max-w-2xl"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Precisão em cada detalhe.
          </motion.h2>
        </div>

        {/* Specs grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SPEC_CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white p-6 rounded-lg border border-[#E5E5E5] hover:border-[#0066FF]/30 hover:shadow-[0_4px_12px_rgba(0,102,255,0.08)] transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center shrink-0">
                    <Icon size={20} strokeWidth={1.5} className="text-[#0066FF]" />
                  </div>
                  <h3
                    className="text-lg font-semibold text-[#1D1D1D]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {cat.title}
                  </h3>
                </div>

                <p
                  className="text-[0.85rem] font-400 text-[#666666] mb-4 leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {cat.desc}
                </p>

                <div className="flex flex-col gap-2 pt-4 border-t border-[#E5E5E5]">
                  {cat.specs.map((spec) => (
                    <div key={spec} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0066FF]" />
                      <span
                        className="text-[0.8rem] font-400 text-[#666666]"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {spec}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
