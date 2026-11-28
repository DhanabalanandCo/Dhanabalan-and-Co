"use client";

import { useEffect, useRef, useState } from "react";

type StaggeredTextProps = {
  /** Words the heading cycles through, e.g. ["Tax Benefits", "Ownership"]. */
  words: string[];
  className?: string;
  /** Milliseconds each word stays on screen. */
  holdMs?: number;
  style?: React.CSSProperties;
};

/**
 * Per-character "staggered cycle" heading, recreated from the reference
 * (Framer Staggered Cycle component). Each word's letters roll in from
 * below one after another, hold, then roll out.
 */
export function StaggeredText({
  words,
  className = "",
  holdMs = 2200,
  style,
}: StaggeredTextProps) {
  const [index, setIndex] = useState(0);
  const [animateIn, setAnimateIn] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const run = () => {
      setAnimateIn(false);
      timer.current = setTimeout(
        () => {
          setIndex((i) => (i + 1) % words.length);
          setAnimateIn(true);
          timer.current = setTimeout(run, holdMs);
        },
        // exit duration
        520,
      );
    };

    timer.current = setTimeout(run, holdMs);
    return () => clearTimeout(timer.current);
  }, [words, holdMs]);

  const word = words[index];
  const longest = words.reduce((a, b) => (a.length >= b.length ? a : b), "");

  return (
    <span
      className={`relative inline-block overflow-hidden align-top ${className}`}
      style={style}
      aria-label={words.join(" or ")}
    >
      {/* Invisible sizer keeps the widest word's footprint to avoid reflow. */}
      <span className="invisible block whitespace-pre" aria-hidden="true">
        {longest}
      </span>

      <span className="absolute inset-0 flex">
        {word.split("").map((char, i) => (
          <span key={`${word}-${i}`} className="inline-block overflow-hidden">
            <span
              className="inline-block whitespace-pre"
              style={{
                transform: animateIn ? "translateY(0%)" : "translateY(-105%)",
                opacity: animateIn ? 1 : 0,
                transition: `transform 520ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 22}ms, opacity 520ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 22}ms`,
              }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
