import Hero from "@/components/home/hero";
import HistoryRoad from "@/components/home/history-road";
import ManifestoFilm from "@/components/home/manifesto-film";
import SubteamRing from "@/components/home/subteam-ring";
import TeamStory from "@/components/home/team-story";
import ButtonLink from "@/components/ui/button-link";
import Marquee from "@/components/ui/marquee";
import Reveal from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { history, nextStop } from "@/content/history";
import { site } from "@/content/site";
import { sponsors } from "@/content/sponsors";
import { subsystems } from "@/content/subsystems";

const marqueeNames = sponsors.filter((s) => s.tier === "platinum" || s.tier === "gold" || s.tier === "silver").map((s) => s.name);

export default function HomePage() {
  return (
    <main id="main-content">
      {/* 1 — Hero: the headline is the design, set in motion */}
      <Hero founded={site.founded} stats={site.stats} subsystemNames={subsystems.map((s) => s.name)} />

      {/* 2 — Scroll story: the team photo opens to full bleed, then the manifesto plays as title cards */}
      <TeamStory />
      <ManifestoFilm copy="Western Engineering's | longest-running mega-project. | Students from engineering, | science, business and media | design, manufacture and *race* | a car that runs on | nothing but the *sun*." />

      {/* 3 — Scroll story: a ring of subteam photos you stand inside, turned one subteam per scroll step */}
      <SubteamRing subsystems={subsystems} />

      {/* 4 — Scroll story: the history of Sunstang as a road trip, one road sign per stop */}
      <HistoryRoad stops={history} next={nextStop} competitions={site.competitions} />

      {/* 5 — Sponsors: ticker + the ask */}
      <section aria-labelledby="partner-title" className="bg-sun py-20 text-ink md:py-32">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6">
          <Reveal>
            <h2 id="partner-title" className="display text-[17vw] leading-[0.82] lg:text-[13rem]">
              Put your name{" "}
              <br />
              on the car.
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <p className="max-w-lg text-lg leading-relaxed">
              More than 60 partners put materials, machining, software and funding into our last three cars. Your logo races with the next one.
            </p>
            <ButtonLink href="/sponsors#partner" variant="ink">Become a partner</ButtonLink>
          </Reveal>
        </div>
        <div className="mt-20 border-y border-ink py-6">
          <Marquee items={marqueeNames} label="Some of our sponsors" />
        </div>
      </section>

      {/* 6 — Join */}
      <Section tone="dark" labelledBy="join-title" sketch="end">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <Reveal>
            <h2 id="join-title" className="display text-[10vw] lg:text-8xl 2xl:text-9xl">
              Build a solar car before you graduate.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-lg leading-relaxed text-muted-dark">Any program, any year. Learn CAD, PCB design, composites or sponsorship on a real race car. We&apos;ll teach the rest.</p>
            <div className="mt-8">
              <ButtonLink href="/join">How to join</ButtonLink>
            </div>
          </Reveal>
        </div>
      </Section>
    </main>
  );
}
