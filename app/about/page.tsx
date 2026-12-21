import type { Metadata } from "next";
import LeadCard from "@/components/people/lead-card";
import PageHero from "@/components/ui/page-hero";
import { Section, SectionHeader } from "@/components/ui/section";
import { stagger } from "@/components/ui/stagger";
import { leadGroups, leads } from "@/content/leads";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Team",
  description: `Meet the ${site.season} student leads of Western Sunstang, the solar car team at Western University in London, Ontario.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageHero
        title="The people powering Sunstang."
        intro={`Sunstang is run entirely by students. Every season a new group of leads takes the car further. These are the ${site.season} leads.`}
      />

      {leadGroups.map((group, gi) => {
        const members = leads.filter((l) => l.group === group.key);
        if (members.length === 0) return null;
        return (
          <Section key={group.key} labelledBy={`group-${group.key}`} className="border-b border-line">
            <SectionHeader id={`group-${group.key}`} title={group.name} intro={group.description} />
            <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
              {members.map((lead, i) => (
                <LeadCard key={lead.name} lead={lead} priority={gi === 0 && i < 4} delay={stagger(i)} />
              ))}
            </div>
          </Section>
        );
      })}
    </main>
  );
}
