import type { Metadata } from "next";
import SubsystemRow from "@/components/subsystem/subsystem-row";
import PageHero from "@/components/ui/page-hero";
import { Section, SectionHeader } from "@/components/ui/section";
import { divisions, subsystems } from "@/content/subsystems";
import type { Division } from "@/content/types";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Subsystems",
  description: "Every Western Sunstang subteam, from solar array and battery pack to aerodynamics and operations: what each builds, its goals and its timeline for the season.",
  path: "/subsystems",
});

const order: Division[] = ["electrical", "mechanical", "operations"];

export default function SubsystemsPage() {
  return (
    <main id="main-content">
      <PageHero
        sketch="end"
        title="How the car comes together."
        intro="Sunstang is split into electrical, mechanical and operations subteams. Each page covers what the subteam does, its designs, goals and season timeline. Start here if you’re thinking about joining."
      />

      {order.map((d) => {
        const list = subsystems.filter((s) => s.division === d);
        return (
          <Section key={d} labelledBy={`division-${d}`} className="border-b border-line">
            <SectionHeader id={`division-${d}`} title={divisions[d].name} intro={divisions[d].blurb} />
            <ol>
              {list.map((s) => (
                <SubsystemRow key={s.slug} subsystem={s} index={subsystems.indexOf(s)} />
              ))}
            </ol>
          </Section>
        );
      })}
    </main>
  );
}
