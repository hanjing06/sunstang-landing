import Link from "next/link";
import type { ReactNode } from "react";

export type Variant = "sun" | "ink" | "paper" | "outline" | "outline-dark";

const variants: Record<Variant, string> = {
  sun: "bg-sun text-ink hover:bg-paper",
  ink: "bg-ink text-paper hover:bg-purple",
  paper: "bg-paper text-ink hover:bg-sun",
  outline: "border border-ink text-ink hover:bg-ink hover:text-paper",
  "outline-dark": "border border-paper/40 text-paper hover:border-paper hover:bg-paper hover:text-ink",
};

/** CTA classes, for the rare CTA that must be a <button> (form submit). */
export function ctaClasses(variant: Variant = "sun", className = "") {
  return `inline-flex min-h-12 items-center gap-3 ps-6 pe-[1.375rem] text-sm font-bold uppercase tracking-[0.06em] transition-[background-color,color,border-color] duration-150 ease-out motion-safe:transition-[background-color,color,border-color,scale] motion-safe:active:scale-[0.96] ${variants[variant]} ${className}`;
}

/**
 * The one CTA style. Flat fills, square corners, a trailing arrow, and a
 * 0.96 press (skipped under reduced motion). External links open in a new
 * tab and say so to screen readers.
 */
export default function ButtonLink({
  href,
  variant = "sun",
  children,
  className = "",
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
}) {
  const classes = ctaClasses(variant, className);
  const arrow = <span aria-hidden="true">→</span>;

  if (href.startsWith("http") || href.startsWith("mailto:")) {
    const external = href.startsWith("http");
    return (
      <a href={href} className={classes} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
        {arrow}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {arrow}
    </Link>
  );
}
