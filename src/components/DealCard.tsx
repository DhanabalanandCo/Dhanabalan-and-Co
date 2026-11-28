import Link from "next/link";
import type { Deal } from "@/data/site";

const overlayStyles: Record<Deal["overlay"], string> = {
  grey: "bg-[rgba(112,112,112,0.16)]",
  green: "bg-[rgba(59,105,0,0.1)]",
  orange: "bg-[rgba(255,233,201,0.38)]",
};

type DealCardProps = {
  deal: Deal;
  /** CSS width for the card, e.g. "420px". */
  width?: string;
  priority?: boolean;
  /** "light" = white copy for dark sections (default). */
  tone?: "light" | "dark";
};

/**
 * Portfolio / property card: image with a tinted mix-blend overlay and a
 * location + type meta row, mirroring the reference card.
 */
export function DealCard({ deal, width, priority = false, tone = "light" }: DealCardProps) {
  const title = tone === "light" ? "#fbfbfb" : "#0a0501";
  const meta = tone === "light" ? "rgba(251,251,251,0.6)" : "rgba(10,5,1,0.55)";

  return (
    <Link
      href={`/properties/${deal.slug}`}
      className="group relative flex shrink-0 flex-col overflow-hidden rounded-[10px]"
      style={width ? { width } : undefined}
    >
      <div className="relative aspect-[1501/1048] w-full overflow-hidden rounded-[10px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={deal.img}
          alt={deal.name}
          loading={priority ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className={`pointer-events-none absolute inset-0 rounded-[10px] mix-blend-multiply ${overlayStyles[deal.overlay]}`}
        />
        <div className="pointer-events-none absolute inset-0 rounded-[10px] bg-gradient-to-b from-transparent to-[rgba(0,0,0,0.35)]" />
      </div>

      <div className="flex flex-col gap-4 px-1 pt-6">
        <h3 className="t-h3" style={{ color: title }}>
          {deal.name}
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <span className="t-label" style={{ color: meta }}>
              location
            </span>
            <span className="t-body-lg" style={{ color: title }}>
              {deal.location}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="t-label" style={{ color: meta }}>
              type
            </span>
            <span className="t-body-lg" style={{ color: title }}>
              {deal.type}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
