"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

// Add or reorder top-level pages here.
const navLinks = [
  { href: "/subsystems", label: "Subsystems" },
  { href: "/about", label: "Team" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/join", label: "Join" },
];

/*
  Espresso bar · logo mark left · links centre · one gold CTA right.
  Active page = gold text + gold rule (state is never colour alone).
  Colours: docs/palette.md.
*/
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Slide away while scrolling down, come back on any scroll up (and at the top of the page).
  const [away, setAway] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < 72) setAway(false);
        else if (y > last + 4) setAway(true);
        else if (y < last - 4) setAway(false);
        last = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-line-dark bg-espresso text-paper transition-[translate] duration-300 ease-out [html[data-nav=hidden]_&:not(:focus-within)]:-translate-y-full ${away && !open ? "[&:not(:focus-within)]:-translate-y-full" : ""}`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto grid h-[4.5rem] max-w-[90rem] grid-cols-[auto_1fr_auto] items-center gap-6 px-4 sm:px-6"
      >
        <Link href="/" onClick={() => setOpen(false)} className="-m-1 p-1">
          <Image
            src="/brand/sunstang-mark.png"
            alt="Sunstang Solar Car Project home"
            width={330}
            height={330}
            priority
            className="h-12 w-12"
          />
        </Link>

        <ul className="hidden h-full items-stretch justify-center gap-10 md:flex">
          {navLinks.map(({ href, label }) => {
            const active = isActive(href);
            return (
              <li key={href} className="flex">
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex items-center text-sm font-semibold uppercase tracking-[0.08em] transition-colors duration-150 ease-out ${
                    active ? "text-gold" : "text-latte hover:text-paper"
                  }`}
                >
                  {label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-0.5 bg-gold transition-opacity duration-150 ease-out ${
                      active ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-end gap-2">
          <Link
            href="/sponsors#partner"
            className="hidden h-11 items-center bg-gold ps-5 pe-[1.125rem] text-sm font-bold uppercase tracking-[0.08em] text-espresso transition-[background-color] duration-150 ease-out hover:bg-butter motion-safe:transition-[background-color,scale] motion-safe:active:scale-[0.96] md:inline-flex"
          >
            Partner with us
          </Link>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 min-w-11 items-center justify-center px-2 text-sm font-bold uppercase tracking-[0.08em] md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-nav" className="border-t border-line-dark px-4 pb-8 sm:px-6 md:hidden">
          <ul>
            {navLinks.map(({ href, label }) => {
              const active = isActive(href);
              return (
                <li key={href} className="border-b border-line-dark">
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`display flex items-center justify-between py-4 text-5xl ${active ? "text-gold" : ""}`}
                  >
                    {label}
                    {active && <span className="text-xs font-bold tracking-[0.08em]">Current</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/sponsors#partner"
            onClick={() => setOpen(false)}
            className="mt-6 flex h-12 items-center justify-center bg-gold text-sm font-bold uppercase tracking-[0.08em] text-espresso"
          >
            Partner with us
          </Link>
          <a
            href={site.links.teamFee}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex h-12 items-center justify-center border border-line-dark text-sm font-bold uppercase tracking-[0.08em]"
          >
            Pay team fee<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      )}
    </header>
  );
}
