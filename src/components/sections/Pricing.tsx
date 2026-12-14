import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, MessageCircle, Sparkles, X } from "lucide-react";
import { ShinyButton } from "@/components/ui/ShinyButton";
import { PricingPlanTilt } from "@/components/ui/PricingPlanTilt";
import { Typed, mdSegs } from "@/components/ui/Typed";
import { CONTACT } from "@/data/lorena";
import { asset } from "@/lib/utils";
import { useInView } from "@/hooks/useInView";

/**
 * 6 · Mis precios (`#precios`):
 * - Vista inicial fiel a Media Kit Lorena.pdf P06: fotografía de Lorena sobre estudio rosa limpia,
 *   sin mostrar precios de entrada; a la izquierda botón ShinyButton en rosado ("MIS PRECIOS")
 *   y a la derecha texto escrito estilo Mac.
 * - Al tocar "MIS PRECIOS": se revela una capa negra translúcida sobre la foto de Lorena (sigue
 *   viéndose sutilmente detrás, nunca fondo gris plano) y 3 láminas 3D PricingPlanTilt:
 *     1) Izquierda: Cotización a medida o descuento + botón directo a WhatsApp.
 *     2) Centro (destacada con haz rosado): Paquete 1 ($100) & Paquete 2 ($200) reales.
 *     3) Derecha: Paquete 3 ($300) Campaña completa real.
 *   Sin etiquetas de mensual ni anual.
 */
export function Pricing() {
  const [ref, seen] = useInView<HTMLElement>(0.22);
  const [open, setOpen] = useState(false);

  return (
    <section
      ref={ref}
      id="precios"
      data-tone={open ? "dark" : "light"}
      aria-label="Mis precios y paquetes de colaboración"
      className="relative z-10 flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#E6C2C7]"
    >
      {/* Fotografía de Lorena de fondo (siempre presente para que se siga viendo detrás de la opacidad negra) */}
      <img
        src={asset("assets/precios_bg.jpg")}
        alt="Lorena Dávila — Opciones de colaboración"
        loading="lazy"
        draggable={false}
        className={`absolute inset-0 h-full w-full object-cover object-[50%_14%] transition-transform duration-700 ease-out ${
          open ? "scale-[1.03]" : "scale-100"
        }`}
      />

      {/* Vista inicial limpia (precios ocultos hasta pulsar MIS PRECIOS) */}
      <AnimatePresence mode="wait">
        {!open ? (
          <motion.div
            key="pricing-teaser"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col justify-end px-6 pb-12 pt-24 sm:px-10 md:grid md:grid-cols-[1fr_minmax(260px,420px)_1fr] md:items-center md:justify-center md:pb-0 md:pt-0"
          >
            {/* Velo muy sutil abajo solo en móvil para legibilidad sobre la foto */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#3F3734]/75 via-[#3F3734]/25 to-transparent md:hidden"
            />

            {/* Columna izquierda: ShinyButton rosado "MIS PRECIOS" */}
            <div className="relative z-10 order-2 mt-6 flex justify-center md:order-none md:mt-0 md:justify-center">
              <ShinyButton onClick={() => setOpen(true)}>
                <Sparkles className="size-4" />
                <span>MIS PRECIOS</span>
              </ShinyButton>
            </div>

            {/* Centro despejado para el rostro de Lorena */}
            <div className="hidden md:block" aria-hidden />

            {/* Columna derecha: Texto escrito estilo Mac fiel al PDF P06 */}
            <div className="relative z-10 order-1 mx-auto max-w-[340px] text-center text-white md:order-none md:mx-0 md:max-w-[330px] md:justify-self-center md:text-[#332728]">
              <Typed
                as="p"
                start={seen}
                speed={24}
                delayMs={200}
                segments={mdSegs(
                  "**Conoce las opciones de colaboración y elige** la que mejor **se adapte a tu marca y a tu campaña.**",
                )}
                boldClass="font-bold"
                lightClass="font-normal"
                className="text-[clamp(1.08rem,1.65vw,1.38rem)] leading-[1.34] tracking-[-0.015em] drop-shadow-[0_1px_8px_rgba(0,0,0,0.28)] md:drop-shadow-none"
              />
            </div>
          </motion.div>
        ) : (
          /* Capa negra translúcida sobre la foto de Lorena + 3 tarjetas 3D PricingPlanTilt */
          <motion.div
            key="pricing-cards"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="relative z-20 flex min-h-[100svh] w-full flex-col justify-center bg-black/68 px-4 pb-12 pt-24 backdrop-blur-[4px] sm:px-8 sm:pt-24 lg:px-12"
          >
            <div className="mx-auto w-full max-w-[1260px]">
              {/* Cabecera del panel de tarifas */}
              <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f48fb1]/45 bg-[#f48fb1]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F6E0E2]">
                    <Sparkles className="size-3.5 text-[#f48fb1]" />
                    <span>Tarifario oficial · Campañas 2027</span>
                  </span>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Opciones de colaboración
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Ocultar precios"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md transition hover:border-[#f48fb1] hover:bg-[#f48fb1]/25"
                >
                  <span>Ocultar precios</span>
                  <X className="size-4" />
                </button>
              </div>

              {/* 3 Láminas PricingPlanTilt */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
                {/* LÁMINA IZQUIERDA: Cotización personalizada / Descuento + WhatsApp directo */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <PricingPlanTilt>
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#F6E0E2]/30 bg-[#F6E0E2]/12 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F6E0E2]">
                      Atención personalizada
                    </span>

                    <h3 className="mt-4 text-2xl font-bold tracking-tight text-white">
                      Cotiza conmigo o solicita un descuento
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#F6E0E2]/82">
                      ¿Tienes una campaña especial, lanzamiento de producto o deseas un descuento por varios contenidos?{" "}
                      <strong className="font-semibold text-white">Escríbeme al privado</strong> y diseñamos una
                      propuesta hecha a la medida de tu marca.
                    </p>

                    <ul className="mt-6 space-y-2.5 text-sm text-white/88">
                      {[
                        "Propuestas a medida según tu objetivo",
                        "Descuentos especiales por volumen o embajaduría",
                        "Asesoría creativa y respuesta directa",
                        "Contenido UGC, Reels, Historias y sesiones",
                      ].map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#f48fb1]/20 text-[#f48fb1]">
                            <Check className="size-3" strokeWidth={2.8} />
                          </span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-7">
                      <a
                        href={CONTACT.whatsappUrl(
                          "Hola Lorena, vi tu Media Kit 2027 y me gustaría cotizar una colaboración especial / consultar por un descuento para mi marca.",
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lorena-shiny-btn flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold text-white"
                      >
                        <MessageCircle className="size-4" />
                        <span>Escribirme por WhatsApp</span>
                        <ArrowUpRight className="size-4" />
                      </a>
                    </div>
                  </PricingPlanTilt>
                </motion.div>

                {/* LÁMINA DEL MEDIO (DESTACADA): Precios reales — Paquete 1 ($100) y Paquete 2 ($200) */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                >
                  <PricingPlanTilt featured>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#f48fb1] to-[#d95f8c] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-sm">
                        <Sparkles className="size-3" />
                        <span>Más solicitados</span>
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F6E0E2]/70">
                        Por campaña
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-bold tracking-tight text-white">
                      Paquetes Esenciales
                    </h3>

                    {/* Dos paquetes reales con precios verificados de PRECIOS.png */}
                    <div className="mt-4 space-y-3">
                      <div className="rounded-2xl border border-[#F6E0E2]/25 bg-white/7 p-4">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F6E0E2]">
                            Paquete 1
                          </span>
                          <span className="text-3xl font-black tracking-tight text-white">
                            $100 <span className="text-xs font-semibold text-[#F6E0E2]/80">USD</span>
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-medium text-white/90">
                          1 Reel en colaboración + 3 Historias
                        </p>
                      </div>

                      <div className="rounded-2xl border border-[#f48fb1]/50 bg-[#f48fb1]/12 p-4">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F6E0E2]">
                            Paquete 2
                          </span>
                          <span className="text-3xl font-black tracking-tight text-white">
                            $200 <span className="text-xs font-semibold text-[#F6E0E2]/80">USD</span>
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-medium text-white/95">
                          2 Reels en colaboración + 6 Historias
                        </p>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2 text-xs text-[#F6E0E2]/85 sm:text-[13px]">
                      {[
                        "Guion creativo y moodboard de producción",
                        "Edición profesional lista para publicar",
                        "Entrega: Fotos 4–8 días · Videos 5–10 días",
                      ].map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-[#f48fb1]" strokeWidth={2.8} />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      <a
                        href={CONTACT.whatsappUrl(
                          "Hola Lorena, vi tu Media Kit 2027 y me interesa reservar el Paquete 1 ($100) o Paquete 2 ($200) para mi marca.",
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F6E0E2] px-5 py-3.5 text-sm font-bold text-[#2b2523] shadow-[0_10px_28px_rgba(246,224,226,0.28)] transition hover:scale-[1.02] hover:bg-white"
                      >
                        <span>Reservar Paquete 1 o 2</span>
                        <ArrowUpRight className="size-4" />
                      </a>
                    </div>
                  </PricingPlanTilt>
                </motion.div>

                {/* LÁMINA DERECHA: Precio real — Paquete 3 ($300) Campaña Completa */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <PricingPlanTilt>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full border border-[#F6E0E2]/30 bg-[#F6E0E2]/12 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F6E0E2]">
                        Paquete 3 · Full Impact
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F6E0E2]/70">
                        Por campaña
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-bold tracking-tight text-white">
                      Campaña Completa
                    </h3>

                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-5xl font-black tracking-tight text-white">$300</span>
                      <span className="text-sm font-semibold text-[#F6E0E2]/80">USD</span>
                    </div>
                    <p className="mt-1 text-xs text-[#F6E0E2]/72">
                      Máxima visibilidad y presencia continua para tu lanzamiento.
                    </p>

                    <ul className="mt-6 space-y-2.5 text-sm text-white/90">
                      {[
                        "4 Reels en colaboración en alta calidad",
                        "10 Historias estratégicas con enlace directo",
                        "Análisis de tendencias aplicado a tu marca",
                        "Desarrollo de guion, moodboard y edición",
                        "Tiempos de entrega: Fotos 4–8 días · Videos 5–10 días",
                      ].map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#f48fb1]/20 text-[#f48fb1]">
                            <Check className="size-3" strokeWidth={2.8} />
                          </span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-7">
                      <a
                        href={CONTACT.whatsappUrl(
                          "Hola Lorena, vi tu Media Kit 2027 y me gustaría reservar el Paquete 3 ($300 · 4 Reels + 10 Historias) para mi campaña.",
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-full border border-[#f48fb1]/65 bg-[#f48fb1]/18 px-5 py-3.5 text-sm font-bold text-white transition hover:scale-[1.02] hover:bg-[#f48fb1]/32"
                      >
                        <span>Reservar Paquete 3</span>
                        <ArrowUpRight className="size-4" />
                      </a>
                    </div>
                  </PricingPlanTilt>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
