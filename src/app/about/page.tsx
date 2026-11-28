import type { Metadata } from "next";
import { Badge } from "@/components/Badge";
import { Closing } from "@/components/home/Closing";
import { LoaderCounter } from "@/components/LoaderCounter";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { about, pageMeta, stats } from "@/data/site";

export const metadata: Metadata = pageMeta.about;

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={about.title}
        intro={about.intro}
        image={about.team.hero}
        tone="light"
      />

      {/* Our story */}
      <section className="w-full bg-paper py-20 tablet:py-28">
        <div className="shell grid grid-cols-1 gap-12 desktop:grid-cols-2 desktop:gap-16">
          <Reveal className="flex flex-col gap-6">
            <Badge>{about.story.badge}</Badge>
            <h2 className="t-h2 max-w-[18ch]">{about.story.heading}</h2>
            <p className="t-body-lg max-w-[56ch] text-muted">{about.story.body}</p>
          </Reveal>
          <Reveal delay={120}>
            <div className="w-full overflow-hidden rounded-[10px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={about.team.storyImage}
                alt={about.story.heading}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our journey + counters */}
      <section className="w-full bg-paper pb-20 tablet:pb-28">
        <div className="shell flex flex-col gap-16">
          <div className="grid grid-cols-1 gap-12 desktop:grid-cols-2 desktop:gap-16">
            <Reveal className="flex flex-col gap-6">
              <Badge>{about.journey.badge}</Badge>
              <h2 className="t-h2 max-w-[18ch]">{about.journey.heading}</h2>
              <p className="t-body-lg max-w-[56ch] text-muted">{about.journey.body}</p>
            </Reveal>
            <Reveal delay={120}>
              <div className="w-full overflow-hidden rounded-[10px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={about.team.journeyImage}
                  alt={about.journey.heading}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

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
        </div>
      </section>

      {/* Team */}
      <section className="w-full bg-ink py-20 tablet:py-28">
        <div className="shell flex flex-col gap-16">
          <Reveal className="flex flex-col gap-6">
            <Badge tone="light">{about.team.badge}</Badge>
            <h2 className="t-h2 max-w-[20ch]" style={{ color: "#fbfbfb" }}>
              {about.team.heading}
            </h2>
            <p className="t-body-lg max-w-[62ch]" style={{ color: "rgba(251,251,251,0.7)" }}>
              {about.team.intro}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-x-8 gap-y-12 tablet:grid-cols-2 desktop:grid-cols-3">
            {about.team.members.map((member, i) => (
              <Reveal key={`${member.name}-${i}`} delay={(i % 3) * 100} className="flex flex-col gap-5">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[10px] bg-[rgba(251,251,251,0.06)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.img}
                    alt={member.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="t-stat" style={{ color: "#fbfbfb" }}>
                    {member.name}
                  </h3>
                  <p className="t-label" style={{ color: "#b8b8b8" }}>
                    {member.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Closing />
    </>
  );
}
