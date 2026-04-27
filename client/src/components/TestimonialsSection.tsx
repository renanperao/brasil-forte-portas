/*
 * TestimonialsSection — Brasil Forte Portas
 * Design: Clean editorial testimonials with brand numbers
 * Alternating layout, Cormorant Garamond for quotes
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const TESTIMONIALS = [
  {
    quote: "A porta pivotante que instalaram na entrada da nossa residência se tornou o elemento central do projeto. Cada detalhe foi executado com uma precisão que raramente vejo no mercado.",
    author: "Arq. Fernanda Oliveira",
    role: "Arquiteta de Interiores — Florianópolis",
    project: "Residência Privada, Jurerê Internacional",
  },
  {
    quote: "Do primeiro contato até a instalação, o processo foi impecável. A equipe técnica domina o produto e o atendimento é de outro nível. Recomendo sem hesitar para qualquer projeto de alto padrão.",
    author: "Carlos Mendonça",
    role: "Incorporador — Grupo Mendonça",
    project: "Empreendimento Residencial Premium, Biguaçu",
  },
  {
    quote: "Trabalhamos com a Brasil Forte em três projetos consecutivos. A consistência da qualidade e o cumprimento de prazos são diferenciais que fazem toda a diferença no nosso escritório.",
    author: "Arq. Roberto Faria",
    role: "Sócio — Faria & Associados Arquitetura",
    project: "Escritório Corporativo, Centro Empresarial SC",
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-24 md:py-32 bg-[#1A1A1A] overflow-hidden">
      <div className="container">
        {/* Header */}
        <div ref={ref} className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <span
              className="text-[0.6rem] font-medium tracking-[0.2em] uppercase text-[#B89F7F]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              04
            </span>
            <div className="w-8 h-[1px] bg-[#B89F7F]" />
            <span
              className="text-[0.6rem] font-medium tracking-[0.18em] uppercase text-white/40"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Quem Confia
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2rem,3.5vw,3.5rem)] font-semibold text-white leading-[1.05] max-w-xl"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            A palavra de quem{" "}
            <em className="italic text-[#B89F7F]">já abriu portas</em>
          </motion.h2>
        </div>

        {/* Testimonials */}
        <div className="flex flex-col gap-0 divide-y divide-white/10">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="py-10 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-16 group"
            >
              {/* Author */}
              <div className="flex flex-col gap-1">
                <p
                  className="font-body text-[0.88rem] font-medium text-white/80"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.author}
                </p>
                <p
                  className="font-body text-[0.75rem] font-light text-white/40"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.role}
                </p>
                <p
                  className="font-body text-[0.65rem] font-medium tracking-[0.1em] uppercase text-[#B89F7F] mt-2"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.project}
                </p>
              </div>

              {/* Quote */}
              <div className="relative">
                <span
                  className="absolute -top-4 -left-2 font-display text-7xl text-[#B89F7F]/20 leading-none select-none"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  "
                </span>
                <blockquote
                  className="font-display text-[1.15rem] md:text-[1.3rem] font-light text-white/80 leading-relaxed italic relative z-10"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {t.quote}
                </blockquote>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
