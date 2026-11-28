import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowButton } from "@/components/ArrowButton";
import { Closing } from "@/components/home/Closing";
import { additionalDeals, deals } from "@/data/site";

type Params = { slug: string };

const all = [...deals, ...additionalDeals];

export function generateStaticParams(): Params[] {
  return all.map((deal) => ({ slug: deal.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const deal = all.find((d) => d.slug === slug);
  if (!deal) return { title: "Not found" };
  return { title: `EquitiFy Assets | ${deal.name}`, description: `${deal.name} — ${deal.location}` };
}

export default async function DealPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const deal = all.find((d) => d.slug === slug);
  if (!deal) notFound();

  return (
    <>
      <section className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden bg-ink">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={deal.img} alt={deal.name} className="h-full w-full object-cover" />
        </div>
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(#00000026 30%, #00000073 100%)" }}
        />
        <div className="shell relative z-[2] flex flex-col gap-8 pb-16">
          <Link href="/properties" className="t-nav w-fit" style={{ color: "#fbfbfb" }}>
            ← Back to properties
          </Link>
          <h1 className="t-h1 max-w-[24ch]" style={{ color: "#fbfbfb" }}>
            {deal.name}
          </h1>
          <div className="grid max-w-[36rem] grid-cols-2 gap-8">
            <div className="flex flex-col gap-1">
              <span className="t-label" style={{ color: "rgba(251,251,251,0.6)" }}>
                location
              </span>
              <span className="t-body-lg" style={{ color: "#fbfbfb" }}>
                {deal.location}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="t-label" style={{ color: "rgba(251,251,251,0.6)" }}>
                type
              </span>
              <span className="t-body-lg" style={{ color: "#fbfbfb" }}>
                {deal.type}
              </span>
            </div>
          </div>
          <ArrowButton href="/contact">START INVESTING</ArrowButton>
        </div>
      </section>

      <Closing />
    </>
  );
}
