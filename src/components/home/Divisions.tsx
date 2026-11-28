import { Badge } from "@/components/Badge";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { divisions } from "@/data/site";
import type { IconName } from "@/components/Icon";

/** Dark "Divisions" section: a 3-column grid of the six in-house
 *  service divisions, each with an orange line icon. */
export function Divisions() {
  return (
    <section id="Modalities" className="w-full bg-ink py-20 tablet:py-28">
      <div className="shell flex flex-col gap-16">
        <Reveal className="flex flex-col gap-6">
          <Badge tone="light">{divisions.badge}</Badge>
          <h2 className="t-h2 max-w-[18ch]" style={{ color: "#fbfbfb" }}>
            {divisions.heading}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-x-10 gap-y-14 tablet:grid-cols-2 desktop:grid-cols-3">
          {divisions.items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 80}
              className="flex flex-col gap-5"
            >
              <span
                className="block"
                style={{ color: "var(--accent)", width: 48, height: 48 }}
              >
                <Icon name={item.icon as IconName} className="h-full w-full" strokeWidth={1.5} />
              </span>
              <h3 className="t-stat" style={{ color: "#fbfbfb" }}>
                {item.title}
              </h3>
              <p className="t-body-lg max-w-[40ch]" style={{ color: "rgba(251,251,251,0.7)" }}>
                {item.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
