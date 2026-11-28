"use client";

import { useState, type FormEvent } from "react";
import { contact } from "@/data/site";

/**
 * Contact form mirroring the reference's field set. Front-end only: shows a
 * confirmation state on submit (no backend in the reference either).
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [accredited, setAccredited] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col gap-4 rounded-[10px] border border-line p-8 tablet:p-10">
        <h3 className="t-h3">Thank you.</h3>
        <p className="t-body-lg text-muted">
          Your message has been received. A member of our team will be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-8">
      <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2">
        <Field label={contact.fields.name} name="name" type="text" required />
        <Field label={contact.fields.email} name="email" type="email" required />
      </div>

      <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2">
        <Field label={contact.fields.phone} name="phone" type="tel" required />
        <label className="flex flex-col gap-2">
          <span className="t-label text-muted">{contact.fields.accredited}</span>
          <select
            name="accredited"
            required
            value={accredited}
            onChange={(e) => setAccredited(e.target.value)}
            className="t-body w-full rounded-[10px] border border-line bg-transparent px-4 py-4 outline-none focus:border-ink"
          >
            <option value="" disabled>
              Select…
            </option>
            {contact.accreditedOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="t-label text-muted">{contact.fields.message}</span>
        <textarea
          name="message"
          rows={4}
          className="t-body w-full resize-none rounded-[10px] border border-line bg-transparent px-4 py-4 outline-none focus:border-ink"
        />
      </label>

      <button
        type="submit"
        className="inline-flex w-fit items-center gap-4 rounded-pill bg-accent py-3 pl-6 pr-3 text-paper transition-colors duration-300 hover:bg-[var(--accent-live)]"
      >
        <span className="t-nav text-paper">{contact.submit}</span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink">
          <svg viewBox="-1 -1 15 15" className="h-[15px] w-[15px] fill-current" aria-hidden="true">
            <use href="#svg-173142150_475" />
          </svg>
        </span>
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required = false,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="t-label text-muted">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        className="t-body w-full rounded-[10px] border border-line bg-transparent px-4 py-4 outline-none focus:border-ink"
      />
    </label>
  );
}
