"use client";

import { useId, type FormEvent } from "react";
import { ctaClasses } from "@/components/ui/button-link";

const field =
  "mt-2 block w-full border-0 border-b border-ink/40 bg-transparent px-0 py-3 text-lg transition-[border-color] duration-150 placeholder:text-muted/70 hover:border-ink focus:border-ink focus:outline-none focus-visible:outline-none";
const label = "text-sm font-bold uppercase tracking-[0.06em]";

/**
 * Sponsorship enquiry. The site is static, so submitting opens the visitor's
 * email app with a pre-filled message to `email` (the CSP's form-action
 * 'self' rules out posting a form to mailto).
 */
export default function SponsorForm({ email, interests }: { email: string; interests: readonly string[] }) {
  const id = useId();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const company = get("company");
    const subject = `Sunstang sponsorship: ${company}`;
    const body = [
      `Name: ${get("name")}`,
      `Company: ${company}`,
      `Email: ${get("email")}`,
      `Interested in: ${data.getAll("interest").join(", ") || "Not sure yet"}`,
      "",
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-x-12 gap-y-10 md:grid-cols-2">
      <div>
        <label htmlFor={`${id}-name`} className={label}>Your name</label>
        <input id={`${id}-name`} name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor={`${id}-company`} className={label}>Company</label>
        <input id={`${id}-company`} name="company" required autoComplete="organization" className={field} />
      </div>
      <div className="md:col-span-2">
        <label htmlFor={`${id}-email`} className={label}>Work email</label>
        <input id={`${id}-email`} name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <fieldset className="md:col-span-2">
        <legend className={label}>How you&apos;d like to help</legend>
        <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          {interests.map((i) => (
            <label key={i} className="inline-flex min-h-11 cursor-pointer items-center gap-3 text-lg">
              <input type="checkbox" name="interest" value={i} className="size-5 accent-ink" />
              {i}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="md:col-span-2">
        <label htmlFor={`${id}-message`} className={label}>Message</label>
        <textarea id={`${id}-message`} name="message" rows={4} className={`${field} resize-y`} placeholder="What you have in mind, timelines, questions…" />
      </div>
      <div className="flex flex-wrap items-center gap-6 md:col-span-2">
        <button type="submit" className={ctaClasses("ink", "cursor-pointer")}>
          Send to the team <span aria-hidden="true">→</span>
        </button>
        <p className="text-sm text-muted">
          Opens your email app with this filled in. Or write to{" "}
          <a href={`mailto:${email}`} className="font-semibold underline decoration-1 underline-offset-4 hover:text-ink">{email}</a>.
        </p>
      </div>
    </form>
  );
}
