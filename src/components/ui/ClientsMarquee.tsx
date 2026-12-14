import { useEffect, useRef } from "react";
import { BRANDS } from "@/data/lorena";
import { asset } from "@/lib/utils";

/**
 * Marquesina de marcas (exactamente como ClientsMarquee de RangoT4):
 * - Movimiento continuo, más nítido en el centro y desvanecido en los bordes laterales.
 * - Al pasar el cursor por encima, la cinta se detiene y el logo se agranda suavemente.
 * - Calibrado en tono crema/blanco editorial sobre el fondo marrón #3F3734 de Quién soy.
 */
export function ClientsMarquee() {
  const wrap = useRef<HTMLDivElement>(null);
  // Usamos las primeras 14 marcas de mayor reconocimiento para ritmo limpio y fluido
  const featured = BRANDS.slice(0, 14);
  const items = [...featured, ...featured];

  useEffect(() => {
    const root = wrap.current;
    if (!root) return;
    let raf = 0;
    let visible = false;

    const loop = () => {
      if (!visible) {
        raf = 0;
        return;
      }
      const r = root.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const half = Math.max(1, r.width / 2);

      root.querySelectorAll<HTMLElement>("[data-marquee-logo]").forEach((el) => {
        const hovered = el.parentElement?.matches(":hover");
        if (hovered) {
          el.style.opacity = "1";
          el.style.filter = "brightness(0) invert(1) drop-shadow(0 0 12px rgba(246,224,226,0.7))";
          return;
        }
        const b = el.getBoundingClientRect();
        const d = Math.min(1, Math.abs(b.left + b.width / 2 - cx) / half);
        const k = Math.pow(1 - d, 1.25);
        el.style.opacity = String(0.3 + 0.7 * k);
        el.style.filter = "brightness(0) invert(1)";
      });

      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
      else if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(root);

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={wrap}
      className="relative w-full overflow-hidden py-3"
      style={{
        maskImage: "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
      }}
      aria-label="Marcas que confían en Lorena Dávila"
    >
      <div className="marquee-track" style={{ animationDirection: "reverse" }}>
        {items.map((brand, idx) => (
          <div
            key={`${brand.id}-${idx}`}
            className="group flex h-18 shrink-0 cursor-pointer items-center px-7 sm:px-10"
            aria-hidden={idx >= featured.length}
            title={idx < featured.length ? brand.name : undefined}
          >
            <img
              data-marquee-logo
              src={asset(`assets/logos/${brand.file}`)}
              alt={idx < featured.length ? brand.name : ""}
              loading="lazy"
              draggable={false}
              style={{
                height: `${brand.marqueeHeight}px`,
                filter: "brightness(0) invert(1)",
              }}
              className="w-auto max-w-none origin-center transition-transform duration-300 ease-out group-hover:scale-[1.24]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
