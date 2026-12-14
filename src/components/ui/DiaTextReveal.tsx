import { cn } from "@/lib/utils";
import {
  animate,
  type MotionProps,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import {
  type ComponentType,
  type ElementType,
  type ReactNode,
  type Ref,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type EaseValue =
  | "linear"
  | "easeIn"
  | "easeOut"
  | "easeInOut"
  | readonly [number, number, number, number];

export interface DiaTextRevealProps {
  as?: ElementType;
  className?: string;
  colors?: string[];
  delay?: number;
  direction?: "ltr" | "rtl";
  duration?: number;
  ease?: EaseValue;
  onComplete?: () => void;
  once?: boolean;
  start?: boolean;
  startOnView?: boolean;
  text: string;
  textColor?: string;
}

const DEFAULT_EASE: EaseValue = [0.23, 1, 0.32, 1];

function buildGradient(colors: string[], textColor: string, angle: number) {
  const bandStart = 40;
  const bandEnd = 60;
  const stops = colors.map((color, index) => {
    const t = colors.length === 1 ? 0.5 : index / (colors.length - 1);
    const pct = bandStart + t * (bandEnd - bandStart);
    return `${color} ${pct}%`;
  });

  return `linear-gradient(${angle}deg, ${textColor} 0%, ${textColor} 33.33%, ${stops.join(", ")}, transparent 66.67%, transparent 100%)`;
}

/** Dia Text Reveal (idéntico al efecto de Quiénes somos en RangoT4): barrido cromático suave que escribe el texto. */
export function DiaTextReveal({
  text,
  colors = ["#f6e0e2", "#f48fb1", "#e87ea1", "#ffd6e7", "#c94e7c"],
  textColor = "currentColor",
  direction = "ltr",
  duration = 0.65,
  delay = 0,
  ease = DEFAULT_EASE,
  start,
  startOnView = true,
  once = true,
  onComplete,
  as: Component = "span",
  className,
}: DiaTextRevealProps) {
  const elementRef = useRef<HTMLElement>(null);
  const isInView = useInView(elementRef, { once });
  const prefersReducedMotion = useReducedMotion();
  const triggered = start !== undefined ? start : !startOnView || isInView;
  const canAnimate = !prefersReducedMotion && triggered;

  const [settled, setSettled] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const sweep = useMotionValue(100);
  const textOpacity = useMotionValue(0);
  const backgroundPosition = useTransform(sweep, (v) => `${v}% 50%`);
  const angle = direction === "rtl" ? 270 : 90;

  const stopAnim = useCallback(() => {
    sweep.stop();
    textOpacity.stop();
  }, [sweep, textOpacity]);

  useEffect(() => {
    stopAnim();
    setSettled(false);
    sweep.set(100);
    textOpacity.set(0);

    if (prefersReducedMotion) {
      setSettled(true);
      onCompleteRef.current?.();
      return stopAnim;
    }

    if (canAnimate) {
      animate(sweep, 0, {
        duration,
        delay,
        ease,
        onComplete() {
          setSettled(true);
          onCompleteRef.current?.();
        },
      });
      animate(textOpacity, 1, {
        duration: Math.min(duration, 0.36),
        delay,
        ease,
      });
    }

    return stopAnim;
  }, [canAnimate, text, prefersReducedMotion, stopAnim, sweep, textOpacity, duration, delay, ease]);

  const MotionComponent = useMemo(
    () =>
      motion.create(Component as never) as ComponentType<
        MotionProps & {
          children?: ReactNode;
          className?: string;
          ref?: Ref<HTMLElement>;
        }
      >,
    [Component],
  );

  const resolvedColor = textColor === "currentColor" ? "inherit" : textColor;

  return (
    <MotionComponent
      className={cn(settled ? "inline" : "inline bg-clip-text [box-decoration-break:clone]", className)}
      ref={elementRef}
      style={
        prefersReducedMotion || settled
          ? { color: resolvedColor, opacity: 1 }
          : {
              color: resolvedColor,
              WebkitTextFillColor: "transparent",
              backgroundImage: buildGradient(colors, textColor, angle),
              backgroundSize: "300% 100%",
              backgroundPosition,
              opacity: textOpacity,
            }
      }
    >
      {text}
    </MotionComponent>
  );
}
