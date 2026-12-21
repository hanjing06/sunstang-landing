import Image from "next/image";
import Link from "next/link";
import type { Lead } from "@/content/types";
import { getSubsystem } from "@/content/subsystems";
import Reveal from "@/components/ui/reveal";

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("");
}

/**
 * Portrait + caption. No card chrome — the photo is the object.
 * The role links to the lead's subteam page when they have one. The LinkedIn
 * link sits at the bottom, so it lines up across a row even when names wrap.
 */
export default function LeadCard({ lead, priority = false, delay = 0 }: { lead: Lead; priority?: boolean; delay?: number }) {
  const team = (lead.subsystems ?? []).map(getSubsystem).find((s) => s !== undefined);

  return (
    <Reveal as="article" delay={delay} className="flex h-full flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-ink">
        {lead.image ? (
          <Image
            src={lead.image}
            alt={`Portrait of ${lead.name}`}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="photo object-cover"
          />
        ) : (
          <div aria-hidden="true" className="display flex h-full items-center justify-center text-8xl text-sun">
            {initials(lead.name)}
          </div>
        )}
      </div>
      <h3 className="display mt-4 text-xl lg:text-3xl">{lead.name}</h3>
      <p className="mt-1 text-sm text-muted">
        {team ? (
          <Link
            href={`/subsystems/${team.slug}`}
            className="underline decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
          >
            {lead.role}
          </Link>
        ) : (
          lead.role
        )}
      </p>
      {lead.linkedin && (
        <div className="mt-auto pt-1 text-sm font-semibold">
          <a
            href={lead.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 transition-colors duration-150 hover:text-purple"
          >
            LinkedIn<span className="sr-only"> profile of {lead.name} (opens in a new tab)</span>
          </a>
        </div>
      )}
    </Reveal>
  );
}
