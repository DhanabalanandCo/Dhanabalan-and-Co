import { Badge } from "@/components/Badge";
import { Reveal } from "@/components/Reveal";
import { tenants } from "@/data/site";

/** Tenant-logo marquee. Logos use mix-blend multiply like the reference. */
export function Tenants() {
  const row = [...tenants, ...tenants];

  return (
    <section id="about-us" className="w-full overflow-hidden bg-paper py-20 tablet:py-28">
      <div className="shell flex flex-col items-center gap-10">
        <Reveal className="flex flex-col items-center gap-6 text-center">
          <Badge>Our Tenants</Badge>
        </Reveal>
      </div>

      <div className="marquee-track relative mt-12 flex w-full overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-16 pr-16">
          {row.map((tenant, i) => (
            <div
              key={`${tenant.name}-${i}`}
              className="flex h-12 w-[140px] shrink-0 items-center justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={tenant.img}
                alt={tenant.name}
                loading="lazy"
                className="max-h-full max-w-full object-contain mix-blend-multiply"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
