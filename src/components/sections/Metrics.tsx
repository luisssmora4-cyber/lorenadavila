import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Globe, Instagram, Sparkles, TrendingUp, Users } from "lucide-react";
import { LiquidText } from "@/components/ui/LiquidText";
import { METRICS } from "@/data/lorena";
import { prefersReducedMotion, useInView } from "@/hooks/useInView";

interface CountUpProps {
  target: number;
  decimals?: number;
  suffix?: string;
  start: boolean;
  durationMs?: number;
}

/** Contador animado fluido desde 0 hasta el número objetivo con tabular-nums. */
function CountUp({ target, decimals = 0, suffix = "", start, durationMs = 1350 }: CountUpProps) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (prefersReducedMotion()) {
      setVal(target);
      return;
    }

    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setVal(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, durationMs]);

  return (
    <span className="tabular-nums">
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/**
 * 5 · Métricas (`#metricas`):
 * - Fondo marrón espresso `#3F3734` fiel al PDF P05.
 * - Título "MÉTRICAS" (con acento corregido) animado con LiquidText (designali-in/liquid-text).
 * - Líneas rosadas (#F6E0E2): horizontal de izquierda a derecha, vertical de arriba hacia abajo
 *   partiendo desde su origen exacto.
 * - Izquierda: Seguidores arriba (11.2K IG + TikTok 19.4K) y mayor visualización abajo (1.1M+ 30 días).
 * - Derecha: Estadísticas positivas verificadas con contadores desde 0 y barras animadas desde 0%.
 */
export function Metrics() {
  const [ref, seen] = useInView<HTMLElement>(0.18);

  return (
    <section
      ref={ref}
      id="metricas"
      data-tone="dark"
      aria-label="Métricas de alcance"
      className="relative z-10 flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#3F3734] px-5 pb-14 pt-22 text-white sm:px-9 sm:pt-24 lg:px-14"
    >
      {/* Brillo radial cálido sutil */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 50% at 24% 62%, rgba(246, 224, 226, 0.08), transparent 72%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-[1480px] flex-col">
        {/* Título monumental MÉTRICAS con efecto LiquidText */}
        <LiquidText
          lightPrefix="MÉ"
          heavySuffix="TRICAS"
          trigger={seen}
          className="text-[clamp(3.3rem,12.8vw,11.8rem)]"
        />

        {/* Línea rosada horizontal: aparece de izquierda a derecha */}
        <div className="relative mt-4 h-[4px] w-full overflow-hidden rounded-full bg-white/8 sm:mt-5">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={seen ? { scaleX: 1 } : {}}
            transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full origin-left bg-[#F6E0E2]"
          />
        </div>

        {/* Cuerpo dividido por la línea vertical rosada (animada de arriba hacia abajo) */}
        <div className="relative grid grid-cols-1 gap-10 pt-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] lg:gap-0 lg:pt-0">
          {/* Línea vertical rosada en escritorio: parte desde la línea horizontal hacia abajo */}
          <motion.div
            aria-hidden
            initial={{ scaleY: 0 }}
            animate={seen ? { scaleY: 1 } : {}}
            transition={{ duration: 0.95, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute bottom-0 left-[43.2%] top-0 hidden w-[4px] origin-top rounded-full bg-[#F6E0E2] lg:block"
          />

          {/* COLUMNA IZQUIERDA: Seguidores arriba + Mayor visualización abajo */}
          <div className="flex flex-col justify-between gap-9 lg:py-9 lg:pr-12">
            {/* Bloque 1: Número de seguidores */}
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#F6E0E2]">
                <Instagram className="size-4 text-[#f48fb1]" />
                <span>Instagram · {METRICS.instagram.handle}</span>
              </div>

              <div className="mt-2 text-[clamp(4.4rem,10.5vw,8.6rem)] font-black leading-[0.88] tracking-[-0.045em] text-white">
                <CountUp
                  target={METRICS.instagram.followersValue}
                  decimals={1}
                  suffix={METRICS.instagram.followersSuffix}
                  start={seen}
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F6E0E2]/30 bg-[#F6E0E2]/12 px-3.5 py-1 text-xs font-semibold text-[#F6E0E2]">
                  <TrendingUp className="size-3.5 text-[#f48fb1]" />
                  {METRICS.instagram.growthLabel}
                </span>
                <span className="rounded-full border border-white/15 bg-white/6 px-3 py-1 text-xs font-medium text-white/80">
                  TikTok: <strong className="text-white"><CountUp target={METRICS.tiktok.followersValue} decimals={1} suffix="K" start={seen} /></strong> ·{" "}
                  <strong className="text-[#F6E0E2]"><CountUp target={METRICS.tiktok.likesValue} decimals={1} suffix="M" start={seen} /></strong> me gusta
                </span>
              </div>
            </div>

            {/* Separador sutil entre seguidores y mayor visualización */}
            <div className="h-[1px] w-full bg-gradient-to-r from-[#F6E0E2]/40 via-[#F6E0E2]/15 to-transparent" />

            {/* Bloque 2: Mayor visualización (últimos 30 días) */}
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#F6E0E2]">
                <Sparkles className="size-4 text-[#f48fb1]" />
                <span>Mayor alcance · Últimos 30 días</span>
              </div>

              <div className="mt-2 flex items-baseline gap-3">
                <span className="text-[clamp(3.6rem,8vw,6.8rem)] font-black leading-[0.9] tracking-[-0.045em] text-[#F6E0E2]">
                  <CountUp
                    target={METRICS.instagram.topViewsValue}
                    decimals={1}
                    suffix={METRICS.instagram.topViewsSuffix}
                    start={seen}
                    durationMs={1500}
                  />
                </span>
                <span className="text-sm font-semibold uppercase tracking-[0.14em] text-white/80 sm:text-base">
                  vistas
                </span>
              </div>

              <p className="mt-2 text-sm text-white/80">
                <strong className="font-semibold text-white">{METRICS.instagram.topViewsExact}</strong> ·{" "}
                {METRICS.instagram.uniqueViewers}
              </p>
              <p className="mt-1 text-xs font-medium text-[#f48fb1]">
                {METRICS.instagram.followersReachBoost}
              </p>
            </div>
          </div>

          {/* COLUMNA DERECHA: Estadísticas positivas (Género/Edad, Países, Formatos) */}
          <div className="grid grid-cols-1 gap-8 border-t border-[#F6E0E2]/30 pt-8 sm:grid-cols-2 lg:border-t-0 lg:py-9 lg:pl-12 xl:grid-cols-3 xl:gap-7">
            {/* Sub-columna 1: Audiencia & Edad */}
            <div className="flex flex-col gap-5">
              <div>
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F6E0E2]">
                  <Users className="size-4 text-[#f48fb1]" />
                  <span>Audiencia</span>
                </h3>

                {/* Barra dual género */}
                <div className="mt-3.5 rounded-2xl border border-white/10 bg-black/18 p-3.5">
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.14em] text-white/65">Mujeres</span>
                      <span className="text-2xl font-black text-[#F6E0E2]">
                        <CountUp target={72.6} decimals={1} suffix="%" start={seen} />
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[11px] uppercase tracking-[0.14em] text-white/65">Hombres</span>
                      <span className="text-lg font-bold text-white/85">
                        <CountUp target={27.4} decimals={1} suffix="%" start={seen} />
                      </span>
                    </div>
                  </div>
                  <div className="mt-2.5 flex h-2.5 w-full overflow-hidden rounded-full bg-white/12">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={seen ? { width: "72.6%" } : {}}
                      transition={{ duration: 1.15, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-[#f48fb1] to-[#F6E0E2]"
                    />
                  </div>
                </div>
              </div>

              {/* Edades */}
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">Rango de edad</h4>
                <div className="mt-3 space-y-2.5">
                  {METRICS.ages.map((age, idx) => (
                    <div key={age.label}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-white/85">{age.label}</span>
                        <span className="font-bold text-[#F6E0E2]">
                          <CountUp target={age.pct} decimals={1} suffix="%" start={seen} durationMs={1150 + idx * 120} />
                        </span>
                      </div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/12">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={seen ? { width: `${Math.min(100, age.pct * 2.15)}%` } : {}}
                          transition={{ duration: 1.05, delay: 0.28 + idx * 0.09, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-[#e87ea1] to-[#F6E0E2]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sub-columna 2: Principales países + Idioma */}
            <div className="flex flex-col justify-between gap-5">
              <div>
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F6E0E2]">
                  <Globe className="size-4 text-[#f48fb1]" />
                  <span>Países principales</span>
                </h3>

                <div className="mt-4 space-y-3">
                  {METRICS.countries.map((c, idx) => (
                    <div key={c.label}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-white/90">{c.label}</span>
                        <span className="font-bold text-[#F6E0E2]">
                          <CountUp target={c.pct} decimals={1} suffix="%" start={seen} durationMs={1150 + idx * 100} />
                        </span>
                      </div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/12">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={seen ? { width: `${Math.min(100, c.pct * 2.1)}%` } : {}}
                          transition={{ duration: 1.05, delay: 0.32 + idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-[#f48fb1] to-[#F6E0E2]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#F6E0E2]/20 bg-[#F6E0E2]/8 px-4 py-3">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6E0E2]/75">
                  Idioma principal
                </span>
                <div className="mt-0.5 flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-white">Español</span>
                  <span className="text-xl font-black text-[#F6E0E2]">
                    <CountUp target={METRICS.languagePct} decimals={1} suffix="%" start={seen} />
                  </span>
                </div>
              </div>
            </div>

            {/* Sub-columna 3: Visualizaciones por formato */}
            <div className="flex flex-col justify-between gap-5 sm:col-span-2 xl:col-span-1">
              <div>
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F6E0E2]">
                  <TrendingUp className="size-4 text-[#f48fb1]" />
                  <span>Por formato (30 días)</span>
                </h3>

                <div className="mt-4 space-y-4">
                  {METRICS.formats.map((fmt, idx) => (
                    <div key={fmt.label} className="rounded-2xl border border-white/10 bg-black/18 p-3.5">
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                          {fmt.label}
                        </span>
                        <span className="text-xl font-black text-white">
                          <CountUp target={fmt.value} decimals={0} suffix={fmt.suffix} start={seen} durationMs={1200 + idx * 140} />
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/12">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={seen ? { width: `${fmt.pct}%` } : {}}
                          transition={{ duration: 1.1, delay: 0.36 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-[#d95f8c] via-[#f48fb1] to-[#F6E0E2]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-[#F6E0E2]/65">
                Métricas reales verificadas en Instagram Insights y TikTok · Audiencia orgánica y altamente activa en belleza, moda y bienestar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
