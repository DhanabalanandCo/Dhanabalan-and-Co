"use client";

import { useMemo, useState } from "react";
import { DealCard } from "@/components/DealCard";
import { additionalDeals, deals, propertiesPage } from "@/data/site";

/** Filterable portfolio grid with a "Load More" expansion. */
export function PropertiesGrid() {
  const [filter, setFilter] = useState(propertiesPage.filters[0]);
  const [expanded, setExpanded] = useState(false);

  const all = useMemo(() => [...deals, ...additionalDeals], []);

  const visible = useMemo(() => {
    const base = expanded ? all : deals;
    if (filter === propertiesPage.filters[0]) return base;
    return base.filter((d) => d.type.toLowerCase() === filter.toLowerCase());
  }, [filter, expanded, all]);

  return (
    <section className="w-full bg-paper pb-20 tablet:pb-28">
      <div className="shell flex flex-col gap-12">
        <div className="flex flex-wrap gap-3">
          {propertiesPage.filters.map((f) => {
            const isActive = f === filter;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={isActive}
                className={`t-nav rounded-pill border px-5 py-3 transition-colors duration-200 ${
                  isActive
                    ? "border-transparent bg-accent text-paper"
                    : "border-line text-ink hover:border-ink"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 tablet:grid-cols-2 desktop:grid-cols-3">
          {visible.map((deal, i) => (
            <DealCard key={deal.slug} deal={deal} tone="dark" priority={i < 3} />
          ))}
        </div>

        {!expanded ? (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="t-nav rounded-pill border border-line px-6 py-3 transition-colors duration-200 hover:border-ink"
            >
              Load More
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
