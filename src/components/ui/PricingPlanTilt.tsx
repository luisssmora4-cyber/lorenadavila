import { type ReactNode, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface PricingPlanTiltProps {
  children: ReactNode;
  featured?: boolean;
  className?: string;
}

/**
 * Pricing Plan Tilt Card (inspirado en 21st.dev · vovalopuh13/pricing-plan-tilt):
 * Inclinación 3D real siguiendo el cursor + reflejo especular radial + elevación al hover +
 * haz de luz rosada giratoria en el borde de la tarjeta destacada.
 */
export function PricingPlanTilt({ children, featured = false, className }: PricingPlanTiltProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 14;
    const rx = (0.5 - py) * 12;
    setTilt({ rx, ry, gx: px * 100, gy: py * 100, hovered: true });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  return (
    <div
      className="h-full"
      style={{ perspective: "1100px" }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div
        ref={cardRef}
        style={{
          transform: tilt.hovered
            ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-6px) scale(1.015)`
            : "rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)",
          transition: tilt.hovered
            ? "transform 90ms ease-out"
            : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
          transformStyle: "preserve-3d",
        }}
        className={cn(
          "relative flex h-full flex-col rounded-[28px] p-[1.5px]",
          featured
            ? "pricing-beam-border shadow-[0_24px_64px_rgba(232,126,161,0.34)]"
            : "bg-gradient-to-b from-[#f6e0e2]/45 via-white/15 to-[#f48fb1]/25 shadow-[0_20px_54px_rgba(0,0,0,0.42)]",
          className,
        )}
      >
        <div
          className={cn(
            "relative flex h-full flex-col overflow-hidden rounded-[26.5px] p-6 backdrop-blur-xl sm:p-7",
            featured
              ? "bg-gradient-to-b from-[#3f2c31]/92 via-[#2f2424]/94 to-[#241d1c]/96"
              : "bg-gradient-to-b from-[#2e2625]/88 via-[#26201f]/90 to-[#1f1a19]/92",
          )}
        >
          {/* Reflejo especular dinámico siguiendo el cursor */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[26.5px] transition-opacity duration-300"
            style={{
              opacity: tilt.hovered ? 1 : 0,
              background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(246,224,226,0.22), rgba(244,143,177,0.08) 42%, transparent 74%)`,
            }}
          />

          {/* Brillo superior sutil */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#f6e0e2]/70 to-transparent"
          />

          <div className="relative z-10 flex h-full flex-col">{children}</div>
        </div>
      </div>
    </div>
  );
}
