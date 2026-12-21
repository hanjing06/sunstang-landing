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
 * The photo links to the lead's LinkedIn when set; the role links to their
 * subteam page when they have one.
 */
export default function LeadCard({ lead, priority = false, delay = 0 }: { lead: Lead; priority?: boolean; delay?: number }) {
  const team = (lead.subsystems ?? []).map(getSubsystem).find((s) => s !== undefined);

  const photo = lead.image ? (
    <Image
      src={lead.image}
      alt={`Portrait of ${lead.name}`}
      fill
      priority={priority}
      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
      className="photo object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.04]"
    />
  ) : (
    <div aria-hidden="true" className="display flex h-full items-center justify-center text-8xl text-sun motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.04]">
      {initials(lead.name)}
    </div>
  );

  return (
    <Reveal as="article" delay={delay} className="flex h-full flex-col">
      {lead.linkedin ? (
        <a
          href={lead.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label={`LinkedIn profile of ${lead.name} (opens in a new tab)`}
          className="group relative block aspect-[3/4] overflow-hidden bg-ink"
        >
          {photo}
        </a>
      ) : (
        <div className="relative aspect-[3/4] overflow-hidden bg-ink">{photo}</div>
      )}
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
    </Reveal>
  );
}
