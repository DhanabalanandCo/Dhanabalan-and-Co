"use client";

import { useState } from "react";

export type AccordionItem = { no: string; q: string; a: string };

/** FAQ accordion matching the reference's numbered, rule-separated list. */
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="flex flex-col border-t border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.no} className="border-b border-line">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-start justify-between gap-8 py-7 text-left"
            >
              <span className="flex items-baseline gap-5">
                <span className="t-label text-muted">{item.no}</span>
                <span className="t-stat max-w-[30ch]">{item.q}</span>
              </span>
              <span
                className="mt-1 block shrink-0 text-accent transition-transform duration-300"
                style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                aria-hidden="true"
              >
                <svg viewBox="0 0 16 16" className="h-4 w-4 fill-current">
                  <path d="M7 1h2v6h6v2H9v6H7V9H1V7h6V1z" />
                </svg>
              </span>
            </button>
            <div
              className="grid transition-all duration-500 ease-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="t-body-lg max-w-[70ch] pb-8 pl-[3.1rem] text-muted">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
