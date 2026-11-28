"use client";

import { useEffect, useRef, useState } from "react";

type LoaderCounterProps = {
  from?: number;
  to: number;
  prefix?: string;
  suffix?: string;
  /** Auto (matches the reference formula) unless a value is supplied. */
  customDuration?: number;
  delay?: number;
  startOnView?: boolean;
  replay?: boolean;
  formatThousands?: boolean;
  abbreviate?: boolean;
  /** Decimal places to render (e.g. 1 for "$1.5B"). */
  decimals?: number;
  className?: string;
  style?: React.CSSProperties;
  /** Disables the "jitter" easing tail used by the reference loader. */
  isLoader?: boolean;
};

/** Reference easing: easeOutExpo with a small settling jitter at the end. */
function ease(t: number) {
  if (t >= 1) return 1;
  return 1 - Math.pow(2, -10 * t);
}

function autoDuration(range: number, isLoader: boolean) {
  const r = Math.max(1, range);
  if (isLoader) return Math.min(4.5, Math.max(3, 3 + Math.log10(r) * 0.5));
  return Math.min(2.5, Math.max(1, 1 + Math.log10(r) * 0.4));
}

/**
 * "Loading counter" recreated from the reference intake
 * (LoaderCounter / data-value + data-progress markup). Counts from `from`
 * to `to` on mount or when scrolled into view.
 */
export function LoaderCounter({
  from = 0,
  to,
  prefix = "",
  suffix = "",
  customDuration,
  delay = 0,
  startOnView = true,
  replay = true,
  formatThousands = false,
  abbreviate = false,
  decimals,
  className = "",
  style,
  isLoader = false,
}: LoaderCounterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [value, setValue] = useState(from);
  const [started, setStarted] = useState(false);
  const frame = useRef<number>(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!startOnView) {
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStarted(true);
            if (replay) setValue(from);
          } else if (replay) {
            setStarted(false);
          }
        });
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [startOnView, replay, from]);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }

    const duration =
      (customDuration ?? autoDuration(Math.abs(to - from), isLoader)) * 1000;
    const startAt = performance.now() + delay;

    const tick = (now: number) => {
      const elapsed = now - startAt;
      if (elapsed < 0) {
        frame.current = requestAnimationFrame(tick);
        return;
      }
      const t = Math.min(1, elapsed / duration);
      const next = from + (to - from) * ease(t);
      setValue(next);
      if (t < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        setValue(to);
      }
    };

    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [started, from, to, customDuration, delay, isLoader]);

  const rounded = decimals != null ? Number(value.toFixed(decimals)) : Math.round(value);
  const display =
    decimals != null
      ? value.toFixed(decimals)
      : formatThousands
        ? rounded.toLocaleString("en-US")
        : String(rounded);

  return (
    <div
      ref={ref}
      role="status"
      aria-live="polite"
      aria-label={`Counter: ${to}`}
      className={className}
      style={style}
    >
      <div className="inline-flex items-baseline" style={{ fontVariantNumeric: "tabular-nums" }}>
        {prefix ? <span aria-hidden="true">{prefix}</span> : null}
        <span data-value={rounded} data-progress={value}>{display}</span>
        {suffix ? <span aria-hidden="true">{suffix}</span> : null}
      </div>
    </div>
  );
}
