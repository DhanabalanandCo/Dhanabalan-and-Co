import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Closing } from "@/components/home/Closing";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { resourcePages } from "@/data/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return resourcePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = resourcePages.find((p) => p.slug === slug);
  if (!page) return { title: "Not found" };
  return { title: `EquitiFy Assets | ${page.title}`, description: page.title };
}

export default async function ResourcePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const page = resourcePages.find((p) => p.slug === slug);
  if (!page) notFound();

  return (
    <>
      <PageHero title={page.title} intro={page.updated} />

      <section className="w-full bg-paper pb-20 tablet:pb-28">
        <div className="shell flex max-w-[70ch] flex-col gap-12">
          {page.blocks.map((block, i) => (
            <Reveal key={i} delay={i * 80} className="flex flex-col gap-5">
              {block.heading ? <h2 className="t-h3">{block.heading}</h2> : null}
              {block.body.map((para, j) => (
                <p key={j} className="t-body-lg text-muted">
                  {para}
                </p>
              ))}
            </Reveal>
          ))}
        </div>
      </section>

      <Closing />
    </>
  );
}
