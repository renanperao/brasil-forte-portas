/*
 * ProcessSection — Brasil Forte Portas
 * Design: Clean process flow, 4 simple steps
 * Inspired by Stripe and Apple checkout flows
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageSquare, Truck, Wrench, CheckCircle2 } from "lucide-react";

const PROCESS_STEPS = [
  {
    num: "01",
    icon: MessageSquare,
    title: "Consulta",
    desc: "Entre em contato e descreva seu projeto. Nossa equipe avalia e apresenta a melhor solução.",
  },
  {
    num: "02",
    icon: Truck,
    title: "Entrega",
    desc: "Porta fabricada e entregue em 7-10 dias úteis. Embalagem segura e transporte especializado.",
  },
  {
    num: "03",
    icon: Wrench,
    title: "Instalação",
    desc: "Equipe técnica instala, alinha e testa o sistema. Você recebe pronto para usar.",
  },
  {
    num: "04",
    icon: CheckCircle2,
    title: "Garantia",
    desc: "2 anos de garantia total. Suporte técnico dedicado e revisão aos 6 meses.",
  },
];

export default function ProcessSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="processo" className="py-20 md:py-28 bg-white">
      <div className="container">
        {/* Header */}
        <div ref={ref} className="mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="label-section mb-4"
          >
            Processo
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(2rem,3.5vw,3.5rem)] font-semibold text-[#1D1D1D] leading-[1.1] max-w-2xl"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Simples, rápido e transparente.
          </motion.h2>
        </div>

        {/* Process flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-[#E5E5E5] rounded-lg overflow-hidden">
          {PROCESS_STEPS.map((step, i) => {
            const Icon = step.icon;
            const isLast = i === PROCESS_STEPS.length - 1;

            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`p-6 flex flex-col gap-4 bg-white relative ${
                  !isLast ? "border-r border-b md:border-b-0 lg:border-r" : "border-b md:border-b-0"
                } ${i % 2 === 1 && i < 2 ? "md:border-r-0" : ""}`}
              >
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 rounded-full bg-[#F5F5F5] flex items-center justify-center">
                    <Icon size={18} strokeWidth={1.5} className="text-[#0066FF]" />
                  </div>
                  <span
                    className="text-sm font-600 text-[#0066FF]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {step.num}
                  </span>
                </div>

                <div>
                  <h3
                    className="text-lg font-semibold text-[#1D1D1D] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-[0.85rem] font-400 text-[#666666] leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {step.desc}
                  </p>
                </div>

                {/* Arrow connector */}
                {!isLast && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white border border-[#E5E5E5] rounded-full flex items-center justify-center z-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0066FF]" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mt-12 text-center"
        >
          <p
            className="text-[0.95rem] font-400 text-[#666666] mb-6"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Pronto para começar? Escolha um modelo acima e entre em contato conosco.
          </p>
          <button
            onClick={() => {
              const el = document.querySelector("#contato");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-primary"
          >
            Solicitar Orçamento
          </button>
        </motion.div>
      </div>
    </section>
  );
}
