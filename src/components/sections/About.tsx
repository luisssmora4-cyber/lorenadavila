import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Images } from "lucide-react";
import { DiaTextReveal } from "@/components/ui/DiaTextReveal";
import { ClientsMarquee } from "@/components/ui/ClientsMarquee";
import { ABOUT_SEGMENTS } from "@/data/lorena";
import { useInView } from "@/hooks/useInView";

const DIA_ROSE_COLORS = ["#f6e0e2", "#f48fb1", "#e87ea1", "#ffe4ec", "#c94e7c"];

interface AboutProps {
  onOpenPortfolio: () => void;
}

/**
 * 2 · Quién soy (`#quien-soy`):
 * Exactamente igual a la sección Quiénes somos de RangoT4:
 * - Efecto DiaTextReveal cromático rápido y fluido sobre la biografía real de Lorena.
 * - Botón oscuro con aro líquido rosado ("Ver mi portafolio") que abre el collage de fotos.
 * - Cinta ClientsMarquee monocroma de marcas en la base (nítida al centro, se pausa y agranda al hover).
 */
export function About({ onOpenPortfolio }: AboutProps) {
  const [ref, seen] = useInView<HTMLElement>(0.2);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!seen) return;
    const id = window.setTimeout(() => setDone(true), 780);
    return () => window.clearTimeout(id);
  }, [seen]);

  return (
    <section
      ref={ref}
      id="quien-soy"
      data-tone="dark"
      aria-label="Quién soy"
      className="relative z-10 flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#3F3734] text-[#F6E0E2]"
    >
      {/* Velo suave superior y halo cálido editorial */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/15 via-black/4 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 52% at 50% 42%, rgba(246, 224, 226, 0.08), transparent 72%)",
        }}
      />

      {/* Bloque central de biografía + botón Ver mi portafolio */}
      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 pb-4 pt-22 text-center sm:px-8 sm:pt-24">
        <motion.h2
          initial={{ opacity: 0.15, filter: "blur(8px)", y: 10 }}
          animate={seen ? { opacity: 1, filter: "blur(0px)", y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="px-1 py-2 text-balance text-[clamp(1.36rem,3.25vw,2.85rem)] leading-[1.16] tracking-[-0.026em] sm:px-3"
        >
          {ABOUT_SEGMENTS.map((seg, i) => (
            <DiaTextReveal
              key={i}
              text={seg.text}
              colors={DIA_ROSE_COLORS}
              textColor={seg.bold ? "#F8E5E7" : "#DECBC9"}
              duration={0.55}
              delay={i * 0.06}
              start={seen}
              className={seg.bold ? "font-bold" : "font-normal"}
              onComplete={i === ABOUT_SEGMENTS.length - 1 ? () => setDone(true) : undefined}
            />
          ))}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={done ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
          style={{ pointerEvents: done ? "auto" : "none" }}
        >
          <button
            type="button"
            onClick={onOpenPortfolio}
            className="lorena-metal-pill cursor-pointer border-0 focus:outline-none"
          >
            <span className="lorena-metal-pill-inner inline-flex items-center gap-2.5 px-7 py-3.5 text-[15px] font-semibold tracking-[-0.01em] sm:px-9 sm:py-4 sm:text-base">
              <Images className="size-4 text-[#f48fb1]" />
              <span>Ver mi portafolio</span>
            </span>
          </button>
        </motion.div>
      </div>

      {/* Cinta inferior de logos (exacta a ClientsMarquee de RangoT4) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={seen ? { opacity: 1 } : {}}
        transition={{ duration: 0.75, delay: 0.16 }}
        className="relative mx-auto mb-5 w-full max-w-6xl px-4 sm:px-6"
      >
        <p className="mb-2.5 text-center text-[11px] font-medium uppercase tracking-[0.3em] text-[#F6E0E2]/55">
          Marcas con las que he colaborado
        </p>
        <ClientsMarquee />
      </motion.div>
    </section>
  );
}
