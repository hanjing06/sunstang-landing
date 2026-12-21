import type { CSSProperties } from "react";
import ButtonLink from "@/components/ui/button-link";
import CarSketch from "@/components/ui/car-sketch";
import Reveal from "@/components/ui/reveal";
import { stagger } from "@/components/ui/stagger";

/*
  Home hero with kinetic type. Pure CSS (see "Home hero" in app/globals.css), so it plays on
  first paint with no JS, holds while the Icarus intro runs, and shows its final state under
  reduced motion.

    1. "We race / on sunlight." rise line by line out of a mask.
    2. Gold charges across "sunlight." left to right, like light landing on the array.
    3. Every subteam's name rolls past once, slowing down, and lands on "One car."
    4. The pitch and CTAs rise in; the stats keep the site's scroll reveal.
*/

const numberWords = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

/** Seconds. The roll starts once the headline has landed and decelerates like a slot reel. */
const ROLL_START = 1.2;
const FIRST_GAP = 0.13;
const LAST_GAP = 0.32;

function rollTimings(count: number) {
  // count names + the final "One car." → count gaps between entries.
  const gaps = Array.from({ length: count + 1 }, (_, i) => FIRST_GAP + (LAST_GAP - FIRST_GAP) * (i / count) ** 2);
  const starts: number[] = [];
  let t = ROLL_START;
  for (const g of gaps) {
    starts.push(t);
    t += g;
  }
  return { gaps, starts };
}

export default function Hero({
  founded,
  subsystemNames,
  stats,
}: {
  founded: number;
  subsystemNames: string[];
  stats: readonly { value: string; label: string }[];
}) {
  const count = numberWords[subsystemNames.length] ?? String(subsystemNames.length);
  const { gaps, starts } = rollTimings(subsystemNames.length);
  const landAt = starts[starts.length - 1] + gaps[gaps.length - 1];

  return (
    <section aria-labelledby="hero-title" className="kinetic-hero relative overflow-hidden bg-ink px-4 pt-10 text-paper sm:px-6 md:pt-16">
      <CarSketch view="side" at="end" />
      <div className="relative mx-auto max-w-[90rem]">
        {/* Width sets the size (the longest word must fit), capped by height so the subteam roll plays above the fold. */}
        <h1 id="hero-title" className="display text-[min(17vw,16rem,calc(33svh-110px))] leading-[0.8]">
          <span className="kh-line">
            <span className="kh-rise" style={{ "--d": "0.15s" } as CSSProperties}>We race</span>
          </span>{" "}
          <span className="kh-line">
            <span className="kh-rise" style={{ "--d": "0.3s" } as CSSProperties}>
              on{" "}
              <span className="relative inline-block">
                sunlight.
                <span aria-hidden="true" className="kh-charge absolute inset-0 text-sun">sunlight.</span>
              </span>
            </span>
          </span>
        </h1>

        <p className="display mt-8 text-xl font-medium sm:text-3xl md:mt-10 md:text-4xl">
          <span className="sr-only">{count} subteams. One car.</span>
          <span aria-hidden="true" className="flex flex-wrap items-baseline gap-x-[0.3em]">
            <span className="kh-fade" style={{ "--d": `${ROLL_START - 0.15}s` } as CSSProperties}>{count} subteams.</span>
            <span className="kh-roll">
              {subsystemNames.map((name, i) => (
                <span
                  key={name}
                  className="kh-roll-step text-muted-dark"
                  style={{ "--in": `${starts[i]}s`, "--in-d": `${gaps[i]}s`, "--out": `${starts[i + 1]}s`, "--out-d": `${gaps[i + 1]}s` } as CSSProperties}
                >
                  {name}
                </span>
              ))}
              <span className="kh-roll-land text-sun" style={{ "--in": `${starts[subsystemNames.length]}s`, "--in-d": `${gaps[subsystemNames.length]}s` } as CSSProperties}>
                One car.
              </span>
            </span>
          </span>
        </p>

        <div className="kh-fade mt-10 pb-16" style={{ "--d": `${landAt}s` } as CSSProperties}>
          <p className="max-w-md text-lg leading-relaxed text-muted-dark">
            Western Sunstang is the student team that has designed, built and raced solar electric cars since {founded}. Built for the Formula Sun Grand Prix and the American Solar Challenge.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/sponsors#partner">Partner with us</ButtonLink>
            <ButtonLink href="/join" variant="outline-dark">Join the team</ButtonLink>
          </div>
        </div>
      </div>

      <dl className="mx-auto grid max-w-[90rem] grid-cols-2 border-t border-line-dark md:grid-cols-4">
        {stats.map((s, i) => (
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
  );
}
