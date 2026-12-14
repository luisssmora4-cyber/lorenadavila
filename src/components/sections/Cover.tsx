import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Typed } from "@/components/ui/Typed";
import { CONTACT } from "@/data/lorena";
import { asset } from "@/lib/utils";

const ROW_1 = ["M", "E", "D", "I", "A"];
const ROW_2 = ["K", "I", "T"];

interface PointerState {
  x: number;
  y: number;
  active: boolean;
}

/**
 * 1 · Portada (`#inicio`):
 * - Fondo estudio perla interactivo con brillo sutil al cursor.
 * - Tipografía monumental MEDIA / KIT detrás de la silueta recortada de Lorena:
 *   al pasar el cursor cerca o sobre cada letra, se infla discretamente como un globo.
 * - Textos pequeños en negro escritos estilo Mac/laptop en ambas esquinas inferiores.
 * - Sello discreto de autoría COEV Design con logotipo transparente en la base.
 */
export function Cover() {
  const sectionRef = useRef<HTMLElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [pointer, setPointer] = useState<PointerState>({ x: 0, y: 0, active: false });
  const [scales, setScales] = useState<number[]>(() => new Array(ROW_1.length + ROW_2.length).fill(1));
  const [lifts, setLifts] = useState<number[]>(() => new Array(ROW_1.length + ROW_2.length).fill(0));
  const [glowPct, setGlowPct] = useState({ x: 50, y: 45 });

  const updateBalloon = useCallback((clientX: number, clientY: number, isActive: boolean) => {
    const sec = sectionRef.current;
    if (!sec) return;
    const rect = sec.getBoundingClientRect();
    setGlowPct({
      x: Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)),
      y: Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100)),
    });

    if (!isActive) {
      setScales((prev) => (prev.every((v) => v === 1) ? prev : new Array(prev.length).fill(1)));
      setLifts((prev) => (prev.every((v) => v === 0) ? prev : new Array(prev.length).fill(0)));
      return;
    }

    const radius = Math.max(170, rect.width * 0.16);
    const nextScales: number[] = [];
    const nextLifts: number[] = [];

    letterRefs.current.forEach((el) => {
      if (!el) {
        nextScales.push(1);
        nextLifts.push(0);
        return;
      }
      const b = el.getBoundingClientRect();
      const cx = b.left + b.width / 2;
      const cy = b.top + b.height / 2;
      const dist = Math.hypot(clientX - cx, clientY - cy);
      const t = Math.max(0, 1 - dist / radius);
      // Curva suave tipo globo (inflado discreto máx +13%)
      const eased = t * t * (3 - 2 * t);
      nextScales.push(1 + eased * 0.13);
      nextLifts.push(-eased * 8);
    });

    setScales(nextScales);
    setLifts(nextLifts);
  }, []);

  useEffect(() => {
    if (!pointer.active) {
      updateBalloon(0, 0, false);
    }
  }, [pointer.active, updateBalloon]);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      data-tone="light"
      aria-label="Portada Media Kit Lorena Dávila 2027"
      onMouseMove={(e) => {
        setPointer({ x: e.clientX, y: e.clientY, active: true });
        updateBalloon(e.clientX, e.clientY, true);
      }}
      onMouseLeave={() => {
        setPointer((p) => ({ ...p, active: false }));
      }}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden select-none"
      style={{
        background:
          "linear-gradient(125deg, #D9DBDA 0%, #D2D4D3 48%, #C7C9C8 100%)",
      }}
    >
      {/* Fondo interactivo que reacciona suavemente al movimiento del cursor */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pointer.active ? 1 : 0.45,
          background: `radial-gradient(640px circle at ${glowPct.x}% ${glowPct.y}%, rgba(255, 240, 245, 0.72) 0%, rgba(246, 224, 226, 0.24) 36%, transparent 72%)`,
        }}
      />

      {/* Sutil viñeta de estudio */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 45%, transparent 55%, rgba(63, 55, 52, 0.08) 100%)",
        }}
      />

      {/* Capa tipográfica monumental MEDIA / KIT detrás de Lorena (z-10) */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-start gap-2 px-[3vw] pt-[11vh] pb-[4vh] sm:pt-[9vh] md:justify-between md:gap-0 md:pt-[7vh]">
        {/* Fila 1: MEDIA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full items-center justify-between leading-[0.82] tracking-[-0.045em]"
        >
          {ROW_1.map((char, idx) => {
            const sc = scales[idx] ?? 1;
            const lift = lifts[idx] ?? 0;
            return (
              <span
                key={`r1-${idx}`}
                ref={(el) => {
                  letterRefs.current[idx] = el;
                }}
                style={{
                  transform: `translate3d(0, ${lift.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`,
                  transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), text-shadow 220ms ease",
                  textShadow:
                    sc > 1.02
                      ? "0 14px 36px rgba(244, 143, 177, 0.28), 0 2px 12px rgba(255,255,255,0.65)"
                      : "none",
                }}
                className="inline-block origin-center font-semibold text-[#F4F4F4]/95 text-[clamp(5.2rem,24vw,24.5rem)]"
              >
                {char}
              </span>
            );
          })}
        </motion.div>

        {/* Fila 2: KIT (alineado a la izquierda exactamente como Media Kit Lorena.pdf P01) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-end gap-[1.5vw] leading-[0.78] tracking-[-0.045em]"
        >
          {ROW_2.map((char, idx) => {
            const globalIdx = ROW_1.length + idx;
            const sc = scales[globalIdx] ?? 1;
            const lift = lifts[globalIdx] ?? 0;
            return (
              <span
                key={`r2-${idx}`}
                ref={(el) => {
                  letterRefs.current[globalIdx] = el;
                }}
                style={{
                  transform: `translate3d(0, ${lift.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`,
                  transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), text-shadow 220ms ease",
                  textShadow:
                    sc > 1.02
                      ? "0 14px 36px rgba(244, 143, 177, 0.28), 0 2px 12px rgba(255,255,255,0.65)"
                      : "none",
                }}
                className="inline-block origin-center font-semibold text-[#F4F4F4]/95 text-[clamp(5.2rem,24vw,24.5rem)]"
              >
                {char}
              </span>
            );
          })}
        </motion.div>
      </div>

      {/* Capa frontal: Recorte limpio de Lorena desde el PSD original (z-20) */}
      <motion.div
        initial={{ opacity: 0, y: 26, scale: 1.015 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center overflow-hidden"
      >
        <img
          src={asset("assets/cover_cutout.webp")}
          alt="Lorena Dávila — Portada Media Kit 2027"
          draggable={false}
          className="h-[88svh] w-auto max-w-none object-contain object-bottom sm:h-[94svh] md:h-full md:w-full md:object-cover md:object-[50%_100%]"
        />
      </motion.div>

      {/* Degradado inferior muy sutil solo en móvil para garantizar legibilidad de textos negros */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-36 bg-gradient-to-t from-[#d0d2d1]/90 via-[#d0d2d1]/35 to-transparent md:hidden"
      />

      {/* Espaciador superior para navbar */}
      <div className="h-20 shrink-0" />

      {/* Pie de portada: textos escritos estilo Mac + sello COEV Design (z-30) */}
      <div className="relative z-30 mt-auto flex w-full flex-col gap-3 px-5 pb-5 sm:px-9 sm:pb-7 md:flex-row md:items-end md:justify-between">
        {/* Esquina inferior izquierda */}
        <div className="text-left text-[#191615]">
          <Typed
            as="div"
            start
            speed={30}
            delayMs={350}
            segments={[
              { text: `${CONTACT.name.toUpperCase()}\n`, bold: true },
              { text: CONTACT.role.toUpperCase(), bold: false },
            ]}
            boldClass="font-bold tracking-[0.02em]"
            lightClass="font-medium tracking-[0.015em]"
            className="text-[11px] leading-[1.35] sm:text-[13px] md:text-[14px]"
          />
        </div>

        {/* Crédito discreto COEV Design + logo transparente */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.9 }}
          className="order-last flex items-center justify-center gap-2 self-center rounded-full border border-black/8 bg-white/55 px-3.5 py-1.5 backdrop-blur-md md:order-none"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#3f3734]/80">
            Media Kit por
          </span>
          <img
            src={asset("assets/coev_dark.png")}
            alt="COEV Design"
            className="h-4 w-auto object-contain opacity-90"
          />
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#1f1a19]">
            COEV Design
          </span>
        </motion.div>

        {/* Esquina inferior derecha */}
        <div className="text-left text-[#191615] md:text-right">
          <Typed
            as="div"
            start
            speed={30}
            delayMs={680}
            segments={[
              { text: `${CONTACT.tagline.toUpperCase()}\n`, bold: true },
              { text: CONTACT.year.toUpperCase(), bold: false },
            ]}
            boldClass="font-bold tracking-[0.02em]"
            lightClass="font-medium tracking-[0.015em]"
            className="text-[11px] leading-[1.35] sm:text-[13px] md:text-[14px]"
          />
        </div>
      </div>
    </section>
  );
}
