import type { Metadata } from "next";
import { Badge } from "@/components/Badge";
import { Closing } from "@/components/home/Closing";
import { PageHero } from "@/components/PageHero";
import { PropertiesGrid } from "@/components/properties/PropertiesGrid";
import { Reveal } from "@/components/Reveal";
import { pageMeta, propertiesPage } from "@/data/site";

export const metadata: Metadata = pageMeta.properties;

export default function PropertiesPage() {
  return (
    <>
      <PageHero title={propertiesPage.title} intro={propertiesPage.intro} />

      <section className="w-full bg-paper pb-16 tablet:pb-20">
        <div className="shell flex flex-col gap-10">
          <Reveal className="flex flex-col gap-6">
            <Badge>{propertiesPage.badge}</Badge>
            <h2 className="t-h2 max-w-[20ch]">{propertiesPage.heading}</h2>
          </Reveal>
          <Reveal delay={120} className="flex flex-col gap-5 border-t border-line pt-8">
            <h3 className="t-h3 max-w-[22ch]">{propertiesPage.subheading}</h3>
            <p className="t-body-lg max-w-[70ch] text-muted">{propertiesPage.subcopy}</p>
          </Reveal>
        </div>
      </section>

      <PropertiesGrid />

      <Closing />
    </>
  );
}
