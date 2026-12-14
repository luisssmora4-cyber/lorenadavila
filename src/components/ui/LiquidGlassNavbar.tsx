import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Sparkles, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/lorena";

type Tone = "dark" | "light";

/**
 * Liquid Glass Navbar en rosado (inspirado en 21st.dev · gughigug/liquid-glass-navbar)
 * combinado con el comportamiento de colapso de RangoT4 (SiteNav.tsx):
 * - En portada: cápsula de vidrio líquido rosado con gota activa líquida elástica.
 * - Al bajar a las demás páginas: se esconde en un círculo rosado con borde llamativo;
 *   al presionarlo se despliegan suavemente todas las opciones reales del Media Kit sin parpadeos.
 */
export function LiquidGlassNavbar() {
  const [expanded, setExpanded] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [tone, setTone] = useState<Tone>("light");
  const [active, setActive] = useState("inicio");
  const [scrolledDown, setScrolledDown] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    let raf = 0;

    const readToneAndActive = () => {
      const els = document.elementsFromPoint(window.innerWidth / 2, 46);
      for (const el of els) {
        const sec = el.closest<HTMLElement>("[data-tone]");
        if (sec) {
          setTone(sec.dataset.tone === "dark" ? "dark" : "light");
          break;
        }
      }

      let cur = "inicio";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) {
          cur = item.id;
        }
      }
      setActive(cur);
    };

    const run = () => {
      raf = 0;
      const y = window.scrollY;
      const pastHero = y > window.innerHeight * 0.35;
      setScrolledDown(pastHero);

      if (pastHero && y > lastY.current + 3) {
        setExpanded(false);
        setMobileOpen(false);
      } else if (!pastHero) {
        setExpanded(true);
      }

      lastY.current = y;
      readToneAndActive();
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };

    lastY.current = window.scrollY;
    readToneAndActive();
    const t0 = requestAnimationFrame(readToneAndActive);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", readToneAndActive);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", readToneAndActive);
      cancelAnimationFrame(t0);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const go = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    if (id === "inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      if (window.innerWidth >= 960) {
        setTimeout(() => setExpanded(false), 450);
      }
    }
  };

  const isDark = tone === "dark";
  const shellClass = isDark ? "liquid-glass-shell-dark text-[#fff6f8]" : "liquid-glass-shell text-[#332328]";
  const activeLabel = NAV_ITEMS.find((i) => i.id === active)?.label ?? "Inicio";

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center px-3 sm:top-5">
      {/* Desktop: cápsula Liquid Glass rosada con transición directa sin parpadeo hacia/desde círculo rosado */}
      <nav
        aria-label="Navegación principal"
        className={`pointer-events-auto relative hidden items-center rounded-full transition-all duration-300 lg:flex ${
          expanded ? `p-1.5 ${shellClass}` : "p-0"
        }`}
      >
        {/* Reflejo especular superior estilo Apple Liquid Glass cuando está expandido */}
        {expanded && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-4 top-[2px] h-[1px] rounded-full bg-gradient-to-r from-transparent via-white/90 to-transparent opacity-80"
          />
        )}

        {/* Círculo rosado con borde llamativo (siempre presente: colapsa o despliega) */}
        <button
          type="button"
          aria-label={expanded ? "Colapsar barra de navegación" : "Abrir menú de navegación"}
          onClick={() => setExpanded((v) => !v)}
          className={`liquid-glass-orb group relative grid shrink-0 cursor-pointer place-items-center rounded-full text-white transition-all duration-250 hover:scale-105 active:scale-95 ${
            expanded ? "size-9" : "size-13"
          }`}
          title={expanded ? "Contraer menú" : "Abrir menú"}
        >
          {!expanded && (
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-1.5 rounded-full border border-[#f48fb1]/70 opacity-85 transition-transform duration-300 group-hover:scale-110"
            />
          )}
          {expanded ? (
            <Sparkles className="relative z-10 size-4" strokeWidth={2.2} />
          ) : (
            <Menu className="relative z-10 size-5 drop-shadow-[0_1px_2px_rgba(120,25,62,0.5)]" strokeWidth={2.4} />
          )}
        </button>

        {/* Enlaces expandibles con maxWidth fluido (estilo RangoT4 SiteNav.tsx) */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="desktop-links"
              initial={{ maxWidth: 0, opacity: 0 }}
              animate={{ maxWidth: 780, opacity: 1 }}
              exit={{ maxWidth: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <ul className="relative m-0 flex list-none items-center gap-0.5 whitespace-nowrap p-0 pl-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = active === item.id;
                  return (
                    <li key={item.id} className="relative shrink-0">
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          go(item.href);
                        }}
                        className={`relative z-10 block whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                          isActive
                            ? "font-semibold text-white"
                            : isDark
                              ? "text-[#fce8ee]/88 hover:text-white"
                              : "text-[#3f2c32]/85 hover:text-[#1e1417]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="liquid-pink-pill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 30,
                              mass: 0.85,
                            }}
                            className="absolute inset-0 -z-10 rounded-full border border-white/70 bg-gradient-to-b from-[#f79ebd] via-[#e9749d] to-[#d65a88] shadow-[0_4px_16px_rgba(214,90,136,0.45),inset_0_1.5px_2px_rgba(255,255,255,0.75)]"
                          />
                        )}
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile / Tablet: se esconde en círculo rosado al bajar, o cápsula compacta en portada */}
      <div className="flex flex-col items-center lg:hidden">
        {scrolledDown && !mobileOpen ? (
          <motion.button
            type="button"
            aria-label="Abrir navegación"
            onClick={() => setMobileOpen(true)}
            initial={{ scale: 0.78, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="liquid-glass-orb pointer-events-auto relative grid size-12 cursor-pointer place-items-center rounded-full text-white active:scale-95"
          >
            <Menu className="size-5" strokeWidth={2.4} />
          </motion.button>
        ) : (
          <div
            className={`pointer-events-auto relative flex items-center gap-2 rounded-full p-1.5 pr-4 transition-colors duration-300 ${shellClass}`}
          >
            <button
              type="button"
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setMobileOpen((v) => !v)}
              className="liquid-glass-orb grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-white active:scale-95"
            >
              {mobileOpen ? <X className="size-4" strokeWidth={2.5} /> : <Menu className="size-4" strokeWidth={2.4} />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold tracking-tight"
            >
              <span>{activeLabel}</span>
              <span className="text-[10px] opacity-70">{mobileOpen ? "▲" : "▼"}</span>
            </button>
          </div>
        )}

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              aria-label="Menú móvil"
              initial={{ opacity: 0, y: -10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.94 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className={`pointer-events-auto mt-2.5 w-[290px] overflow-hidden rounded-3xl p-2.5 ${shellClass}`}
            >
              <ul className="m-0 grid list-none grid-cols-2 gap-1.5 p-0">
                {NAV_ITEMS.map((item) => {
                  const isActive = active === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          go(item.href);
                        }}
                        className={`block rounded-2xl px-3 py-2.5 text-center text-[13px] font-medium transition-all ${
                          isActive
                            ? "border border-white/60 bg-gradient-to-b from-[#f69ab9] to-[#d95f8c] font-semibold text-white shadow-md"
                            : isDark
                              ? "text-[#fce8ee]/90 hover:bg-white/10"
                              : "text-[#3f2c32] hover:bg-white/55"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
