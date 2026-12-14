import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles, X, ZoomIn } from "lucide-react";
import { PORTFOLIO_PHOTOS, type PortfolioPhoto } from "@/data/lorena";
import { asset } from "@/lib/utils";

interface PortfolioModalProps {
  open: boolean;
  onClose: () => void;
}

const CATEGORIES = ["Todas", "Belleza", "Moda", "Editorial", "B&N"] as const;

/**
 * Pestaña / Modal Collage de Portafolio de Lorena Dávila:
 * - Muestra 19 fotografías editoriales en máxima calidad.
 * - Al pasar el cursor por encima de cualquier fotografía, esta se agranda con suavidad.
 * - Incluye Lightbox completo con teclado (←, →, Esc) al hacer clic.
 */
export function PortfolioModal({ open, onClose }: PortfolioModalProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("Todas");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const photos = useMemo(
    () => (filter === "Todas" ? PORTFOLIO_PHOTOS : PORTFOLIO_PHOTOS.filter((p) => p.category === filter)),
    [filter],
  );

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxIdx !== null) setLightboxIdx(null);
        else onClose();
      } else if (lightboxIdx !== null && e.key === "ArrowRight") {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % photos.length));
      } else if (lightboxIdx !== null && e.key === "ArrowLeft") {
        setLightboxIdx((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lightboxIdx, photos.length, onClose]);

  useEffect(() => {
    setLightboxIdx(null);
  }, [filter, open]);

  if (typeof document === "undefined") return null;

  const activePhoto: PortfolioPhoto | null = lightboxIdx !== null ? photos[lightboxIdx] ?? null : null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="portfolio-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label="Portafolio fotográfico de Lorena Dávila"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1b1615]/88 p-2.5 backdrop-blur-xl sm:p-5"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[92svh] w-full max-w-6xl flex-col overflow-hidden rounded-[28px] border border-[#f6e0e2]/22 bg-[#2b2523] text-white shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
          >
            {/* Cabecera fija */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#f48fb1]">
                  <Sparkles className="size-3.5" />
                  <span>Portafolio editorial · {photos.length} fotografías</span>
                </div>
                <h3 className="mt-0.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                  Lorena Dávila — Galería Collage
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Filtros por estilo */}
                <div className="flex flex-wrap items-center gap-1 rounded-full border border-white/12 bg-black/25 p-1">
                  {CATEGORIES.map((cat) => {
                    const active = filter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setFilter(cat)}
                        className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-all ${
                          active
                            ? "bg-gradient-to-r from-[#f48fb1] to-[#d95f8c] font-semibold text-white shadow-sm"
                            : "text-[#f6e0e2]/75 hover:text-white"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar portafolio"
                  className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/8 text-white transition hover:border-[#f48fb1] hover:bg-[#f48fb1]/20"
                >
                  <X className="size-5" />
                </button>
              </div>
            </div>

            {/* Collage Masonry interactivo: al pasar el cursor se agranda la fotografía */}
            <div className="lorena-scroll flex-1 overflow-y-auto px-4 py-6 sm:px-7 sm:py-7">
              <div className="columns-2 gap-3.5 sm:columns-3 lg:columns-4">
                {photos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group relative mb-3.5 block w-full cursor-pointer break-inside-avoid overflow-visible border-0 bg-transparent p-0 text-left focus:outline-none"
                  >
                    <div className="relative overflow-hidden rounded-2xl border border-[#f6e0e2]/15 bg-[#1e1a19] shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition-all duration-300 ease-out group-hover:z-20 group-hover:scale-[1.07] group-hover:border-[#f48fb1]/80 group-hover:shadow-[0_22px_48px_rgba(0,0,0,0.58),0_0_24px_rgba(244,143,177,0.35)]">
                      <img
                        src={asset(photo.src)}
                        alt={`${photo.label} — Lorena Dávila`}
                        loading="lazy"
                        className="block h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-black/25 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <div>
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f6e0e2]">
                            {photo.category}
                          </span>
                          <span className="text-xs font-semibold text-white">{photo.label}</span>
                        </div>
                        <span className="grid size-7 place-items-center rounded-full bg-white/20 text-white backdrop-blur-md">
                          <ZoomIn className="size-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Lightbox de pantalla completa */}
          <AnimatePresence>
            {activePhoto && lightboxIdx !== null && (
              <motion.div
                key="lightbox"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx(null);
                }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
              >
                <button
                  type="button"
                  aria-label="Foto anterior"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length);
                  }}
                  className="absolute left-3 top-1/2 z-10 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:bg-[#f48fb1]/35 sm:left-6"
                >
                  <ChevronLeft className="size-5" />
                </button>

                <motion.div
                  key={activePhoto.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.22 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex max-h-[88svh] max-w-[90vw] flex-col items-center"
                >
                  <img
                    src={asset(activePhoto.src)}
                    alt={activePhoto.label}
                    className="max-h-[80svh] w-auto rounded-2xl border border-[#f6e0e2]/25 object-contain shadow-2xl"
                  />
                  <div className="mt-3 flex items-center gap-3 text-xs text-[#f6e0e2]/85">
                    <span className="rounded-full bg-[#f48fb1]/20 px-3 py-1 font-semibold text-[#f6e0e2]">
                      {activePhoto.category}
                    </span>
                    <span className="font-medium text-white">{activePhoto.label}</span>
                    <span className="opacity-60">
                      {lightboxIdx + 1} / {photos.length}
                    </span>
                  </div>
                </motion.div>

                <button
                  type="button"
                  aria-label="Foto siguiente"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx + 1) % photos.length);
                  }}
                  className="absolute right-3 top-1/2 z-10 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:bg-[#f48fb1]/35 sm:right-6"
                >
                  <ChevronRight className="size-5" />
                </button>

                <button
                  type="button"
                  aria-label="Cerrar vista ampliada"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx(null);
                  }}
                  className="absolute right-4 top-4 grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:bg-[#f48fb1]/35"
                >
                  <X className="size-5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
