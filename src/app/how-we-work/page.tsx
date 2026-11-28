import type { Metadata } from "next";
import { Accordion } from "@/components/Accordion";
import { ArrowButton } from "@/components/ArrowButton";
import { Badge } from "@/components/Badge";
import { Closing } from "@/components/home/Closing";
import { PageHero } from "@/components/PageHero";
import { Process } from "@/components/how-we-work/Process";
import { Reveal } from "@/components/Reveal";
import { howWeWork, pageMeta, publicAsset } from "@/data/site";

export const metadata: Metadata = pageMeta.howWeWork;

export default function HowWeWorkPage() {
  const { principles, edge, faq } = howWeWork;

  return (
    <>
      <PageHero title={howWeWork.title} intro={howWeWork.intro} />

      {/* Wide image band */}
      <section className="w-full bg-paper">
        <div className="shell">
          <Reveal>
            <div className="w-full overflow-hidden rounded-[10px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={publicAsset("/assets/images/hww-01.webp")}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <Process />

      {/* Underwriting statement */}
      <section className="w-full bg-paper pb-20 tablet:pb-28">
        <div className="shell">
          <Reveal>
            <h2 className="t-h2 max-w-[22ch]">{howWeWork.underwriting}</h2>
          </Reveal>
        </div>
      </section>

      {/* Principles */}
      <section className="w-full bg-ink py-20 tablet:py-28">
        <div className="shell flex flex-col gap-16">
          <Reveal className="flex flex-col gap-6">
            <Badge tone="light">{principles.badge}</Badge>
            <h2 className="t-h2 max-w-[20ch]" style={{ color: "#fbfbfb" }}>
              {principles.heading}
            </h2>
            <p className="t-body-lg max-w-[62ch]" style={{ color: "rgba(251,251,251,0.7)" }}>
              {principles.intro}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 tablet:grid-cols-3">
            {principles.items.map((item, i) => (
              <Reveal
                key={item.no}
                delay={i * 120}
                className="flex flex-col gap-5 border-t border-[rgba(251,251,251,0.15)] pt-8"
              >
                <span className="t-label" style={{ color: "#b8b8b8" }}>
                  {item.no}
                </span>
                <h3 className="t-h3" style={{ color: "#fbfbfb" }}>
                  {item.title}
                </h3>
                <p className="t-body-lg max-w-[42ch]" style={{ color: "rgba(251,251,251,0.7)" }}>
                  {item.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our edge — comparison table */}
      <section className="w-full bg-paper py-20 tablet:py-28">
        <div className="shell flex flex-col gap-16">
          <Reveal className="flex flex-col gap-6">
            <Badge>{edge.badge}</Badge>
            <h2 className="t-h2 max-w-[20ch]">{edge.heading}</h2>
            <p className="t-body-lg max-w-[62ch] text-muted">{edge.intro}</p>
            <ArrowButton href="/contact">{edge.cta}</ArrowButton>
          </Reveal>

          <Reveal className="flex flex-col">
            <div className="grid grid-cols-1 gap-4 border-t border-line py-6 tablet:grid-cols-[12rem_1fr_1fr]">
              <span />
              {edge.columns.map((col) => (
                <span key={col} className="t-label text-muted">
                  {col}
                </span>
              ))}
            </div>
            {edge.rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-4 border-t border-line py-8 tablet:grid-cols-[12rem_1fr_1fr]"
              >
                <span className="t-stat">{row.label}</span>
                <p className="t-body-lg max-w-[46ch] text-muted">{row.left}</p>
                <p className="t-body-lg max-w-[46ch]">{row.right}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full bg-paper pb-20 tablet:pb-28">
        <div className="shell flex flex-col gap-14">
          <Reveal className="flex flex-col gap-6">
            <Badge>{faq.badge}</Badge>
            <h2 className="t-h2 max-w-[20ch]">{faq.heading}</h2>
            <p className="t-body-lg max-w-[62ch] text-muted">{faq.intro}</p>
          </Reveal>
          <Reveal>
            <Accordion items={faq.items} />
          </Reveal>
        </div>
      </section>

      <Closing />
    </>
  );
}
