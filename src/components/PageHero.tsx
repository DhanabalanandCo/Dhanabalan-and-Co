import type { ReactNode } from "react";

type PageHeroProps = {
  title: string;
  intro?: string;
  /** Optional full-bleed background image. */
  image?: string;
  /** Text tone: "dark" for ink on paper, "light" for white over an image. */
  tone?: "dark" | "light";
  children?: ReactNode;
};

/**
 * Inner-page hero. Mirrors the reference: a large display heading with an
 * optional intro, either on paper (dark copy) or over a full-bleed image
 * (white copy).
 */
export function PageHero({ title, intro, image, tone = "dark", children }: PageHeroProps) {
  const light = tone === "light";
  const color = light ? "#fbfbfb" : "#0a0501";
  const sub = light ? "rgba(251,251,251,0.8)" : "rgba(10,5,1,0.7)";

  return (
    <section
      className={`relative flex w-full flex-col justify-end overflow-hidden ${
        image ? "min-h-screen bg-ink" : "bg-paper pt-32 tablet:pt-40"
      }`}
    >
      {image ? (
        <>
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="" className="h-full w-full object-cover" />
          </div>
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "linear-gradient(#00000026 30%, #00000073 100%)" }}
          />
        </>
      ) : null}

      <div className={`shell relative z-[2] flex flex-col gap-6 ${image ? "pb-16" : "pb-16"}`}>
        <h1 className="t-h1 max-w-[24ch]" style={{ color }}>
          {title}
        </h1>
        {intro ? (
          <p className="t-body-lg max-w-[62ch]" style={{ color: sub }}>
            {intro}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
