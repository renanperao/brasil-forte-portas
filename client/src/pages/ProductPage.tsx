/*
 * ProductPage — Brasil Forte Portas
 * Otimizado para praticidade e clareza máxima
 * Princípio: o usuário é idiota — tudo deve ser óbvio
 */

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Check, ShoppingCart, Info } from "lucide-react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import ContactFooter from "@/components/ContactFooter";
import {
  getProductById,
  calculatePrice,
  type Product,
} from "@/lib/products";

export default function ProductPage() {
  const [, navigate] = useLocation();
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");
  const product = productId ? getProductById(productId) : null;

  const [selections, setSelections] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="container py-20 text-center">
          <h1 className="text-3xl font-semibold text-[#1D1D1D] mb-4">
            Produto não encontrado
          </h1>
          <button onClick={() => navigate("/#produtos")} className="btn-primary">
            Voltar aos Produtos
          </button>
        </div>
      </div>
    );
  }

  const finalPrice = calculatePrice(product, selections, {});

  const handleSelectOption = (optionId: string, modifierId: string) => {
    setSelections((prev) => ({
      ...prev,
      [optionId]: modifierId,
    }));
  };

  const handleAddToCart = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col font-sans">
      <Header />

      {/* Main Product Section */}
      <section className="flex-1 pt-24 pb-16">
        <div className="container max-w-6xl mx-auto px-4 md:px-8">
          {/* Back button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate("/#produtos")}
            className="group flex items-center gap-2 text-[#666666] hover:text-[#001A4D] transition-colors mb-8 w-fit"
          >
            <div className="bg-white p-2 rounded-full shadow-sm border border-[#E5E5E5] group-hover:border-[#001A4D]/30 transition-colors">
              <ArrowLeft size={16} strokeWidth={2} />
            </div>
            <span className="text-sm font-medium">Voltar aos Produtos</span>
          </motion.button>

          {/* Product Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16">
            {/* Left — Image & Specs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-6 lg:sticky lg:top-28 lg:h-fit"
            >
              <div className="relative overflow-hidden rounded-2xl bg-white shadow-sm border border-[#E5E5E5] aspect-[4/5] group">
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent z-10 pointer-events-none" />
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                />
              </div>
              
              {/* Product Specifications - Redesigned */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Material", value: product.specifications.material },
                  { label: "Altura Padrão", value: product.specifications.height },
                  { label: "Largura", value: product.specifications.defaultWidth }
                ].map((spec, idx) => (
                  <div key={idx} className="bg-white border border-[#E5E5E5] rounded-xl p-4 flex flex-col items-center justify-center text-center shadow-sm transition-colors hover:border-[#001A4D]/20">
                    <span className="text-xs font-semibold tracking-wider text-[#666666] uppercase mb-1">{spec.label}</span>
                    <span className="text-sm font-bold text-[#1D1D1D]">{spec.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — Configurator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col gap-8 pb-10"
            >
              {/* Product Title & Price */}
              <div className="flex flex-col gap-4 border-b border-[#E5E5E5] pb-8">
                <div className="inline-block px-3 py-1 bg-[#001A4D]/5 border border-[#001A4D]/10 rounded-full w-fit">
                  <span className="text-xs font-bold text-[#001A4D] uppercase tracking-widest">Configuração Personalizada</span>
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold text-[#1D1D1D] tracking-tight">
                  {product.name}
                </h1>
                
                <div className="flex flex-col gap-1 mt-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-bold text-[#001A4D] tracking-tight">
                      R$ {finalPrice.toLocaleString("pt-BR")}
                    </span>
                    <span className="text-sm font-medium text-[#666666]">
                      à vista
                    </span>
                  </div>
                  {finalPrice !== product.basePrice && (
                    <span className="text-sm text-[#666666] bg-[#F5F5F5] px-2.5 py-1 rounded-md w-fit font-medium">
                      Preço base: R$ {product.basePrice.toLocaleString("pt-BR")}
                    </span>
                  )}
                </div>
              </div>

              {/* Options Section */}
              <div className="flex flex-col gap-8">
                {product.options.map((option, index) => {
                  const selectedModifier = option.modifiers.find(
                    (m) => m.id === selections[option.id]
                  );
                  const priceChange = selectedModifier
                    ? selectedModifier.price
                    : option.modifiers[0]?.price || 0;

                  return (
                    <motion.div 
                      key={option.id} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + (index * 0.05) }}
                      className="flex flex-col gap-4"
                    >
                      {/* Label */}
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-bold text-[#1D1D1D] uppercase tracking-wider">
                          {option.name}
                        </label>
                        {priceChange !== 0 && (
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            priceChange > 0
                              ? "bg-[#F5F5F5] text-[#1D1D1D]"
                              : "bg-[#E8F5E9] text-[#1B5E20]"
                          }`}>
                            {priceChange > 0 ? "+" : "-"} R$ {Math.abs(priceChange).toLocaleString("pt-BR")}
                          </span>
                        )}
                      </div>

                      {/* Modifiers Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {option.modifiers.map((modifier) => {
                          const isSelected = selections[option.id] === modifier.id;
                          const modifierPrice = modifier.price;
                          
                          return (
                            <button
                              key={modifier.id}
                              onClick={() => handleSelectOption(option.id, modifier.id)}
                              className={`relative p-4 rounded-xl border-2 transition-all duration-200 text-left flex flex-col gap-2 ${
                                isSelected
                                  ? "border-[#001A4D] bg-[#001A4D]/[0.02] shadow-sm shadow-[#001A4D]/10"
                                  : "border-[#E5E5E5] bg-white hover:border-[#001A4D]/30 hover:bg-[#F5F5F5]/50"
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2 w-full">
                                <span className={`text-sm font-semibold transition-colors ${isSelected ? "text-[#001A4D]" : "text-[#1D1D1D]"}`}>
                                  {modifier.label}
                                </span>
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                                  isSelected ? "border-[#001A4D] bg-[#001A4D]" : "border-[#CCCCCC] bg-transparent"
                                }`}>
                                  {isSelected && <Check size={12} strokeWidth={4} className="text-white" />}
                                </div>
                              </div>
                              
                              {modifierPrice !== 0 ? (
                                <span className={`text-xs font-medium px-2 py-0.5 rounded-md w-fit ${
                                  isSelected
                                    ? "bg-[#001A4D]/10 text-[#001A4D]"
                                    : "bg-[#F5F5F5] text-[#666666]"
                                }`}>
                                  {modifierPrice > 0 ? "+" : "-"} R$ {Math.abs(modifierPrice).toLocaleString("pt-BR")}
                                </span>
                              ) : (
                                <span className="text-xs font-medium text-[#666666] px-2 py-0.5 bg-[#F5F5F5] rounded-md w-fit">
                                  Incluso
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Purchase Box */}
              <div className="bg-white border border-[#E5E5E5] rounded-2xl p-6 flex flex-col gap-6 shadow-sm mt-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold text-[#1D1D1D] uppercase tracking-wider">
                    Quantidade
                  </label>
                  <div className="flex items-center gap-4 bg-[#F5F5F5] rounded-lg p-1 border border-[#E5E5E5]">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 flex items-center justify-center rounded-md bg-white text-[#1D1D1D] shadow-sm hover:bg-[#E5E5E5] transition-colors"
                    >
                      <span className="text-lg font-medium leading-none mb-0.5">−</span>
                    </button>
                    <span className="w-6 text-center font-bold text-[#1D1D1D] text-base">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-md bg-white text-[#1D1D1D] shadow-sm hover:bg-[#E5E5E5] transition-colors"
                    >
                      <span className="text-lg font-medium leading-none mb-0.5">+</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-[#001A4D] hover:bg-[#001A4D]/90 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-3 transition-all duration-200 transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#001A4D]/20"
                  >
                    <ShoppingCart size={20} />
                    <span className="text-base tracking-wide">Adicionar ao Carrinho</span>
                  </button>
                  <button
                    onClick={() => {
                      const el = document.querySelector("#contato");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full bg-white text-[#1D1D1D] border border-[#E5E5E5] hover:border-[#1D1D1D] hover:bg-[#F5F5F5] font-semibold py-3.5 rounded-xl transition-all duration-200"
                  >
                    Solicitar Orçamento Especial
                  </button>
                </div>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center justify-center gap-2 p-3 bg-[#E8F5E9] text-[#1B5E20] border border-[#C8E6C9] rounded-xl"
                  >
                    <Check size={18} strokeWidth={3} />
                    <span className="text-sm font-bold">Adicionado com sucesso!</span>
                  </motion.div>
                )}
              </div>

              {/* Info Banner */}
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 rounded-xl flex gap-3 items-start">
                <div className="bg-white p-1.5 rounded-full shadow-sm shrink-0 border border-[#E2E8F0]">
                  <Info size={16} strokeWidth={2.5} className="text-[#001A4D]" />
                </div>
                <p className="text-sm font-medium text-[#475569] leading-relaxed">
                  <strong className="text-[#1E293B]">Dúvidas Técnicas?</strong> Fale com nossa equipe para especificações detalhadas, adequação de medidas ou agendamento de medição profissional.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <ContactFooter />
    </div>
  );
}
