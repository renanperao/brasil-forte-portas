/*
 * ContactFooter — Brasil Forte Portas (Modern Tech)
 * Design: Clean contact section + minimal footer
 * Blue accents, no gold, tech-forward
 */

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";

export default function ContactFooter() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-60px" });
  const [formState, setFormState] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Contact Section */}
      <section id="contato" className="py-20 md:py-28 bg-white">
        <div className="container">
          <div ref={sectionRef} className="mb-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4 }}
              className="label-section mb-4"
            >
              Contato
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2rem,3.5vw,3.5rem)] font-semibold text-[#1D1D1D] leading-[1.1] max-w-xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Vamos conversar sobre seu projeto.
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left — Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col gap-8"
            >
              <p
                className="text-[0.95rem] font-400 text-[#666666] leading-relaxed max-w-sm"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Entre em contato conosco para conhecer nossos modelos, tirar dúvidas técnicas ou solicitar um orçamento sem compromisso.
              </p>

              <div className="flex flex-col gap-6">
                {[
                  { icon: Phone, label: "Telefone", value: "(48) 99999-9999", href: "tel:+5548999999999" },
                  { icon: Mail, label: "E-mail", value: "contato@brasilforteportas.com.br", href: "mailto:contato@brasilforteportas.com.br" },
                  { icon: MapPin, label: "Endereço", value: "Biguaçu, Santa Catarina", href: "#" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => item.href === "#" && e.preventDefault()}
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center shrink-0 group-hover:bg-[#0066FF]/10 transition-colors">
                        <Icon size={16} strokeWidth={1.5} className="text-[#0066FF]" />
                      </div>
                      <div>
                        <p
                          className="text-[0.75rem] font-600 tracking-[0.05em] uppercase text-[#666666] mb-1"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          {item.label}
                        </p>
                        <p
                          className="text-[0.9rem] font-400 text-[#1D1D1D] group-hover:text-[#0066FF] transition-colors"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          {item.value}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Hours */}
              <div className="border-t border-[#E5E5E5] pt-6">
                <p
                  className="text-[0.75rem] font-600 tracking-[0.05em] uppercase text-[#666666] mb-3"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Horário de Atendimento
                </p>
                <div className="flex flex-col gap-2">
                  {[
                    { day: "Segunda a Sexta", time: "08h00 – 18h00" },
                    { day: "Sábado", time: "08h00 – 12h00" },
                  ].map((h) => (
                    <div key={h.day} className="flex justify-between">
                      <span
                        className="text-[0.85rem] font-400 text-[#666666]"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {h.day}
                      </span>
                      <span
                        className="text-[0.85rem] font-500 text-[#1D1D1D]"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right — Form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full gap-4 py-16 text-center"
                >
                  <CheckCircle size={40} strokeWidth={1.5} className="text-[#0066FF]" />
                  <h3
                    className="text-2xl font-semibold text-[#1D1D1D]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Mensagem enviada!
                  </h3>
                  <p
                    className="text-[0.9rem] font-400 text-[#666666] max-w-xs"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Obrigado. Nossa equipe entrará em contato em até 24 horas.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label
                        className="text-[0.75rem] font-600 tracking-[0.05em] uppercase text-[#666666]"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        Nome *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                        className="border border-[#E5E5E5] bg-white px-4 py-3 text-[0.9rem] font-400 text-[#1D1D1D] outline-none focus:border-[#0066FF] focus:shadow-[0_0_0_3px_rgba(0,102,255,0.1)] transition-all rounded-lg placeholder:text-[#999999]"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                        placeholder="Seu nome"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label
                        className="text-[0.75rem] font-600 tracking-[0.05em] uppercase text-[#666666]"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) => setFormState((s) => ({ ...s, phone: e.target.value }))}
                        className="border border-[#E5E5E5] bg-white px-4 py-3 text-[0.9rem] font-400 text-[#1D1D1D] outline-none focus:border-[#0066FF] focus:shadow-[0_0_0_3px_rgba(0,102,255,0.1)] transition-all rounded-lg placeholder:text-[#999999]"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                        placeholder="(48) 99999-9999"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      className="text-[0.75rem] font-600 tracking-[0.05em] uppercase text-[#666666]"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      E-mail
                    </label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                      className="border border-[#E5E5E5] bg-white px-4 py-3 text-[0.9rem] font-400 text-[#1D1D1D] outline-none focus:border-[#0066FF] focus:shadow-[0_0_0_3px_rgba(0,102,255,0.1)] transition-all rounded-lg placeholder:text-[#999999]"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                      placeholder="seu@email.com.br"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      className="text-[0.75rem] font-600 tracking-[0.05em] uppercase text-[#666666]"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      Mensagem
                    </label>
                    <textarea
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                      className="border border-[#E5E5E5] bg-white px-4 py-3 text-[0.9rem] font-400 text-[#1D1D1D] outline-none focus:border-[#0066FF] focus:shadow-[0_0_0_3px_rgba(0,102,255,0.1)] transition-all resize-none rounded-lg placeholder:text-[#999999]"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                      placeholder="Descreva seu projeto..."
                    />
                  </div>

                  <button type="submit" className="btn-primary flex items-center justify-center gap-2 mt-2">
                    <Send size={14} strokeWidth={1.5} />
                    Enviar Mensagem
                  </button>

                  <p
                    className="text-[0.75rem] font-400 text-[#999999] text-center"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Respondemos em até 24 horas.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1D1D1D] py-10">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div
                className="text-lg font-semibold text-white leading-none mb-1"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Brasil Forte
              </div>
              <div
                className="text-[0.7rem] font-500 tracking-[0.05em] uppercase text-[#666666]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Portas Pivotantes
              </div>
            </div>

            <div className="flex flex-wrap gap-6">
              {[
                { label: "Produtos", href: "#produtos" },
                { label: "Especificações", href: "#specs" },
                { label: "Processo", href: "#processo" },
                { label: "Contato", href: "#contato" },
              ].map((link) => (
                <button
                  key={link.href}
                  onClick={() => {
                    const el = document.querySelector(link.href);
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-[0.8rem] font-400 text-white/50 hover:text-[#0066FF] transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p
              className="text-[0.75rem] font-400 text-white/30"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              © {new Date().getFullYear()} Brasil Forte Portas. Biguaçu, SC.
            </p>
            <p
              className="text-[0.75rem] font-400 text-white/20"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Arquitetura em movimento.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
