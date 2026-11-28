import Link from "next/link";
import type { ReactNode } from "react";

type ArrowButtonProps = {
  href: string;
  children: ReactNode;
  /** "with-arrow" is the reference's default CTA treatment. */
  variant?: "with-arrow" | "plain";
  className?: string;
};

/**
 * The reference's pill CTA: an accent-filled capsule with a label and a
 * black circular arrow badge.
 */
export function ArrowButton({ href, children, variant = "with-arrow", className = "" }: ArrowButtonProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex w-fit items-center gap-4 rounded-pill bg-accent py-3 pl-6 pr-3 text-paper transition-colors duration-300 hover:bg-[var(--accent-live)] ${className}`}
    >
      <span className="t-nav text-paper">{children}</span>
      {variant === "with-arrow" ? (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent text-ink transition-transform duration-300 group-hover:translate-x-0.5">
          <svg viewBox="-1 -1 15 15" className="h-[15px] w-[15px] fill-current" aria-hidden="true">
            <use href="#svg-173142150_475" />
          </svg>
        </span>
      ) : null}
    </Link>
  );
}
