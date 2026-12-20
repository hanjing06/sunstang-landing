import Image from "next/image";
import Link from "next/link";
import type { Lead } from "@/content/types";
import { getSubsystem } from "@/content/subsystems";
import Reveal from "@/components/ui/reveal";

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("");
}

/** Portrait + caption. No card chrome — the photo is the object. */
export default function LeadCard({ lead, priority = false, delay = 0 }: { lead: Lead; priority?: boolean; delay?: number }) {
  const teams = (lead.subsystems ?? []).map(getSubsystem).filter((s) => s !== undefined);

  return (
    <Reveal as="article" delay={delay} className="group">
      <div className="relative aspect-[3/4] overflow-hidden bg-ink">
        {lead.image ? (
          <Image
            src={lead.image}
            alt={`Portrait of ${lead.name}`}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="photo object-cover grayscale transition-[filter] duration-150 group-hover:grayscale-0"
          />
        ) : (
          <div aria-hidden="true" className="display flex h-full items-center justify-center text-8xl text-sun">
            {initials(lead.name)}
          </div>
        )}
      </div>
      <h3 className="display mt-4 text-3xl">{lead.name}</h3>
      <p className="mt-1 text-sm text-muted">{lead.role}</p>
      <div className="mt-1 flex flex-wrap gap-x-4 text-sm font-semibold">
        {teams.map((t) => (
          <Link key={t.slug} href={`/subsystems/${t.slug}`} className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:text-purple">
            {t.name}
          </Link>
        ))}
        {lead.linkedin && (
          <a href={lead.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:text-purple">
            LinkedIn<span className="sr-only"> profile of {lead.name} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </Reveal>
  );
}
