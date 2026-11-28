"use client";

import { useState } from "react";
import { newsletter } from "@/data/site";

/**
 * Front-end only newsletter form (the reference submits through Framer Forms).
 * Starts empty; shows a confirmation message after submit.
 */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="flex w-full max-w-[520px] flex-col gap-3"
    >
      <label className="sr-only" htmlFor="newsletter-email">
        {newsletter.placeholder}
      </label>
      <div className="flex items-center gap-3 rounded-pill border border-[rgba(251,251,251,0.25)] px-6 py-4">
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={newsletter.placeholder}
          className="t-body w-full bg-transparent text-paper placeholder:text-[rgba(251,251,251,0.6)] focus:outline-none"
          style={{ color: "#fbfbfb" }}
        />
        <button type="submit" className="t-nav shrink-0 text-accent transition-opacity hover:opacity-70">
          {newsletter.submit}
        </button>
      </div>
      {done ? (
        <p className="t-small" style={{ color: "#b8b8b8" }}>
          Thanks — you&apos;re on the list.
        </p>
      ) : (
        <p className="sr-only">{newsletter.note}</p>
      )}
    </form>
  );
}
