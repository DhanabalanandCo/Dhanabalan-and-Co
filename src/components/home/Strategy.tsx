"use client";

import { useState } from "react";
import { Badge } from "@/components/Badge";
import { Reveal } from "@/components/Reveal";
import { Coin } from "@/components/home/Coin";
import { strategy } from "@/data/site";
import type { IconName } from "@/components/Icon";

/** Dark "Investment Strategy" section with a vertical step list and a
 *  stacked 3D coin column. The active step's coin glows orange. */
export function Strategy() {
  const [active, setActive] = useState(1);

  return (
    <section className="w-full bg-ink py-20 tablet:py-28">
      <div className="shell flex flex-col gap-14">
        <Reveal className="flex flex-col gap-6">
          <Badge tone="light">{strategy.badge}</Badge>
          <h2 className="t-h2 max-w-[18ch]" style={{ color: "#fbfbfb" }}>
            {strategy.heading}
          </h2>
          <p className="t-body-lg max-w-[58ch]" style={{ color: "rgba(251,251,251,0.7)" }}>
            {strategy.intro}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 desktop:grid-cols-2 desktop:gap-16">
          {/* Step list (left) */}
          <div className="flex flex-col border-t" style={{ borderColor: "rgba(251,251,251,0.15)" }}>
            {strategy.steps.map((s, i) => {
              const isActive = i === active;
              return (
                <button
                  key={s.no}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={isActive}
                  className="group flex flex-col gap-3 border-b py-7 text-left transition-opacity duration-500"
                  style={{
                    borderColor: "rgba(251,251,251,0.15)",
                    opacity: isActive ? 1 : 0.45,
                  }}
                >
                  <span className="t-label" style={{ color: "#b8b8b8" }}>
                    {s.no}
                  </span>
                  <h3 className="t-h3" style={{ color: "#fbfbfb" }}>
                    {s.title}
                  </h3>
                  <p
                    className="t-body-lg max-w-[52ch] transition-opacity duration-500"
                    style={{
                      color: "rgba(251,251,251,0.7)",
                      opacity: isActive ? 1 : 0,
                      height: isActive ? "auto" : 0,
                      overflow: "hidden",
                    }}
                  >
                    {s.body}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Coin stack (right) */}
          <div className="flex flex-col items-center justify-center gap-2">
            {strategy.steps.map((s, i) => (
              <div
                key={s.no}
                className="w-full max-w-[360px]"
                style={{
                  transform: i === active ? "scale(1.06)" : "scale(1)",
                  transition: "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <Coin icon={s.coin as IconName} active={i === active} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
