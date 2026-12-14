import { useState } from "react";
import { motion } from "framer-motion";
import { WHAT_I_DO } from "@/data/lorena";
import { asset } from "@/lib/utils";
import { useInView } from "@/hooks/useInView";

/**
 * 3 · Qué hago (`#que-hago`):
 * - Fiel a Media Kit Lorena.pdf P03: 4 tarjetas verticales rosadas (#F6E0E2) sobre fondo blanco limpio.
 * - Las fotografías curadas de Lorena ya están visibles en cada cuadro desde el inicio.
 * - Al pasar el cursor por encima de una foto (o tocarla en teléfono), el cuadro fotográfico
 *   desciende suavemente y revela el texto informativo concreto justo debajo del título.
 */
export function WhatIDo() {
  const [ref, seen] = useInView<HTMLElement>(0.15);
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section
      ref={ref}
      id="que-hago"
      data-tone="light"
      aria-label="Qué hago"
      className="relative z-10 flex min-h-[100svh] w-full flex-col justify-center bg-white px-4 pb-8 pt-22 text-[#1A1615] sm:px-6 sm:pt-24 lg:px-8"
    >
      <div className="mx-auto w-full max-w-[1620px]">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {WHAT_I_DO.map((item, idx) => {
            const isOpen = activeId === item.id;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                animate={seen ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.62, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setActiveId(item.id)}
                onMouseLeave={() => setActiveId((prev) => (prev === item.id ? null : prev))}
                onClick={() => setActiveId((prev) => (prev === item.id ? null : item.id))}
                className="group relative flex h-[480px] cursor-pointer flex-col overflow-hidden rounded-[26px] bg-[#F6E0E2] shadow-[0_8px_28px_rgba(63,55,52,0.06)] transition-shadow duration-300 hover:shadow-[0_18px_42px_rgba(209,86,132,0.16)] sm:h-[540px] lg:h-[min(77svh,700px)]"
              >
                {/* Cabecera superior con título y descripción que se descubre al bajar la foto */}
                <div className="relative z-10 px-5 pt-5 pb-3 sm:px-6 sm:pt-6">
                  <h2 className="m-0 text-[15px] font-bold uppercase tracking-[0.02em] text-[#1A1615] sm:text-[16px]">
                    {item.title}
                  </h2>

                  <p
                    className={`mt-2.5 text-[13px] leading-[1.45] text-[#4A3B3E] transition-all duration-400 ease-out sm:text-[13.5px] ${
                      isOpen ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Cuadro fotográfico redondeado: ya visible arriba; al hover/tap baja suavemente */}
                <div
                  className="absolute inset-x-0 bottom-0 z-20 overflow-hidden rounded-[24px] bg-[#191615] shadow-[0_-6px_20px_rgba(63,55,52,0.09)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    top: "64px",
                    transform: isOpen ? "translate3d(0, 108px, 0)" : "translate3d(0, 0, 0)",
                  }}
                >
                  <img
                    src={asset(item.image)}
                    alt={`${item.title} — Lorena Dávila`}
                    loading="lazy"
                    draggable={false}
                    style={{ objectPosition: item.objectPosition ?? "50% 20%" }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Sutil brillo editorial en el borde superior al descender */}
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-black/22 to-transparent transition-opacity duration-400 ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-4 text-center text-[11px] font-medium uppercase tracking-[0.24em] text-[#3F3734]/45">
          Pasa el cursor o toca una fotografía para ver el detalle
        </p>
      </div>
    </section>
  );
}
