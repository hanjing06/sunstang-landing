import Link from "next/link";
import { site } from "@/content/site";
import { subsystems } from "@/content/subsystems";

export default function Footer() {
  const social = [
    { label: "Instagram", href: site.links.instagram },
    { label: "LinkedIn", href: site.links.linkedin },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href));

  const linkClass = "text-paper/75 transition-colors duration-150 hover:text-sun";
  const heading = "mb-5 text-sm font-bold uppercase tracking-[0.06em]";

  return (
    <footer className="overflow-hidden border-t border-line-dark bg-ink px-4 pt-20 text-paper sm:px-6">
      {/* One row: every column's last line sits on the same baseline above the wordmark */}
      <div className="mx-auto grid max-w-[90rem] gap-12 whitespace-nowrap pb-14 md:grid-cols-[auto_1fr] md:items-end md:gap-x-16 xl:grid-cols-[auto_auto_1fr] xl:gap-x-20">
        <nav aria-label="Subsystems">
          <h2 className={heading}>Subsystems</h2>
          {/* Three across, so it ends on the same row as the three "Get involved" links */}
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-flow-col sm:grid-cols-none sm:grid-rows-3">
            {subsystems.map((s) => (
              <li key={s.slug}>
                <Link href={`/subsystems/${s.slug}`} className={linkClass}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Get involved">
          <h2 className={heading}>Get involved</h2>
          <ul className="grid grid-rows-3 gap-y-2 text-sm">
            <li><Link href="/join" className={linkClass}>Join the team</Link></li>
            <li><Link href="/sponsors#partner" className={linkClass}>Become a sponsor</Link></li>
            <li><Link href="/about" className={linkClass}>Meet the leads</Link></li>
          </ul>
        </nav>

        <div className="grid gap-y-2 text-sm text-muted-dark md:col-span-2 xl:col-span-1 xl:justify-items-end xl:text-right">
          {social.length > 0 && (
            <ul className="flex gap-x-6">
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className={linkClass}>
                    {s.label}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p>{site.season} season</p>
          <p>© {new Date().getFullYear()} {site.fullName}</p>
        </div>
      </div>

      <p aria-hidden="true" className="display -mb-[0.12em] text-center text-[17.5vw] leading-[0.8] text-sun">
        Sunstang
      </p>
    </footer>
  );
}
