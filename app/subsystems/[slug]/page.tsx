import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import LeadCard from "@/components/people/lead-card";
import DesignFeature from "@/components/subsystem/design-feature";
import Timeline from "@/components/subsystem/timeline";
import ZoomLanding from "@/components/subsystem/zoom-landing";
import ButtonLink from "@/components/ui/button-link";
import PageHero from "@/components/ui/page-hero";
import { Section, SectionHeader } from "@/components/ui/section";
import Reveal from "@/components/ui/reveal";
import { stagger } from "@/components/ui/stagger";
import { leadsFor } from "@/content/leads";
import { site } from "@/content/site";
import { divisions, getSubsystem, subsystems } from "@/content/subsystems";
import { pageMetadata } from "@/lib/seo";

// One static page per entry in content/subsystems/index.ts.
export function generateStaticParams() {
  return subsystems.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/subsystems/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getSubsystem(slug);
  return s ? pageMetadata({ title: `${s.name} subteam`, description: `${s.tagline} ${s.name} is one of the Western Sunstang solar car subteams.`, path: `/subsystems/${s.slug}` }) : {};
}

export default async function SubsystemPage({ params }: PageProps<"/subsystems/[slug]">) {
  const { slug } = await params;
  const s = getSubsystem(slug);
  if (!s) notFound();

  const leads = leadsFor(s.slug);
  const index = subsystems.findIndex((x) => x.slug === s.slug);
  const next = subsystems[(index + 1) % subsystems.length];

  return (
    <main id="main-content">
      <PageHero
        above={
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-dark">
            <Link href="/subsystems" className="underline decoration-1 underline-offset-4 hover:text-paper">Subsystems</Link>
            <span aria-hidden="true"> / </span>
            {divisions[s.division].name}
          </nav>
        }
        title={s.name}
        intro={<><span className="block text-2xl font-semibold text-paper">{s.tagline}</span><span className="mt-4 block">{s.overview}</span></>}
      />

      <figure className="relative h-[60vh] min-h-[360px] bg-ink">
        <Image src={s.image} alt={s.imageAlt} fill priority sizes="100vw" className="object-cover" />
        <ZoomLanding />
      </figure>

      {/* What we own */}
      <Section labelledBy="does-title">
        <SectionHeader id="does-title" sketch="end" title="What we own." />
        <ol className="grid md:grid-cols-2">
          {s.responsibilities.map((r, i) => (
            <Reveal as="li" key={r} delay={stagger(i, 2)} className={`flex gap-6 border-t border-line py-6 text-xl font-medium md:text-2xl ${i % 2 === 1 ? "md:border-s md:ps-8" : "md:pe-8"}`}>
              <span aria-hidden="true" className="font-bold tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
              {r}
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Goals */}
      <Section labelledBy="goals-title" className="border-t border-line">
        <SectionHeader id="goals-title" title={`${site.season} goals.`} />
        <ol className={`grid gap-x-12 ${s.goals.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
          {s.goals.map((g, i) => (
            <Reveal as="li" key={g.title} delay={stagger(i)} className="border-t-4 border-ink pt-6 pb-10">
              <p aria-hidden="true" className="display text-7xl text-purple">{i + 1}</p>
              <h3 className="mt-4 text-2xl font-semibold">{g.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{g.detail}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Designs */}
      <Section tone="dark" labelledBy="designs-title" sketch="start">
        <SectionHeader id="designs-title" tone="dark" title="What we’re building." />
        <div className="space-y-20">
          {s.designs.map((d, i) => (
            <DesignFeature key={d.title} design={d} flip={i % 2 === 1} />
          ))}
        </div>
      </Section>

      {/* Timeline + learn */}
      <Section labelledBy="timeline-title">
        <SectionHeader id="timeline-title" title={`The ${site.season} season.`} />
        <div className="grid gap-16 lg:grid-cols-[1.6fr_1fr]">
          <Timeline items={s.timeline} />
          <Reveal delay={0.12}>
            <h2 id="learn-title" className="display text-5xl">What you’ll learn</h2>
            <ul aria-labelledby="learn-title" className="mt-6">
              {s.learn.map((l) => (
                <li key={l} className="border-t border-line py-3 text-lg font-medium last:border-b">{l}</li>
              ))}
            </ul>
            <p className="mt-8 leading-relaxed text-muted">No experience needed. Leads train new members at the start of each term.</p>
            <div className="mt-6">
              <ButtonLink href="/join" variant="ink">Join {s.name}</ButtonLink>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Leads */}
      {leads.length > 0 && (
        <Section labelledBy="leads-title" className="border-t border-line">
          <SectionHeader id="leads-title" title={leads.length > 1 ? "The leads." : "The lead."} />
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {leads.map((l, i) => (
              <LeadCard key={l.name} lead={l} delay={stagger(i)} />
            ))}
          </div>
        </Section>
      )}

      {/* Next */}
      <nav aria-label="Next subsystem" className="bg-sun px-4 text-ink sm:px-6">
        <Link href={`/subsystems/${next.slug}`} className="group mx-auto flex max-w-[90rem] flex-wrap items-end justify-between gap-4 py-14">
          <span className="text-sm font-bold uppercase tracking-[0.08em]">Next subsystem</span>
          <span className="display text-[10vw] md:text-8xl">
            {next.name} <span aria-hidden="true" className="inline-block transition-transform duration-150 group-hover:translate-x-2">→</span>
          </span>
        </Link>
      </nav>
    </main>
  );
}
