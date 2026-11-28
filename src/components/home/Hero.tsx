"use client";

import { useEffect, useState } from "react";
import { ArrowButton } from "@/components/ArrowButton";
import { StaggeredText } from "@/components/StaggeredText";
import { hero, publicAsset } from "@/data/site";

/**
 * Home hero — full-viewport looping background video, the "100%" / cycling
 * headline, the two supporting lines and the primary CTA.
 */
export function Hero() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShown(true), 150);
    return () => clearTimeout(t);
  }, []);

  const step = (i: number) => ({
    opacity: shown ? 1 : 0.001,
    transform: shown ? "none" : "translateY(40px)",
    transition: `opacity 900ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 120}ms, transform 900ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 120}ms`,
  });

  return (
    <section className="relative flex h-screen w-full flex-col justify-end overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <video
          src={publicAsset("/assets/videos/hero.mp4")}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
          style={{ backgroundColor: "#0a0501" }}
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{ background: "linear-gradient(#5454542b 27%, #0000004d 100%)" }}
      />

      <div className="shell relative z-[3] grid grid-cols-1 items-end gap-8 pb-9 desktop:grid-cols-2 desktop:gap-16">
        <div style={step(0)}>
          <h1 className="t-h1" style={{ color: "#fbfbfb" }}>
            {hero.prefix}
          </h1>
          <h1 className="t-h1" style={{ color: "#fbfbfb" }}>
            <StaggeredText words={hero.cycle} />
          </h1>
        </div>

        <div className="flex flex-col items-start gap-8" style={step(1)}>
          {hero.lines.map((line) => (
            <p key={line} className="t-body-lg max-w-[46ch]" style={{ color: "#fbfbfb" }}>
              {line}
            </p>
          ))}
          <div style={step(2)}>
            <ArrowButton href="/contact">{hero.cta}</ArrowButton>
          </div>
        </div>
      </div>
    </section>
  );
}
