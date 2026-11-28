import type { Metadata } from "next";
import { Badge } from "@/components/Badge";
import { Closing } from "@/components/home/Closing";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { company, contact, pageMeta } from "@/data/site";

export const metadata: Metadata = pageMeta.contact;

export default function ContactPage() {
  const { details } = contact;

  return (
    <>
      <PageHero title={contact.title} intro={undefined} />

      <section className="w-full bg-paper pb-20 tablet:pb-28">
        <div className="shell flex flex-col gap-16">
          <Reveal>
            <Badge>{contact.badge}</Badge>
          </Reveal>

          <div className="grid grid-cols-1 gap-12 desktop:grid-cols-[1.4fr_1fr] desktop:gap-16">
            <Reveal>
              <ContactForm />
            </Reveal>

            <Reveal delay={120} className="flex flex-col gap-10">
              <Detail label={details.office}>
                {company.address.line1}
                <br />
                {company.address.line2}
              </Detail>
              <Detail label={details.phone}>
                <a href={company.phoneHref} className="hover:opacity-60">
                  {company.phone}
                </a>
              </Detail>
              <Detail label={details.email}>
                <a href={`mailto:${company.email}`} className="hover:opacity-60">
                  {company.email}
                </a>
              </Detail>
              <Detail label={details.hours}>{company.hours}</Detail>

              <div className="w-full overflow-hidden rounded-[10px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={contact.heroImage}
                  alt={contact.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Closing />
    </>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border-t border-line pt-6">
      <span className="t-label text-muted">{label}</span>
      <span className="t-body-lg">{children}</span>
    </div>
  );
}
