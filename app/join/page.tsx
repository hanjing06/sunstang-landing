import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/page-hero";
import ButtonLink from "@/components/ui/button-link";
import { Section, SectionHeader } from "@/components/ui/section";
import Reveal from "@/components/ui/reveal";
import { stagger } from "@/components/ui/stagger";
import { site } from "@/content/site";
import { divisions, subsystems } from "@/content/subsystems";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Join",
  description: "Join Western Sunstang, Western University's solar car team. Any Western student can join: pick a subteam, pay the team fee and start building a solar car.",
  path: "/join",
});

// TODO(internal affairs): keep these steps matched to the current process.
const steps = [
  { title: "Pick a subteam", body: "Browse the subsystem pages and find what interests you. You can switch later." },
  { title: "Pay the team fee", body: "Your team fee includes a team shirt." },
  { title: "Come to a work night", body: "Work nights run weekly. Leads will get you started on a first task." },
  { title: "Learn and build", body: "Leads run training at the start of each term. No experience needed, just curiosity." },
];

export default function JoinPage() {
  return (
    <main id="main-content">
      <PageHero
        sketch="end"
        title={<>Build a solar car before you <span className="text-sun">graduate.</span></>}
        intro="Sunstang is open to every Western student, in any program and any year. Bring curiosity; we’ll teach the rest."
      >
        <ButtonLink href={site.links.teamFee}>Pay the team fee</ButtonLink>
      </PageHero>

      <Section labelledBy="steps-title">
        <SectionHeader id="steps-title" sketch="end" title="Four steps in." />
        <ol className="grid md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={stagger(i)} className={`border-t-4 border-ink py-8 lg:px-6 ${i > 0 ? "" : "lg:ps-0"}`}>
              <p aria-hidden="true" className="display text-8xl text-purple">{i + 1}</p>
              <h3 className="mt-4 text-2xl font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section labelledBy="fit-title" className="border-t border-line">
        <SectionHeader id="fit-title" title="Find your fit." intro="What each subteam will teach you." />
        <Reveal className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <caption className="sr-only">Subteams, their division, and skills you’ll learn</caption>
            <thead>
              <tr className="border-b-4 border-ink text-sm uppercase tracking-[0.06em]">
                <th scope="col" className="py-4 pe-6 font-bold">Subteam</th>
                <th scope="col" className="py-4 pe-6 font-bold">Division</th>
                <th scope="col" className="py-4 font-bold">You’ll learn</th>
              </tr>
            </thead>
            <tbody>
              {subsystems.map((s) => (
                <tr key={s.slug} className="border-b border-line">
                  <th scope="row" className="py-5 pe-6">
                    <Link href={`/subsystems/${s.slug}`} className="display text-4xl hover:text-purple">{s.name}</Link>
                  </th>
                  <td className="py-5 pe-6 text-muted">{divisions[s.division].name}</td>
                  <td className="py-5 text-muted">{s.learn.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Section>
    </main>
  );
}
