/*
 * ExperienceSection — Brasil Forte Portas
 * Design: Clean 3-column service section
 * "A Experiência Brasil Forte: Do Orçamento à Instalação Técnica em Biguaçu"
 * Linear icons, editorial typography
 * Atelier background image with overlay
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FileText, Ruler, Hammer, Truck, Wrench, Star } from "lucide-react";

const STEPS_SERVICE = [
  {
    num: "01",
    icon: FileText,
    title: "Consultoria & Projeto",
    desc: "Nossa equipe técnica visita o local, analisa a arquitetura e desenvolve um projeto personalizado com memorial descritivo completo.",
  },
  {
    num: "02",
    icon: Ruler,
    title: "Medição Técnica",
    desc: "Medição milimétrica in loco por nossos especialistas. Tolerância de ±1mm para garantia de encaixe perfeito na instalação.",
  },
  {
    num: "03",
    icon: Hammer,
    title: "Fabricação Artesanal",
    desc: "Produção em nossa fábrica em Biguaçu, com controle de qualidade em cada etapa. Madeiras selecionadas e ferragens importadas.",
  },
  {
    num: "04",
    icon: Truck,
    title: "Logística Controlada",
    desc: "Transporte especializado com embalagem protetora customizada. Entrega agendada e confirmada com antecedência.",
  },
  {
    num: "05",
    icon: Wrench,
    title: "Instalação Técnica",
    desc: "Equipe certificada para instalação em Biguaçu e região. Alinhamento, regulagem e teste completo do sistema pivotante.",
  },
  {
    num: "06",
    icon: Star,
    title: "Garantia & Pós-venda",
    desc: "2 anos de garantia total. Suporte técnico dedicado e visita de revisão aos 6 meses após a instalação.",
  },
];

const ATELIER_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663604854730/NyA7gpxQdEDkPN23zQCiSm/atelier-bg-a9N86YUftrgsYJHxgisKMN.webp";

export default function ExperienceSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <>
      {/* Atelier Banner */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <img
          src={ATELIER_BG}
          alt="Ateliê Brasil Forte Portas"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#1A1A1A]/55" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center px-6"
          >
            <p
              className="text-[#B89F7F] text-[0.65rem] font-medium tracking-[0.22em] uppercase mb-3"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Fabricação em Biguaçu, SC
            </p>
            <h2
              className="font-display text-[clamp(1.8rem,4vw,3.5rem)] font-semibold text-white leading-[1.05]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Cada porta é uma obra{" "}
              <em className="italic text-[#B89F7F]">singular</em>
            </h2>
          </motion.div>
        </div>
      </section>

      {/* Service Steps */}
      <section id="experiencia" className="py-24 md:py-32 bg-white">
        <div className="container">
          <div ref={headerRef} className="mb-16 md:mb-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={headerInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="section-number">04</span>
              <div className="w-8 h-[1px] bg-[#B89F7F]" />
              <span className="label-tag">A Experiência Brasil Forte</span>
            </motion.div>

            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                animate={headerInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2rem,3.5vw,3.5rem)] font-semibold text-[#1A1A1A] leading-[1.05] max-w-xl"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Do orçamento à{" "}
                <em className="italic text-[#B89F7F]">instalação técnica</em>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={headerInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-body text-[0.88rem] font-light text-[#6B6B6B] leading-relaxed max-w-xs"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Um processo transparente e preciso, do primeiro contato até a porta instalada e funcionando perfeitamente.
              </motion.p>
            </div>
          </div>

          {/* Steps grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E8E4DF]">
            {STEPS_SERVICE.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white p-8 group hover:bg-[#F8F9FA] transition-colors duration-300"
                >
                  <div className="flex items-start justify-between mb-6">
                    <span
                      className="text-[0.6rem] font-medium tracking-[0.2em] uppercase text-[#B89F7F]"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {step.num}
                    </span>
                    <Icon
                      size={20}
                      strokeWidth={1}
                      className="text-[#B89F7F] group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  <h3
                    className="font-display text-[1.2rem] font-semibold text-[#1A1A1A] mb-3 leading-tight"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    {step.title}
                  </h3>

                  <p
                    className="font-body text-[0.8rem] font-light text-[#6B6B6B] leading-relaxed"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
            className="mt-14 flex flex-col md:flex-row items-center justify-between gap-6 p-8 border border-[#E0DDD8]"
          >
            <div>
              <p
                className="label-tag mb-2"
              >
                Pronto para começar?
              </p>
              <h3
                className="font-display text-[1.6rem] font-semibold text-[#1A1A1A]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Solicite seu orçamento sem compromisso
              </h3>
            </div>
            <button
              onClick={() => {
                const el = document.querySelector("#contato");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-bronze shrink-0 flex items-center gap-2"
            >
              Falar com Especialista
            </button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
