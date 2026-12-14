import { motion } from "framer-motion";
import { ArrowUpRight, Instagram, Mail, MessageCircle, Sparkles } from "lucide-react";
import { Typed, mdSegs } from "@/components/ui/Typed";
import { CONTACT } from "@/data/lorena";
import { asset } from "@/lib/utils";
import { useInView } from "@/hooks/useInView";

function TikTokIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

/**
 * 8 · Contacto (`#contacto`):
 * - Fotografía oficial lista de Media Kit Lorena.pdf P07 (`contacto_bg.jpg`).
 * - Mensaje cálido y positivo invitando a las marcas a trabajar con Lorena + enlaces directos
 *   verificados (WhatsApp, Correo, Instagram, TikTok) + sello de diseño COEV Design.
 */
export function Contact() {
  const [ref, seen] = useInView<HTMLElement>(0.2);

  const links = [
    {
      label: "WhatsApp directo",
      value: CONTACT.whatsappDisplay,
      href: CONTACT.whatsappUrl(
        "Hola Lorena, revisé tu Media Kit 2027 y me encantaría conversar sobre una colaboración con mi marca.",
      ),
      icon: <MessageCircle className="size-4.5" />,
      primary: true,
      fullWidth: true,
    },
    {
      label: "Correo electrónico",
      value: CONTACT.email,
      href: CONTACT.mailtoUrl(
        "Colaboración — Media Kit Lorena Dávila 2027",
        "Hola Lorena,\n\nRevisamos tu Media Kit 2027 y nos gustaría conversar sobre una colaboración con nuestra marca.\n",
      ),
      icon: <Mail className="size-4.5" />,
      primary: false,
      fullWidth: true,
    },
    {
      label: "Instagram",
      value: CONTACT.instagramHandle,
      href: CONTACT.instagramUrl,
      icon: <Instagram className="size-4.5" />,
      primary: false,
      fullWidth: false,
    },
    {
      label: "TikTok",
      value: CONTACT.tiktokHandle,
      href: CONTACT.tiktokUrl,
      icon: <TikTokIcon className="size-4.5" />,
      primary: false,
      fullWidth: false,
    },
  ];

  return (
    <section
      ref={ref}
      id="contacto"
      data-tone="light"
      aria-label="Contacto directo"
      className="relative z-10 flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#DCDCDC] text-[#1E1918]"
    >
      {/* Fotografía oficial de Contacto (Lorena a la derecha mirando a la izquierda) */}
      <img
        src={asset("assets/contacto_bg.jpg")}
        alt="Lorena Dávila — Contacto para colaboraciones"
        loading="lazy"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover object-[74%_25%] md:object-[64%_50%]"
      />

      {/* Degradado suave en el lado izquierdo para lectura editorial sin tapar a Lorena */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#ece9e7]/95 via-[#ece9e7]/72 to-[#ece9e7]/25 md:bg-gradient-to-r md:from-[#eae7e6]/94 md:via-[#eae7e6]/68 md:to-transparent"
      />

      {/* Contenido principal alineado a la izquierda */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-6 pb-8 pt-24 sm:px-10 md:justify-center md:pb-12 md:pt-28 lg:px-14">
        <div className="max-w-[500px]">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={seen ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#c94e7c]/25 bg-[#F6E0E2]/85 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#8E2F55] backdrop-blur-md"
          >
            <Sparkles className="size-3.5 text-[#d95f8c]" />
            <span>Trabajemos juntos</span>
          </motion.span>

          <h2 className="mt-4 text-[clamp(2.5rem,5.2vw,4.35rem)] font-black leading-[0.95] tracking-[-0.038em] text-[#1D1716]">
            <span className="font-extralight">CON</span>TACTO
          </h2>

          <div className="mt-4 text-[#3A302E]">
            <Typed
              as="p"
              start={seen}
              speed={20}
              delayMs={180}
              segments={mdSegs(
                "Hagamos que tu marca conecte de verdad. **Escríbeme directamente** y creemos contenido con estética, cercanía y resultados reales.",
              )}
              boldClass="font-bold text-[#1D1716]"
              lightClass="font-normal text-[#463B38]"
              className="text-[15px] leading-[1.5] sm:text-base"
            />
          </div>

          {/* Enlaces directos interactivos */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {links.map((item, idx) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 14 }}
                animate={seen ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.18 + idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className={`group flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 transition-all duration-250 hover:-translate-y-0.5 ${
                  item.fullWidth ? "sm:col-span-2" : ""
                } ${
                  item.primary
                    ? "lorena-shiny-btn border-0 text-white"
                    : "border border-[#3F3734]/14 bg-white/82 text-[#1E1918] shadow-[0_8px_24px_rgba(63,55,52,0.08)] backdrop-blur-md hover:border-[#e87ea1] hover:bg-white"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-xl ${
                      item.primary
                        ? "bg-white/22 text-white"
                        : "bg-[#F6E0E2] text-[#9A335C] transition-colors group-hover:bg-[#f48fb1] group-hover:text-white"
                    }`}
                  >
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <span
                      className={`block text-[10px] font-bold uppercase tracking-[0.16em] ${
                        item.primary ? "text-white/85" : "text-[#3F3734]/60"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="block truncate text-sm font-semibold">{item.value}</span>
                  </div>
                </div>
                <ArrowUpRight
                  className={`size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    item.primary ? "text-white" : "text-[#3F3734]/55 group-hover:text-[#c94e7c]"
                  }`}
                />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Pie discreto con autoría COEV Design */}
      <footer className="relative z-10 border-t border-black/8 bg-white/55 px-6 py-3.5 backdrop-blur-md sm:px-10 lg:px-14">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 text-[11px] text-[#3F3734]/80">
          <span className="font-medium">
            © 2027 <strong className="font-semibold text-[#1D1716]">Lorena Dávila</strong> · Media Kit Oficial
          </span>
          <div className="flex items-center gap-2">
            <span className="uppercase tracking-[0.16em]">Diseñado por</span>
            <img src={asset("assets/coev_dark.png")} alt="COEV Design" className="h-4 w-auto object-contain" />
            <span className="font-bold uppercase tracking-[0.14em] text-[#1D1716]">COEV Design</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
