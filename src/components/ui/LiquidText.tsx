import { useEffect, useId, useState } from "react";
import { motion } from "framer-motion";
import { prefersReducedMotion } from "@/hooks/useInView";

interface LiquidTextProps {
  lightPrefix: string;
  heavySuffix: string;
  trigger: boolean;
  className?: string;
}

/**
 * Liquid Text Reveal (inspirado en 21st.dev · designali-in/liquid-text):
 * Filtro SVG gooey alpha-threshold (feColorMatrix) que coalesce las letras desde
 * un estado fluido difuso hasta una nitidez editorial exacta, preservando
 * el contraste tipográfico ME (light) + TRICAS (heavy) del PDF.
 */
export function LiquidText({ lightPrefix, heavySuffix, trigger, className = "" }: LiquidTextProps) {
  const rawId = useId();
  const filterId = `liquid-threshold-${rawId.replace(/:/g, "")}`;
  const [phase, setPhase] = useState<"hidden" | "liquid" | "crisp">("hidden");

  useEffect(() => {
    if (!trigger) return;
    if (prefersReducedMotion()) {
      setPhase("crisp");
      return;
    }
    setPhase("liquid");
    const t = window.setTimeout(() => setPhase("crisp"), 1150);
    return () => window.clearTimeout(t);
  }, [trigger]);

  const useGooey = phase === "liquid";

  return (
    <div className={`relative select-none ${className}`}>
      {/* SVG Gooey Alpha Threshold Filter (técnica core de designali-in/liquid-text) */}
      <svg aria-hidden className="pointer-events-none absolute h-0 w-0" focusable="false">
        <defs>
          <filter id={filterId} x="-10%" y="-20%" width="120%" height="140%">
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                      0 0 0 240 -105"
            />
          </filter>
        </defs>
      </svg>

      <div style={useGooey ? { filter: `url(#${filterId})` } : undefined}>
        <motion.h2
          initial={{ opacity: 0, filter: "blur(18px)", letterSpacing: "0.09em", scale: 0.96 }}
          animate={
            trigger
              ? {
                  opacity: 1,
                  filter: "blur(0px)",
                  letterSpacing: "-0.04em",
                  scale: 1,
                }
              : {}
          }
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="m-0 leading-[0.86] text-white"
        >
          <span className="font-extralight">{lightPrefix}</span>
          <span className="font-black">{heavySuffix}</span>
        </motion.h2>
      </div>
    </div>
  );
}
