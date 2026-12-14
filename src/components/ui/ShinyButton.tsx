import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ShinyButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

/**
 * Shiny Button (inspirado en 21st.dev · designali-in/shiny-button) adaptado al rosado editorial:
 * Haz de luz diagonal continuo + relieve cristalino + brillo rosado suave.
 */
export function ShinyButton({ children, className, type = "button", ...props }: ShinyButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "lorena-shiny-btn inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-white sm:px-10 sm:py-4.5 sm:text-[15px]",
        className,
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2.5 drop-shadow-[0_1px_2px_rgba(110,20,54,0.38)]">
        {children}
      </span>
    </button>
  );
}
