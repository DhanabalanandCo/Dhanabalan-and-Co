"use client";

import { useState } from "react";
import { Badge } from "@/components/Badge";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { deals, portfolioHome } from "@/data/site";
import type { Deal } from "@/data/site";
import Link from "next/link";

const PER_SLIDE = 2;

/** A single property card inside the carousel: full-bleed image with the
 *  property name overlaid at the top and location/type meta at the bottom. */
function CarouselCard({ deal }: { deal: Deal }) {
  return (
    <Link
      href={`/properties/${deal.slug}`}
      className="group relative block aspect-[1501/1048] w-full overflow-hidden rounded-[10px]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={deal.img}
        alt={deal.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.35)] via-transparent to-[rgba(0,0,0,0.6)]" />

      {/* Name at top */}
      <h3
        className="t-h3 absolute left-6 top-6 max-w-[80%]"
        style={{ color: "#fbfbfb" }}
      >
        {deal.name}
      </h3>

      {/* Meta at bottom */}
      <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <span className="t-label flex items-center gap-2" style={{ color: "rgba(251,251,251,0.7)" }}>
            <Icon name="search" className="h-4 w-4" strokeWidth={1.5} />
            LOCATION
          </span>
          <span className="t-body-lg" style={{ color: "#fbfbfb" }}>
            {deal.location}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="t-label flex items-center gap-2" style={{ color: "rgba(251,251,251,0.7)" }}>
            <Icon name="building" className="h-4 w-4" strokeWidth={1.5} />
            TYPE
          </span>
          <span className="t-body-lg" style={{ color: "#fbfbfb" }}>
            {deal.type}
          </span>
        </div>
      </div>
    </Link>
  );
}

/** Dark "Deals Closed" section with a 2-up carousel, arrow buttons and
 *  dot indicators, matching the reference portfolio slider. */
export function Portfolio() {
  const slides = Math.ceil(deals.length / PER_SLIDE);
  const [index, setIndex] = useState(0);

  const go = (next: number) => {
    setIndex((next + slides) % slides);
  };

  const visibleDeals = deals.slice(index * PER_SLIDE, index * PER_SLIDE + PER_SLIDE);

  return (
    <section id="portfolio" className="w-full overflow-hidden bg-paper py-20 tablet:py-28">
      <div className="shell flex flex-col gap-6">
        <Reveal className="flex flex-col gap-6">
          <Badge>{portfolioHome.badge}</Badge>
          <h2 className="t-h2 max-w-[16ch]">{portfolioHome.heading}</h2>
          <p className="t-body-lg max-w-[58ch] text-muted">{portfolioHome.intro}</p>
        </Reveal>
      </div>

      <div className="shell mt-14">
        <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2">
          {visibleDeals.map((deal) => (
            <CarouselCard key={deal.slug} deal={deal} />
          ))}
        </div>

        {/* Arrow navigation */}
        <div className="mt-8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous slide"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-paper transition-colors duration-300 hover:bg-[var(--accent-live)]"
          >
            <Icon name="arrow-left" className="h-5 w-5" strokeWidth={2} />
          </button>

          {/* Dot indicators */}
          <div className="flex items-center gap-2.5">
            {Array.from({ length: slides }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Slide ${i + 1}`}
                aria-current={i === index}
                className="block rounded-full transition-colors duration-300"
                style={{
                  width: 10,
                  height: 10,
                  background: i === index ? "var(--accent)" : "rgba(10,5,1,0.2)",
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next slide"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-paper transition-colors duration-300 hover:bg-[var(--accent-live)]"
          >
            <Icon name="arrow-right" className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}
