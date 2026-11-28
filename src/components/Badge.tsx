import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  /** "light" = white text for dark sections. */
  tone?: "light" | "dark";
  className?: string;
};

/** Small outlined pill used as a section eyebrow across the site. */
export function Badge({ children, tone = "dark", className = "" }: BadgeProps) {
  const color = tone === "light" ? "#fbfbfb" : "#0a0501";
  const border = tone === "light" ? "rgba(251,251,251,0.25)" : "rgba(10,5,1,0.18)";

  return (
    <span
      className={`t-eyebrow inline-flex w-fit items-center gap-2.5 rounded-pill border px-5 py-2.5 ${className}`}
      style={{ color, borderColor: border }}
    >
      <span className="block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
      {children}
    </span>
  );
}
