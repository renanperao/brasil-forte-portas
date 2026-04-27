/*
 * AtelieConfigurator — Brasil Forte Portas
 * Design: Split-screen 45/55 configurator embedded in page
 * Left: HD showcase that changes with selections (cross-fade 0.35s)
 * Right: Linear visual flow — Modelo > Acabamento > Ferragens > Medidas
 * Visual cards with 1px borders for selection
 * Bronze animated border on selected card
 */

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, ChevronRight } from "lucide-react";

// Image URLs for each model
const MODEL_IMAGES: Record<string, string> = {
  imperial: "https://d2xsxph8kpxj0f.cloudfront.net/310519663604854730/NyA7gpxQdEDkPN23zQCiSm/door-imperial-L6RP38B8BoQsiNDgU4CzaW.webp",
  slim: "https://d2xsxph8kpxj0f.cloudfront.net/310519663604854730/NyA7gpxQdEDkPN23zQCiSm/door-slim-laca-NLJUtG3ydUDevnC9TGMFr4.webp",
  vidro: "https://d2xsxph8kpxj0f.cloudfront.net/310519663604854730/NyA7gpxQdEDkPN23zQCiSm/door-glass-7WFhHYzLoDeexmKynZDapq.webp",
};

const MODELS = [
  { id: "imperial", label: "Pivotante Imperial", desc: "Madeira maciça, painel geométrico", badge: "Premium" },
  { id: "slim", label: "Slim Laca", desc: "Perfil ultrafino, acabamento liso", badge: "Minimalista" },
  { id: "vidro", label: "Vidro Fumê", desc: "Estrutura metálica, vidro temperado", badge: "Contemporânea" },
];

const FINISHES = [
  { id: "carvalho-escuro", label: "Carvalho Escuro", color: "#3D2B1F" },
  { id: "laca-branca", label: "Laca Branca", color: "#F5F3F0" },
  { id: "laca-preta", label: "Laca Preta", color: "#1A1A1A" },
  { id: "nogueira", label: "Nogueira Natural", color: "#6B4226" },
  { id: "cinza-cimento", label: "Cinza Cimento", color: "#8A8A8A" },
  { id: "bronze", label: "Bronze Escovado", color: "#B89F7F" },
];

const HARDWARE = [
  { id: "bronze-escovado", label: "Bronze Escovado", icon: "●" },
  { id: "preto-fosco", label: "Preto Fosco", icon: "●" },
  { id: "inox-polido", label: "Inox Polido", icon: "●" },
  { id: "dourado", label: "Dourado Acetinado", icon: "●" },
];

const MEASURES = [
  { id: "standard", label: "Padrão", desc: "Até 2,40m × 0,90m" },
  { id: "alto", label: "Alto Padrão", desc: "Até 2,80m × 1,10m" },
  { id: "monumental", label: "Monumental", desc: "Até 3,20m × 1,40m" },
  { id: "custom", label: "Medida Especial", desc: "Qualquer dimensão" },
];

type Step = "modelo" | "acabamento" | "ferragens" | "medidas";
const STEPS: { id: Step; label: string; num: string }[] = [
  { id: "modelo", label: "Modelo", num: "01" },
  { id: "acabamento", label: "Acabamento", num: "02" },
  { id: "ferragens", label: "Ferragens", num: "03" },
  { id: "medidas", label: "Medidas", num: "04" },
];

export default function AtelieConfigurator() {
  const [activeStep, setActiveStep] = useState<Step>("modelo");
  const [selections, setSelections] = useState({
    modelo: "imperial",
    acabamento: "carvalho-escuro",
    ferragens: "bronze-escovado",
    medidas: "standard",
  });
  const [prevImage, setPrevImage] = useState(MODEL_IMAGES["imperial"]);
  const [currentImage, setCurrentImage] = useState(MODEL_IMAGES["imperial"]);
  const [imageKey, setImageKey] = useState(0);

  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const handleModelSelect = (id: string) => {
    if (selections.modelo !== id) {
      setPrevImage(currentImage);
      setCurrentImage(MODEL_IMAGES[id] || MODEL_IMAGES["imperial"]);
      setImageKey((k) => k + 1);
    }
    setSelections((s) => ({ ...s, modelo: id }));
  };

  const stepIndex = STEPS.findIndex((s) => s.id === activeStep);
  const isComplete = (step: Step) => {
    const idx = STEPS.findIndex((s) => s.id === step);
    return idx < stepIndex;
  };

  const handleNext = () => {
    const idx = STEPS.findIndex((s) => s.id === activeStep);
    if (idx < STEPS.length - 1) setActiveStep(STEPS[idx + 1].id);
  };

  return (
    <section id="atelie" className="py-24 md:py-32 bg-[#F8F9FA]">
      <div className="container">
        {/* Section header */}
        <div ref={sectionRef} className="mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="section-number">03</span>
            <div className="w-8 h-[1px] bg-[#B89F7F]" />
            <span className="label-tag">O Ateliê de Customização</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2rem,3.5vw,3.5rem)] font-semibold text-[#1A1A1A] leading-[1.05] max-w-2xl"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Crie a porta que{" "}
            <em className="italic text-[#B89F7F]">você imaginou</em>
          </motion.h2>
        </div>

        {/* Split Screen Configurator */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col lg:flex-row gap-0 border border-[#E0DDD8] bg-white overflow-hidden"
        >
          {/* LEFT — Showcase */}
          <div className="relative lg:w-[45%] bg-[#F0EDE8] overflow-hidden" style={{ minHeight: "520px" }}>
            <AnimatePresence mode="wait">
              <motion.img
                key={imageKey}
                src={currentImage}
                alt="Configuração atual da porta"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.01 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="w-full h-full object-cover absolute inset-0"
                style={{ minHeight: "520px" }}
              />
            </AnimatePresence>

            {/* Overlay info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1A1A1A]/60 to-transparent p-6">
              <div className="flex items-end justify-between">
                <div>
                  <p
                    className="text-white/60 text-[0.6rem] font-medium tracking-[0.16em] uppercase mb-1"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Configuração Atual
                  </p>
                  <p
                    className="text-white font-display text-xl font-semibold"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    {MODELS.find((m) => m.id === selections.modelo)?.label}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className="text-[#B89F7F] text-[0.65rem] font-medium tracking-[0.1em] uppercase"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Sob Consulta
                  </p>
                </div>
              </div>
            </div>

            {/* Step progress indicator */}
            <div className="absolute top-4 left-4 flex gap-1.5">
              {STEPS.map((step, i) => (
                <div
                  key={step.id}
                  className={`h-[3px] w-8 transition-all duration-300 ${
                    i <= stepIndex ? "bg-[#B89F7F]" : "bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* DIVIDER */}
          <div className="hidden lg:block w-[1px] bg-[#B89F7F]/20" />

          {/* RIGHT — Configuration Panel */}
          <div className="lg:w-[55%] flex flex-col">
            {/* Step tabs */}
            <div className="flex border-b border-[#E0DDD8]">
              {STEPS.map((step, i) => (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`flex-1 flex flex-col items-center py-4 px-2 transition-all duration-200 relative ${
                    activeStep === step.id
                      ? "text-[#1A1A1A]"
                      : isComplete(step.id)
                      ? "text-[#B89F7F]"
                      : "text-[#9B9B9B]"
                  }`}
                >
                  {activeStep === step.id && (
                    <motion.div
                      layoutId="step-indicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B89F7F]"
                    />
                  )}
                  <span
                    className="text-[0.55rem] font-medium tracking-[0.16em] uppercase mb-0.5"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {step.num}
                  </span>
                  <span
                    className="text-[0.72rem] font-medium"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {step.label}
                  </span>
                  {isComplete(step.id) && (
                    <Check size={10} className="absolute top-3 right-3 text-[#B89F7F]" strokeWidth={2.5} />
                  )}
                </button>
              ))}
            </div>

            {/* Step content */}
            <div className="flex-1 p-6 md:p-8 overflow-y-auto" style={{ maxHeight: "420px" }}>
              <AnimatePresence mode="wait">
                {/* MODELO */}
                {activeStep === "modelo" && (
                  <motion.div
                    key="modelo"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p
                      className="text-[0.72rem] font-light text-[#6B6B6B] mb-5 leading-relaxed"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Escolha a linha que melhor se adapta à sua arquitetura.
                    </p>
                    <div className="flex flex-col gap-3">
                      {MODELS.map((model) => (
                        <button
                          key={model.id}
                          onClick={() => handleModelSelect(model.id)}
                          className={`flex items-center justify-between p-4 border transition-all duration-200 text-left ${
                            selections.modelo === model.id
                              ? "border-[#B89F7F] bg-[#B89F7F]/5"
                              : "border-[#E0DDD8] hover:border-[#B89F7F]/50 bg-white"
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-2 mb-0.5">
                              <span
                                className="font-display text-[1.05rem] font-semibold text-[#1A1A1A]"
                                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                              >
                                {model.label}
                              </span>
                              <span
                                className="text-[0.55rem] font-medium tracking-[0.12em] uppercase text-[#B89F7F] border border-[#B89F7F]/40 px-1.5 py-0.5"
                                style={{ fontFamily: "'DM Sans', sans-serif" }}
                              >
                                {model.badge}
                              </span>
                            </div>
                            <p
                              className="text-[0.72rem] font-light text-[#6B6B6B]"
                              style={{ fontFamily: "'DM Sans', sans-serif" }}
                            >
                              {model.desc}
                            </p>
                          </div>
                          {selections.modelo === model.id && (
                            <Check size={16} className="text-[#B89F7F] shrink-0" strokeWidth={2} />
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* ACABAMENTO */}
                {activeStep === "acabamento" && (
                  <motion.div
                    key="acabamento"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p
                      className="text-[0.72rem] font-light text-[#6B6B6B] mb-5 leading-relaxed"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Selecione a cor e o acabamento superficial da sua porta.
                    </p>
                    <div className="grid grid-cols-3 gap-3">
                      {FINISHES.map((finish) => (
                        <button
                          key={finish.id}
                          onClick={() => setSelections((s) => ({ ...s, acabamento: finish.id }))}
                          className={`flex flex-col items-center gap-2 p-3 border transition-all duration-200 ${
                            selections.acabamento === finish.id
                              ? "border-[#B89F7F]"
                              : "border-[#E0DDD8] hover:border-[#B89F7F]/50"
                          }`}
                        >
                          <div
                            className="w-10 h-10 rounded-full border border-[#E0DDD8]"
                            style={{ backgroundColor: finish.color }}
                          />
                          <span
                            className="text-[0.62rem] font-medium text-[#1A1A1A] text-center leading-tight"
                            style={{ fontFamily: "'DM Sans', sans-serif" }}
                          >
                            {finish.label}
                          </span>
                          {selections.acabamento === finish.id && (
                            <Check size={10} className="text-[#B89F7F]" strokeWidth={2.5} />
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* FERRAGENS */}
                {activeStep === "ferragens" && (
                  <motion.div
                    key="ferragens"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p
                      className="text-[0.72rem] font-light text-[#6B6B6B] mb-5 leading-relaxed"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Puxadores, pivôs e fechaduras — cada ferragem é selecionada para complementar o design.
                    </p>
                    <div className="flex flex-col gap-3">
                      {HARDWARE.map((hw) => (
                        <button
                          key={hw.id}
                          onClick={() => setSelections((s) => ({ ...s, ferragens: hw.id }))}
                          className={`flex items-center justify-between p-4 border transition-all duration-200 ${
                            selections.ferragens === hw.id
                              ? "border-[#B89F7F] bg-[#B89F7F]/5"
                              : "border-[#E0DDD8] hover:border-[#B89F7F]/50"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className="w-5 h-5 rounded-full border border-[#E0DDD8]"
                              style={{
                                backgroundColor:
                                  hw.id === "bronze-escovado" ? "#B89F7F" :
                                  hw.id === "preto-fosco" ? "#1A1A1A" :
                                  hw.id === "inox-polido" ? "#C0C0C0" : "#D4AF37",
                              }}
                            />
                            <span
                              className="font-body text-[0.82rem] font-light text-[#1A1A1A]"
                              style={{ fontFamily: "'DM Sans', sans-serif" }}
                            >
                              {hw.label}
                            </span>
                          </div>
                          {selections.ferragens === hw.id && (
                            <Check size={14} className="text-[#B89F7F]" strokeWidth={2} />
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* MEDIDAS */}
                {activeStep === "medidas" && (
                  <motion.div
                    key="medidas"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p
                      className="text-[0.72rem] font-light text-[#6B6B6B] mb-5 leading-relaxed"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Todas as portas são fabricadas sob medida. Selecione a faixa ou solicite dimensões especiais.
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {MEASURES.map((measure) => (
                        <button
                          key={measure.id}
                          onClick={() => setSelections((s) => ({ ...s, medidas: measure.id }))}
                          className={`flex flex-col p-4 border transition-all duration-200 text-left ${
                            selections.medidas === measure.id
                              ? "border-[#B89F7F] bg-[#B89F7F]/5"
                              : "border-[#E0DDD8] hover:border-[#B89F7F]/50"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span
                              className="font-display text-[1rem] font-semibold text-[#1A1A1A]"
                              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                            >
                              {measure.label}
                            </span>
                            {selections.medidas === measure.id && (
                              <Check size={12} className="text-[#B89F7F]" strokeWidth={2.5} />
                            )}
                          </div>
                          <span
                            className="text-[0.68rem] font-light text-[#6B6B6B]"
                            style={{ fontFamily: "'DM Sans', sans-serif" }}
                          >
                            {measure.desc}
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer actions */}
            <div className="border-t border-[#E0DDD8] p-5 flex items-center justify-between bg-white">
              <div>
                <p
                  className="text-[0.6rem] font-medium tracking-[0.12em] uppercase text-[#6B6B6B]"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {stepIndex + 1} de {STEPS.length} etapas
                </p>
                <p
                  className="font-display text-sm font-semibold text-[#1A1A1A] mt-0.5"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {MODELS.find((m) => m.id === selections.modelo)?.label}
                </p>
              </div>
              <div className="flex gap-3">
                {stepIndex < STEPS.length - 1 ? (
                  <button onClick={handleNext} className="btn-bronze py-2.5 px-5 text-[0.68rem] flex items-center gap-1.5">
                    Próximo
                    <ChevronRight size={12} strokeWidth={2} />
                  </button>
                ) : (
                  <button
                    className="btn-bronze py-2.5 px-5 text-[0.68rem] flex items-center gap-1.5"
                    onClick={() => {
                      const el = document.querySelector("#contato");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Solicitar Orçamento
                    <ArrowRight size={12} strokeWidth={1.5} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
