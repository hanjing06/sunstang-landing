import Image from "next/image";
import SubsystemRow from "@/components/subsystem/subsystem-row";
import ButtonLink from "@/components/ui/button-link";
import Marquee from "@/components/ui/marquee";
import Reveal from "@/components/ui/reveal";
import CarSketch from "@/components/ui/car-sketch";
import { Section, SectionHeader } from "@/components/ui/section";
import { stagger } from "@/components/ui/stagger";
import { site } from "@/content/site";
import { sponsors } from "@/content/sponsors";
import { subsystems } from "@/content/subsystems";

const marqueeNames = sponsors.filter((s) => s.tier === "platinum" || s.tier === "gold" || s.tier === "silver").map((s) => s.name);

export default function HomePage() {
  return (
    <main id="main-content">
      {/* 1 — Hero: the headline is the design */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden bg-ink px-4 pt-10 text-paper sm:px-6 md:pt-16">
        <CarSketch view="side" at="end" />
        <div className="relative mx-auto max-w-[90rem]">
          <Reveal>
            <h1 id="hero-title" className="display text-[17vw] leading-[0.8] 2xl:text-[16rem]">
              We race{" "}
              <br />
              on <span className="text-sun">sunlight.</span>
            </h1>
          </Reveal>

          <div className="mt-10 pb-16">
            <Reveal delay={0.12}>
              <p className="max-w-md text-lg leading-relaxed text-muted-dark">
                Western Sunstang is the student team that has designed, built and raced solar electric cars since {site.founded}. Nine subteams. One car. Built for the Formula Sun Grand Prix and the American Solar Challenge.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/sponsors#partner">Partner with us</ButtonLink>
                <ButtonLink href="/join" variant="outline-dark">Join the team</ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>

        <dl className="mx-auto grid max-w-[90rem] grid-cols-2 border-t border-line-dark md:grid-cols-4">
          {site.stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={stagger(i)}
              className={`flex flex-col-reverse justify-end gap-3 py-8 ${i % 2 === 1 ? "border-s border-line-dark ps-4 sm:ps-6" : ""} ${i === 2 ? "md:border-s md:border-line-dark md:ps-6" : ""}`}
            >
              <dt className="max-w-[14rem] text-sm text-muted-dark">{s.label}</dt>
              <dd className="display text-6xl text-sun md:text-7xl">{s.value}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* 2 — Full-bleed team photo */}
      <figure className="relative h-[70vh] min-h-[420px] bg-ink">
        <Image src="/home/hero.webp" alt="The Sunstang team in purple shirts gathered around the car's chassis at competition" fill sizes="100vw" className="object-cover" />
        <figcaption className="absolute bottom-0 left-0 bg-ink px-4 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-paper sm:px-6">
          The team at competition
        </figcaption>
      </figure>

      {/* 3 — Manifesto */}
      <Section labelledBy="who-title">
        <h2 id="who-title" className="sr-only">Who we are</h2>
        <Reveal>
          <p className="max-w-6xl text-4xl font-medium leading-[1.12] tracking-[-0.02em] md:text-6xl">
            Western Engineering&apos;s longest-running mega-project. Students from engineering, science, business and media design, manufacture and race a car that runs on nothing but the sun.
          </p>
        </Reveal>
        <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <Reveal key={n} delay={stagger(n - 1)} className="relative aspect-[3/4]">
              <Image src={`/home/gallery-${n}.webp`} alt={n === 1 ? "Sunstang members working on the car" : ""} fill sizes="(max-width: 768px) 50vw, 25vw" className="photo object-cover" />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 4 — Subsystem index */}
      <Section id="subsystems" labelledBy="subsystems-title" className="border-t border-line">
        <SectionHeader
          id="subsystems-title"
          sketch="end"
          title={<>Nine teams.{" "}<br />One car.</>}
          intro="Every subteam owns a part of the car, from the cells on top to the tires on the road. Pick one to see its designs, goals and season timeline."
        />
        <ol>
          {subsystems.map((s, i) => (
            <SubsystemRow key={s.slug} subsystem={s} index={i} />
          ))}
        </ol>
      </Section>

      {/* 5 — Competitions */}
      <Section tone="dark" labelledBy="race-title" sketch="start">
        <SectionHeader id="race-title" tone="dark" title="Built to compete." />
        <div className="grid md:grid-cols-2">
          {site.competitions.map((c, i) => (
            <Reveal as="article" key={c.short} delay={stagger(i, 2)} className={`border-t border-line-dark py-10 ${i === 1 ? "md:border-s md:ps-12" : "md:pe-12"}`}>
              <p aria-hidden="true" className="display text-[9rem] text-sun md:text-[7rem] lg:text-[9rem] 2xl:text-[12rem]">{c.short}</p>
              <h3 className="mt-6 text-2xl font-semibold">{c.name}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted-dark">{c.blurb}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 6 — Sponsors: ticker + the ask */}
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

      {/* 7 — Join */}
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
