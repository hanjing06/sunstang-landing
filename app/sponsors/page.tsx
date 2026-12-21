import type { Metadata } from "next";
import LogoBoard from "@/components/sponsors/logo-board";
import SponsorCarousel, { type CarouselTier } from "@/components/sponsors/sponsor-carousel";
import SponsorForm from "@/components/sponsors/sponsor-form";
import ButtonLink from "@/components/ui/button-link";
import Marquee from "@/components/ui/marquee";
import PageHero from "@/components/ui/page-hero";
import Reveal from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { stagger } from "@/components/ui/stagger";
import { site } from "@/content/site";
import { packages, sponsors, tierInfo, tierOrder, waysToGive } from "@/content/sponsors";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Sponsors",
  description: "The partners behind Western Sunstang, Western University's student solar car team, and how your company can sponsor the next car and meet its engineers.",
  path: "/sponsors",
});

export default function SponsorsPage() {
  const email = site.links.sponsorshipEmail;
  const tiers: CarouselTier[] = tierOrder
    .map((tier) => {
      const pkg = packages.find((p) => p.tier.toLowerCase() === tier);
      return {
        tier,
        label: tierInfo[tier].label,
        amount: pkg?.amount ?? tierInfo[tier].note,
        sponsors: sponsors.filter((s) => s.tier === tier),
      };
    })
    .filter((t) => t.sponsors.length > 0);

  return (
    <main id="main-content">
      <PageHero
        title={<>Every car is built <span className="text-sun">together.</span></>}
        intro={`Over the last three seasons more than ${Math.floor(sponsors.length / 10) * 10} partners have given materials, machining, software and funding. Their support goes straight into the car and into the engineers who build it.`}
      >
        <ButtonLink href="#partner">Become a partner</ButtonLink>
        <ButtonLink href="#current" variant="outline-dark">Our sponsors</ButtonLink>
      </PageHero>

      <div className="border-b border-ink bg-sun py-6 text-ink">
        <Marquee items={sponsors.filter((s) => s.tier !== "supporter").map((s) => s.name)} label="Our sponsors" />
      </div>

      {/* The board: a pinned sideways carousel, each tier's package then its partners */}
      <Section id="current" labelledBy="current-title" className="pb-0 md:pb-0">
        <SectionHeader id="current-title" sketch="start" title="Thank you." intro="The partners who supported our last three cars, tier by tier. Keep scrolling to move through each one." />
      </Section>
      <div className="bg-paper text-ink">
        <SponsorCarousel
          tiers={tiers}
          fallback={
            <div className="px-4 pb-20 sm:px-6 md:pb-32">
              <div className="mx-auto max-w-[90rem] space-y-24">
                {tiers.map((t) => (
                  <div key={t.tier} role="group" aria-labelledby={`tier-${t.tier}`}>
                    <div className="mb-10 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t-4 border-ink pt-6">
                      <h3 id={`tier-${t.tier}`} className="display text-6xl md:text-8xl">{t.label}</h3>
                      {t.amount && <p className="display text-3xl text-muted md:text-4xl">{t.amount}</p>}
                    </div>
                    <LogoBoard sponsors={t.sponsors} tier={t.tier} label={`${t.label} sponsors`} />
                  </div>
                ))}
              </div>
            </div>
          }
        />
      </div>

      {/* The ask, last: ways to help and the enquiry form */}
      <Section id="ways" tone="dark" labelledBy="partner-title" sketch="end">
        <SectionHeader
          id="partner-title"
          tone="dark"
          title="Help build the next car."
          intro="Your brand on a car that races internationally, early access to Western's engineering talent, and a direct hand in student innovation."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4">
          {waysToGive.map((w, i) => (
            <Reveal key={w.title} delay={stagger(i)} className={`border-t border-line-dark py-8 lg:px-6 ${i > 0 ? "lg:border-s" : "lg:ps-0"}`}>
              <h3 className="display text-4xl">{w.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-dark">{w.detail}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="partner" labelledBy="form-title">
        <SectionHeader
          id="form-title"
          title="Start the conversation."
          intro="Tell us a little about your company and how you'd like to help. The team will reply from our sponsorship inbox."
        />
        {email ? (
          <Reveal className="max-w-4xl">
            <SponsorForm email={email} interests={waysToGive.map((w) => w.title)} />
          </Reveal>
        ) : (
          <p className="text-lg font-semibold">Sponsorship contact coming soon</p>
        )}
      </Section>
    </main>
  );
}
