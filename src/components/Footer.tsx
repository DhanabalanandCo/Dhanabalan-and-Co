import Link from "next/link";
import { company, currentYear, footerColumns, newsletter, socials } from "@/data/site";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="w-full bg-ink text-paper">
      <div className="shell flex flex-col gap-16 py-16 tablet:py-20">
        {/* Newsletter */}
        <div className="grid grid-cols-1 gap-8 desktop:grid-cols-2 desktop:items-end">
          <h2 className="t-h2 max-w-[12ch]" style={{ color: "#fbfbfb" }}>
            {newsletter.heading}
          </h2>
          <div className="desktop:justify-self-end desktop:w-full desktop:max-w-[520px]">
            <NewsletterForm />
          </div>
        </div>

        <div className="h-px w-full bg-[rgba(251,251,251,0.15)]" />

        {/* Columns */}
        <div className="grid grid-cols-2 gap-10 tablet:grid-cols-4">
          {footerColumns.map((col) => (
            <div key={col.title} className="flex flex-col gap-5">
              <h3 className="t-label" style={{ color: "#b8b8b8" }}>
                {col.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="t-body transition-opacity duration-200 hover:opacity-60"
                      style={{ color: "#fbfbfb" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col gap-5">
            <h3 className="t-label" style={{ color: "#b8b8b8" }}>
              {company.name.toLowerCase()} us
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="t-body transition-opacity duration-200 hover:opacity-60"
                  style={{ color: "#fbfbfb" }}
                >
                  {company.email}
                </a>
              </li>
              <li>
                <a
                  href={company.phoneHref}
                  className="t-body transition-opacity duration-200 hover:opacity-60"
                  style={{ color: "#fbfbfb" }}
                >
                  {company.phone}
                </a>
              </li>
              <li className="t-body" style={{ color: "#fbfbfb" }}>
                {company.address.line1}
                <br />
                {company.address.line2}
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-5">
            <h3 className="t-label" style={{ color: "#b8b8b8" }}>
              Follow us
            </h3>
            <ul className="flex flex-wrap gap-4">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(251,251,251,0.25)] transition-colors duration-200 hover:bg-[rgba(251,251,251,0.1)]"
                  >
                    <svg className="h-5 w-5" aria-hidden="true">
                      <use href={`#${s.icon}`} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Subsidiaries */}
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {company.subsidiaries.map((sub, i) => (
            <li key={sub} className="flex items-center gap-2">
              <span className="t-badge" style={{ color: "#fbfbfb" }}>
                {sub}
              </span>
              {i > 0 ? (
                <span className="text-accent" aria-hidden="true">
                  <svg viewBox="-1 -1 15 15" className="h-[14px] w-[14px]">
                    <use href="#svg-173142150_475" />
                  </svg>
                </span>
              ) : null}
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-4 tablet:flex-row tablet:items-center tablet:justify-between">
          <p className="t-small" style={{ color: "#b8b8b8" }}>
            © {currentYear} {company.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <span className="t-small" style={{ color: "#b8b8b8" }}>
              {company.attribution}
            </span>
            <span className="block h-[30px] w-[124px]">
              <svg className="h-full w-full" aria-hidden="true">
                <use href="#svg-737889383_4589" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
