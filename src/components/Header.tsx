"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company, ctaLabel, nav } from "@/data/site";

/**
 * Route-aware header: the reference serves a white variant over the dark/image
 * heroes on Home and About, and a dark variant everywhere else.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const variant: "white" | "dark" = pathname === "/" || pathname.startsWith("/about") ? "white" : "dark";
  return <Header variant={variant} />;
}

type HeaderProps = {
  /**
   * "white" — white wordmark + links, used over dark/image heroes
   * (Home, About). "dark" — ink wordmark + links, used on light heroes.
   */
  variant?: "white" | "dark";
};

export function Header({ variant = "dark" }: HeaderProps) {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);

  // Entrance animation matches the reference appear-id transform.
  useEffect(() => {
    const t = setTimeout(() => setShown(true), 60);
    return () => clearTimeout(t);
  }, []);

  // Lock scroll while the mobile drawer is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isWhite = variant === "white";

  return (
    <div
      className="fixed left-1/2 top-0 z-10 w-full max-w-shell"
      style={{
        // Recolours the sprite logo + hamburger (their fills reference this token).
        ["--token-27d215b1-9859-4ed9-910b-49be7f89fc94" as string]: isWhite
          ? "#fbfbfb"
          : "#0a0501",
        transform: `translateX(-50%) translateY(${shown ? 0 : -52}px)`,
        opacity: shown ? 1 : 0.001,
        transition:
          "transform 900ms cubic-bezier(0.22, 1, 0.36, 1) 120ms, opacity 900ms ease 120ms",
        willChange: "transform",
      }}
    >
      <nav className="flex w-full items-center justify-between px-4 py-2.5 tablet:px-8">
        <Link href="/" aria-label={company.fullName} className="flex shrink-0 items-center">
          <span className="block h-[30px] w-[186px] tablet:h-[43px] tablet:w-[267px]">
            <svg className="h-full w-full" aria-hidden="true">
              <use href="#svg11852101422" />
            </svg>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden desktop:block">
          <div
            className="flex items-center gap-6 rounded-pill px-6 py-3"
            style={{
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              backgroundColor: isWhite ? "rgba(74, 74, 74, 0.15)" : "rgba(10, 5, 1, 0.06)",
            }}
          >
            {nav.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="t-nav whitespace-pre transition-opacity duration-200 hover:opacity-60"
                  style={{ color: isWhite ? "#fbfbfb" : "#0a0501" }}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden rounded-pill bg-accent px-4 py-3 transition-colors duration-300 hover:bg-[var(--accent-live)] tablet:block"
          >
            <span className="t-nav text-paper">{ctaLabel}</span>
          </Link>

          {/* Mobile / tablet hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center desktop:hidden"
          >
            <span className="block h-[10px] w-[22px]">
              <svg className="h-full w-full" aria-hidden="true">
                <use href="#svg-469960706_371" />
              </svg>
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`desktop:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          className="fixed inset-0 top-0 bg-paper transition-opacity duration-300"
          style={{ opacity: open ? 1 : 0 }}
        >
          <div className="flex h-full flex-col justify-between px-4 pb-10 pt-24 tablet:px-8">
            <ul className="flex flex-col gap-2">
              {[...nav, { label: ctaLabel, href: "/contact" }].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="t-h2 block py-2 text-ink transition-opacity duration-200 hover:opacity-60"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2 text-muted">
              <a className="t-body" href={`mailto:${company.email}`}>
                {company.email}
              </a>
              <a className="t-body" href={company.phoneHref}>
                {company.phone}
              </a>
              <span className="t-body">
                {company.address.line1}, {company.address.line2}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
