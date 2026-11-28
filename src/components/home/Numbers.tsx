import { ArrowButton } from "@/components/ArrowButton";
import { Badge } from "@/components/Badge";
import { LoaderCounter } from "@/components/LoaderCounter";
import { Reveal } from "@/components/Reveal";
import { hero, stats } from "@/data/site";

/** Light "proven record" section: heading + animated counters + CTA. */
export function Numbers() {
  return (
    <section className="w-full bg-paper py-20 tablet:py-28">
      <div className="shell flex flex-col gap-16">
        <Reveal className="flex flex-col gap-6">
          <Badge>{stats.badge}</Badge>
          <h2 className="t-h2 max-w-[20ch]">{stats.heading}</h2>
          <p className="t-body-lg max-w-[58ch] text-muted">{stats.intro}</p>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 tablet:grid-cols-3 tablet:gap-8">
          {stats.items.map((item, i) => (
            <Reveal
              key={item.label}
              delay={i * 120}
              className="flex flex-col gap-6 border-t border-line pt-8"
            >
              <LoaderCounter
                from={item.from}
                to={item.to}
                prefix={item.prefix}
                suffix={item.suffix}
                decimals={item.decimals}
                formatThousands={item.to >= 1000}
                className="t-h2"
                style={{ color: "#0a0501" }}
              />
              <p className="t-body max-w-[24ch] text-muted">{item.label}</p>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <ArrowButton href="/contact">{hero.cta}</ArrowButton>
        </Reveal>
      </div>
    </section>
  );
}
