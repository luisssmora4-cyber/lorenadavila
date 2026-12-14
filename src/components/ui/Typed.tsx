import { useEffect, useMemo, useRef, useState } from "react";
import { prefersReducedMotion } from "@/hooks/useInView";

export interface Seg {
  text: string;
  bold?: boolean;
  className?: string;
}

interface Props {
  segments: Seg[];
  start?: boolean;
  speed?: number;
  delayMs?: number;
  className?: string;
  boldClass?: string;
  lightClass?: string;
  onDone?: () => void;
  keepCaret?: boolean;
  as?: "p" | "h1" | "h2" | "h3" | "span" | "div";
}

/** Escritura estilo Mac/laptop con ritmo humano orgánico y reserva de altura sin saltos. */
export function Typed({
  segments,
  start = true,
  speed = 30,
  delayMs = 120,
  className,
  boldClass = "font-semibold",
  lightClass = "font-normal",
  onDone,
  keepCaret = false,
  as: Tag = "p",
}: Props) {
  const full = useMemo(() => segments.map((s) => s.text).join(""), [segments]);
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    setN(0);
    setDone(false);
  }, [full]);

  useEffect(() => {
    if (!start) return;
    if (prefersReducedMotion()) {
      setN(full.length);
      setDone(true);
      doneRef.current?.();
      return;
    }

    const times: number[] = [];
    let acc = delayMs;
    for (let k = 0; k < full.length; k++) {
      times.push(acc);
      const ch = full[k];
      let d = speed * (0.58 + Math.random() * 0.82);
      if (",;·".includes(ch)) d += 120;
      else if (".!?".includes(ch)) d += 210;
      else if (ch === "\n") d += 160;
      acc += d;
    }

    const t0 = performance.now();
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const elapsed = performance.now() - t0;
      while (i < full.length && times[i] <= elapsed) i += 1;
      setN(i);
      if (i >= full.length) {
        setDone(true);
        doneRef.current?.();
        return;
      }
      timer = setTimeout(tick, Math.max(12, times[i] - elapsed));
    };
    timer = setTimeout(tick, delayMs);
    return () => clearTimeout(timer);
  }, [start, full, speed, delayMs]);

  const render = (limit: number) => {
    let used = 0;
    return segments.map((s, i) => {
      const take = Math.max(0, Math.min(s.text.length, limit - used));
      used += s.text.length;
      if (take === 0) return null;
      const w = s.bold === undefined ? "" : s.bold ? boldClass : lightClass;
      return (
        <span key={i} className={`${w} ${s.className ?? ""}`}>
          {s.text.slice(0, take)}
        </span>
      );
    });
  };

  const showCaret = start && (!done || keepCaret);

  return (
    <Tag className={`relative ${className ?? ""}`} aria-label={full}>
      <span aria-hidden className="invisible block select-none whitespace-pre-line">
        {segments.map((s, i) => (
          <span key={i} className={s.bold === undefined ? "" : s.bold ? boldClass : lightClass}>
            {s.text}
          </span>
        ))}
      </span>
      <span aria-hidden className="absolute inset-0 block whitespace-pre-line">
        {render(n)}
        {showCaret && <span className="caret" />}
      </span>
    </Tag>
  );
}

export function mdSegs(src: string): Seg[] {
  return src
    .split("**")
    .map((t, i) => ({ text: t, bold: i % 2 === 1 }))
    .filter((s) => s.text.length);
}
