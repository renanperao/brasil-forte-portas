/*
 * Header — Brasil Forte Portas (Modern Tech)
 * Design: Clean, minimal header inspired by Apple/Stripe
 * Subtle border bottom, no decorative lines
 * Logo in black, navigation in gray
 * Blue CTA button
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Produtos", href: "#produtos" },
  { label: "Especificações", href: "#specs" },
  { label: "Processo", href: "#processo" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${
          scrolled ? "shadow-[0_1px_3px_rgba(0,0,0,0.08)]" : ""
        }`}
      >
        <div className="divider-subtle" />

        <div className="container">
          <div className="flex items-center justify-between h-16 md:h-14">
            {/* Logo */}
            <a
              href="#"
              className="flex flex-col leading-none"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            >
              <span
                className="text-lg font-semibold tracking-tight text-[#1D1D1D]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Brasil Forte
              </span>
              <span
                className="text-[0.65rem] font-medium tracking-[0.05em] text-[#666666] leading-none mt-0.5"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Portas Pivotantes
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-[0.85rem] font-400 text-[#666666] hover:text-[#1D1D1D] transition-colors duration-200"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* CTA + Mobile Menu */}
            <div className="flex items-center gap-3">
              <a
                href="tel:+5548999999999"
                className="hidden md:flex btn-primary text-[0.8rem] py-2 px-4"
              >
                <Phone size={14} strokeWidth={1.5} />
                Contato
              </a>

              <button
                className="md:hidden p-2 text-[#1D1D1D]"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Menu"
              >
                {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white pt-20 px-6"
          >
            <div className="divider-subtle mb-8" />
            <nav className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.25 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-2xl font-semibold text-[#1D1D1D] hover:text-[#0066FF] transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>
            <div className="mt-10">
              <a
                href="tel:+5548999999999"
                className="btn-primary w-full justify-center"
                onClick={() => setMenuOpen(false)}
              >
                <Phone size={14} strokeWidth={1.5} />
                Contato
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
