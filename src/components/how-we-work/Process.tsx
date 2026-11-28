"use client";

import { useState } from "react";
import { Badge } from "@/components/Badge";
import { Reveal } from "@/components/Reveal";
import { howWeWork, publicAsset } from "@/data/site";

const IMAGES = [
  publicAsset("/assets/images/hww-02.webp"),
  publicAsset("/assets/images/hww-03.webp"),
  publicAsset("/assets/images/hww-04.webp"),
  publicAsset("/assets/images/hww-05.webp"),
];

/** "Our process" — number-led accordion with a crossfading step image. */
export function Process() {
  const [active, setActive] = useState(0);

  return (
    <section className="w-full bg-paper py-20 tablet:py-28">
      <div className="shell flex flex-col gap-14">
        <Reveal className="flex flex-col gap-6">
          <Badge>{howWeWork.processBadge}</Badge>
          <h2 className="t-h2 max-w-[20ch]">{howWeWork.processHeading}</h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 desktop:grid-cols-2 desktop:gap-16">
          <Reveal className="order-2 desktop:order-1">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[rgba(10,5,1,0.04)]">
              {IMAGES.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={src}
                  alt={howWeWork.steps[i]?.title ?? ""}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
                  style={{ opacity: i === active ? 1 : 0 }}
                />
              ))}
            </div>
          </Reveal>

          <div className="order-1 flex flex-col border-t border-line desktop:order-2">
            {howWeWork.steps.map((step, i) => {
              const isOpen = i === active;
              return (
                <div key={step.no} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-6 py-6 text-left"
                  >
                    <span className="t-label text-muted">{step.no}</span>
                    <span
                      className="t-stat transition-opacity duration-300"
                      style={{ opacity: isOpen ? 1 : 0.45 }}
                    >
                      {step.title}
                    </span>
                  </button>
                  <div
                    className="grid transition-all duration-500 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="t-body-lg max-w-[58ch] pb-8 pl-[3.1rem] text-muted">{step.body}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
