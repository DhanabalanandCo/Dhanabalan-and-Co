"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { accessPoints } from "@/data/site";
import type { IconName } from "@/components/Icon";

const HEADING = "Where Capital Becomes Ownership";

/** Per-character reveal heading (the reference staggers every letter). */
function PerLetterHeading({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <h2 ref={ref} className="t-h2 flex flex-wrap justify-center" aria-label={text}>
      {text.split("").map((char, i) => (
        <span key={i} className="inline-block overflow-hidden" aria-hidden="true">
          <span
            className="inline-block whitespace-pre"
            style={{
              transform: shown ? "none" : "translateY(105%)",
              opacity: shown ? 1 : 0,
              transition: `transform 700ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 28}ms, opacity 700ms ease ${i * 28}ms`,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        </span>
      ))}
    </h2>
  );
}

/** Light full-height section: heading + the two access/terms cards. */
export function Storytelling() {
  return (
    <section className="flex w-full items-center justify-center bg-paper py-24 desktop:min-h-[80vh] desktop:py-0">
      <div className="shell flex flex-col items-center gap-16">
        <PerLetterHeading text={HEADING} />

        <div className="grid w-full grid-cols-1 gap-6 desktop:grid-cols-2 desktop:gap-10">
          {accessPoints.map((point, i) => (
            <Reveal
              key={point.no}
              delay={i * 120}
              className="flex flex-col gap-6 rounded-[10px] border border-line p-8 desktop:p-12"
            >
              <div className="flex items-start justify-between gap-6">
                <span
                  className="block"
                  style={{ color: "var(--accent)", width: 40, height: 40 }}
                >
                  <Icon name={point.icon as IconName} className="h-full w-full" strokeWidth={1.5} />
                </span>
                <span className="t-label text-muted">{point.no}</span>
              </div>
              <h3 className="t-h3 max-w-[18ch]">{point.title}</h3>
              <p className="t-body-lg max-w-[52ch]">{point.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
