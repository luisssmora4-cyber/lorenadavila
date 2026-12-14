import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { BrandSphere, type SphereBrandNode } from "@/components/ui/BrandSphere";
import { Typed, mdSegs } from "@/components/ui/Typed";
import { BRANDS } from "@/data/lorena";
import { asset } from "@/lib/utils";
import { useInView } from "@/hooks/useInView";

/**
 * 7 · Mis marcas (`#marcas`):
 * - Fondo marrón espresso `#3F3734` idéntico a la página de Métricas.
 * - Izquierda: mensaje positivo sobre las marcas con las que ha trabajado.
 * - Centro (protagonista grande): esfera 3D (tonyzebastian/img-sphere) con 24 logos únicos
 *   sin repetir ninguna marca y SIN modal de imagen: al tocar un círculo, solo se agranda
 *   el círculo seleccionado sobre la esfera.
 * - Derecha: año 2026/2027 en gran escala editorial.
 */
export function Brands() {
  const [ref, seen] = useInView<HTMLElement>(0.16);
  const [size, setSize] = useState(580);
  const [selected, setSelected] = useState<SphereBrandNode | null>(null);

  useEffect(() => {
    const sync = () => {
      const w = window.innerWidth;
      if (w < 410) setSize(Math.min(340, w - 20));
      else if (w < 640) setSize(390);
      else if (w < 1024) setSize(490);
      else if (w < 1340) setSize(540);
      else setSize(620);
    };
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  const items: SphereBrandNode[] = useMemo(
    () =>
      BRANDS.map((brand) => ({
        id: brand.id,
        src: asset(`assets/logos/${brand.file}`),
        alt: brand.name,
        title: brand.name,
        category: brand.category,
      })),
    [],
  );

  return (
    <section
      ref={ref}
      id="marcas"
      data-tone="dark"
      aria-label="Mis marcas"
      className="relative z-10 flex min-h-[100svh] w-full items-center overflow-hidden bg-[#3F3734] px-4 pb-14 pt-24 text-white sm:px-8 lg:px-12"
    >
      {/* Halo sutil editorial */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 52%, rgba(246, 224, 226, 0.08), transparent 70%)",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-[1520px] grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,0.92fr)_auto_minmax(0,0.92fr)] lg:gap-4">
        {/* Columna izquierda: Mensaje de las marcas con las que ha trabajado */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F6E0E2]/30 bg-[#F6E0E2]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F6E0E2]">
            <Sparkles className="size-3.5 text-[#f48fb1]" />
            <span>Mis marcas · {BRANDS.length} colaboraciones</span>
          </span>

          <div className="mt-5 origin-center cursor-default transition-transform duration-300 ease-out hover:scale-[1.04] lg:origin-left">
            <Typed
              as="h2"
              start={seen}
              speed={18}
              segments={mdSegs(
                "He tenido el privilegio de crear contenido para **marcas líderes de belleza, cuidado capilar, moda y lifestyle** que confían en mi autenticidad.",
              )}
              boldClass="font-bold text-[#F6E0E2]"
              lightClass="font-normal text-white/82"
              className="max-w-[360px] text-[clamp(1.25rem,2.1vw,1.88rem)] leading-[1.24] tracking-[-0.02em]"
            />
          </div>

          <p className="mt-4 max-w-[320px] text-xs leading-relaxed text-[#F6E0E2]/62">
            Cada alianza refleja historias cuidadas al detalle, estética limpia y conexión genuina con la comunidad.
          </p>
        </div>

        {/* Centro: Esfera 3D protagonista grande con 24 logos únicos */}
        <div className="flex flex-col items-center justify-center">
          <BrandSphere
            items={items}
            containerSize={size}
            sphereRadius={Math.round(size * 0.435)}
            baseImageScale={0.215}
            autoRotate
            autoRotateSpeed={0.24}
            dragSensitivity={0.58}
            onSelectChange={setSelected}
          />

          {/* Indicador discreto de interacción / marca seleccionada */}
          <div className="mt-2 flex h-9 items-center justify-center">
            <AnimatePresence mode="wait">
              {selected ? (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#f48fb1]/55 bg-[#f48fb1]/16 px-4 py-1.5 text-xs font-semibold text-[#F6E0E2]"
                >
                  <span className="size-1.5 rounded-full bg-[#f48fb1]" />
                  <span>{selected.title}</span>
                  {selected.category && (
                    <span className="text-[11px] font-normal text-[#F6E0E2]/70">· {selected.category}</span>
                  )}
                </motion.div>
              ) : (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center text-[11px] font-medium uppercase tracking-[0.22em] text-[#F6E0E2]/55"
                >
                  Arrastra la esfera · Toca un logo para agrandarlo
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Columna derecha: Año 2026 / 2027 */}
        <div className="flex flex-col items-center text-center lg:items-end lg:text-right">
          <div className="origin-center cursor-default select-none transition-transform duration-300 ease-out hover:scale-[1.05] lg:origin-right">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.28em] text-[#f48fb1]">
              Temporada de campañas
            </span>
            <div className="mt-2 flex items-baseline justify-center gap-2 leading-[0.88] tracking-[-0.045em] lg:flex-col lg:items-end lg:gap-0">
              <span className="text-[clamp(3.2rem,6.4vw,6rem)] font-extralight text-[#F6E0E2]/90">
                2026
              </span>
              <span className="text-[clamp(2.2rem,4vw,3.4rem)] font-light text-[#f48fb1] lg:hidden">/</span>
              <div className="flex items-baseline gap-2">
                <span className="hidden text-[clamp(2.4rem,4vw,3.6rem)] font-light text-[#f48fb1] lg:inline">/</span>
                <span className="text-[clamp(3.2rem,6.4vw,6rem)] font-black text-white">
                  2027
                </span>
              </div>
            </div>
            <p className="mt-3 max-w-[240px] text-xs leading-relaxed text-[#F6E0E2]/65 lg:ml-auto">
              Agenda abierta para colaboraciones comerciales, contenido UGC y embajadurías.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
