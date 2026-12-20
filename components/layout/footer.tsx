import Link from "next/link";
import { site } from "@/content/site";
import { subsystems } from "@/content/subsystems";

export default function Footer() {
  const social = [
    { label: "Instagram", href: site.links.instagram },
    { label: "LinkedIn", href: site.links.linkedin },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href));

  const linkClass = "text-paper/75 transition-colors duration-150 hover:text-sun";

  return (
    <footer className="overflow-hidden border-t border-line-dark bg-ink px-4 pt-20 text-paper sm:px-6">
      <div className="mx-auto grid max-w-[90rem] gap-12 border-b border-line-dark pb-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <p className="max-w-sm text-lg leading-relaxed text-muted-dark">
          Student-built solar cars from {site.university} since {site.founded}. Racing in the Formula Sun Grand Prix and the American Solar Challenge.
        </p>

        <nav aria-label="Subsystems">
          <h2 className="mb-5 text-sm font-bold uppercase tracking-[0.06em]">Subsystems</h2>
          <ul className="grid gap-2 text-sm">
            {subsystems.map((s) => (
              <li key={s.slug}>
                <Link href={`/subsystems/${s.slug}`} className={linkClass}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Get involved">
          <h2 className="mb-5 text-sm font-bold uppercase tracking-[0.06em]">Get involved</h2>
          <ul className="grid gap-2 text-sm">
            <li><Link href="/join" className={linkClass}>Join the team</Link></li>
            <li><Link href="/sponsors#partner" className={linkClass}>Become a sponsor</Link></li>
            <li><Link href="/about" className={linkClass}>Meet the leads</Link></li>
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className={linkClass}>
                  {s.label}<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto flex max-w-[90rem] flex-wrap justify-between gap-2 py-6 text-xs text-muted-dark">
        <p>© {new Date().getFullYear()} {site.fullName}</p>
        <p>{site.season} season</p>
      </div>

      <p aria-hidden="true" className="display -mb-[0.12em] text-center text-[22vw] leading-[0.8] text-sun">
        Sunstang
      </p>
    </footer>
  );
}
