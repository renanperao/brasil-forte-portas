/*
 * FeaturedCollection — Brasil Forte Portas (Modern Tech)
 * Design: Clean product grid, minimal cards
 * Focus on product clarity, technical specs
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { PRODUCTS } from "@/lib/products";

function ProductCard({ product, index }: { product: typeof PRODUCTS[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col border border-[#E5E5E5] rounded-lg overflow-hidden hover:border-[#001A4D]/30 hover:shadow-[0_4px_12px_rgba(0,26,77,0.08)] transition-all duration-300"
    >
      {/* Image container */}
      <div className="relative overflow-hidden bg-[#F5F5F5] aspect-[3/4]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>

      {/* Product info */}
      <div className="p-5 flex flex-col flex-grow">
        <h3
          className="text-lg font-semibold text-[#1D1D1D] mb-2"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {product.name}
        </h3>

        <p
          className="text-[0.85rem] font-400 text-[#666666] mb-3"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {product.specifications.material}
        </p>

        {/* Specs */}
        <div className="flex flex-col gap-2 mb-4 flex-grow">
          {[
            `Altura: ${product.specifications.height}`,
            `Largura padrão: ${product.specifications.defaultWidth}`,
            product.context.environment ? `Ideal para: ${product.context.environment}` : null,
          ]
            .filter(Boolean)
            .map((spec, i) => (
              <div key={i} className="flex items-center gap-2">
                <Check size={14} strokeWidth={2} className="text-[#001A4D] shrink-0" />
                <span
                  className="text-[0.8rem] font-400 text-[#666666]"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {spec}
                </span>
              </div>
            ))}
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-[#E5E5E5]">
          <span
            className="text-[0.9rem] font-600 text-[#1D1D1D]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            A partir de R$ {product.basePrice.toLocaleString("pt-BR")}
          </span>
          <a
            href={`/produto?id=${product.id}`}
            className="text-[#001A4D] hover:text-[#001A4D]/70 transition-colors flex items-center gap-1"
          >
            <span
              className="text-[0.8rem] font-500"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Configurar
            </span>
            <ArrowRight size={14} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedCollection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section id="produtos" className="py-20 md:py-28 bg-white">
      <div className="container">
        {/* Section header */}
        <div ref={headerRef} className="mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="label-section mb-4"
          >
            Produtos
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(2rem,3.5vw,3.5rem)] font-semibold text-[#1D1D1D] leading-[1.1] max-w-2xl"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Modelos em tamanho padrão, pronta entrega.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[0.95rem] font-400 text-[#666666] leading-relaxed max-w-md mt-4"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Portas pivotantes fabricadas em Biguaçu com especificações técnicas precisas. Todos os modelos estão disponíveis para entrega imediata.
          </motion.p>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
