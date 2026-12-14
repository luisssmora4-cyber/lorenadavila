import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Typed } from "@/components/ui/Typed";
import { MEASUREMENTS } from "@/data/lorena";
import { asset } from "@/lib/utils";

/**
 * 4 · Mis medidas (`#medidas`):
 * - Mitad izquierda: retrato B&N de Lorena (`medidas_left.jpg`, siempre visible).
 * - Mitad derecha: inicialmente muestra la fotografía de cuerpo completo B&N (`medidas_right.jpg`).
 *   Al pasar el cursor por encima (o tocarla en móvil), esa segunda foto se desvanece suavemente
 *   y revela el diseño exacto de `Medidas 2.png` sobre fondo arena `#D0C5C1` con escritura tipo Mac
 *   y efecto de negrita + crecimiento sutil al pasar el cursor sobre las letras/números grandes.
 */
export function Measurements() {
  const [revealed, setRevealed] = useState(false);
  const [hasRevealedOnce, setHasRevealedOnce] = useState(false);

  const openReveal = () => {
    setRevealed(true);
    setHasRevealedOnce(true);
  };

  const toggleReveal = () => {
    setRevealed((prev) => {
      const next = !prev;
      if (next) setHasRevealedOnce(true);
      return next;
    });
  };

  return (
    <section
      id="medidas"
      data-tone="light"
      aria-label="Mis medidas"
      className="relative z-10 grid min-h-[100svh] w-full grid-cols-1 overflow-hidden bg-[#D0C5C1] md:grid-cols-2"
    >
      {/* Mitad izquierda: Retrato B&N fijo */}
      <div className="relative h-[58svh] w-full overflow-hidden bg-[#2b2b2b] md:h-auto md:min-h-[100svh]">
        <img
          src={asset("assets/medidas_left.jpg")}
          alt="Lorena Dávila — Retrato editorial blanco y negro"
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover object-[50%_20%]"
        />
      </div>

      {/* Mitad derecha: Foto corporal B&N que se desvanece al hover (PC) o al tocar (móvil) revelando Medidas 2.png */}
      <div
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") openReveal();
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setRevealed(false);
        }}
        onClick={toggleReveal}
        className="relative flex min-h-[68svh] w-full cursor-pointer items-center justify-center overflow-hidden bg-[#D0C5C1] px-8 py-16 md:min-h-[100svh] md:px-14 lg:px-20"
      >
        {/* Capa inferior: Diseño editorial exacto de Medidas 2.png */}
        <div
          className={`relative z-10 flex w-full max-w-[460px] flex-col items-start transition-all duration-700 ease-out ${
            revealed ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          {/* Título MEDIDAS (ME light + DIDAS bold, crece y se vuelve más grueso al hover) */}
          <h2 className="m-0 origin-left cursor-default text-[clamp(3.2rem,6.4vw,5.6rem)] leading-[0.95] tracking-[-0.03em] text-[#0D0C0C] transition-all duration-300 ease-out hover:scale-[1.06]">
            <span className="font-extralight transition-all duration-300 hover:font-bold">ME</span>
            <span className="font-bold transition-all duration-300 hover:font-black">DIDAS</span>
          </h2>

          {/* Filas CALZADO / TOP / JEAN fieles a Medidas 2.png */}
          <div className="mt-8 flex w-full flex-col gap-6 sm:mt-10 sm:gap-7">
            {MEASUREMENTS.map((item, idx) => (
              <div key={item.label} className="group/measure flex flex-col items-start">
                <span className="inline-flex items-center rounded-full bg-[#F6E0E2] px-4 py-1 text-[13px] font-bold uppercase tracking-[0.06em] text-[#1A1615] shadow-[0_2px_10px_rgba(63,55,52,0.06)] transition-transform duration-300 group-hover/measure:scale-105 sm:text-[14px]">
                  <Typed
                    as="span"
                    start={hasRevealedOnce}
                    speed={36}
                    delayMs={120 + idx * 240}
                    segments={[{ text: item.label, bold: true }]}
                    boldClass="font-bold"
                  />
                </span>

                <div className="mt-1.5 origin-left cursor-default text-[clamp(3.1rem,6vw,5.1rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-[#0D0C0C] transition-all duration-300 ease-out hover:scale-[1.09] hover:font-black">
                  <Typed
                    as="span"
                    start={hasRevealedOnce}
                    speed={55}
                    delayMs={240 + idx * 260}
                    segments={[{ text: item.value }]}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Capa superior: Segunda fotografía B&N (cuerpo) que desaparece suavemente al pasar el cursor */}
        <div
          aria-hidden={revealed}
          className={`pointer-events-none absolute inset-0 z-20 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            revealed ? "scale-[1.04] opacity-0" : "scale-100 opacity-100"
          }`}
        >
          <img
            src={asset("assets/medidas_right.jpg")}
            alt="Lorena Dávila — Silueta estudio blanco y negro"
            loading="lazy"
            draggable={false}
            className="h-full w-full object-cover object-center"
          />

          {/* Indicador elegante sutil */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/35 bg-black/45 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-md">
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <Sparkles className="size-3.5 text-[#f6e0e2]" />
              <span className="hidden md:inline">Pasa el cursor para ver medidas</span>
              <span className="md:hidden">Toca aquí para ver medidas</span>
            </span>
          </div>
        </div>

        {/* Botón discreto en móvil para alternar volver a ver la foto */}
        {revealed && (
          <div className="absolute bottom-5 right-5 z-30 md:hidden">
            <span className="rounded-full border border-[#3F3734]/20 bg-[#F6E0E2]/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3F3734] shadow-sm">
              Toca para ver foto
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
