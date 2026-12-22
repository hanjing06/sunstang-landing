import type { CSSProperties } from "react";
import ButtonLink from "@/components/ui/button-link";
import CarSketch from "@/components/ui/car-sketch";
import Reveal from "@/components/ui/reveal";
import { stagger } from "@/components/ui/stagger";
import { loading } from "@/content/screens";

/*
  Home hero with kinetic type. Pure CSS (see "Home hero" in app/globals.css), so it plays on
  first paint with no JS, holds while the Icarus intro runs, and shows its final state under
  reduced motion.

    1. The wordmark is the header. After the loading screen it is already there: the loader's own
       wordmark grows and lands exactly on it (components/loading/gate.ts finds it by
       `data-loading-target`). Otherwise it rises out of a mask.
    2. Every subteam's name whirls past once like a slot reel running down, and "One car." eases into place.
    3. The pitch and CTAs rise in; the stats keep the site's scroll reveal.
*/

const numberWords = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

/**
 * The roll, in seconds. The names start fast and each takes SLOWDOWN times longer than the one
 * before, like a reel running down, until "One car." eases to a stop.
 */
const ROLL_START = 0.6;
const FIRST_GAP = 0.04;
const SLOWDOWN = 1.25;

function rollTimings(count: number) {
  // count names + the final "One car." → count gaps between entries.
  // The last one gets twice its share, because its easing (--settle) starts at the reel's speed and
  // brakes to zero.
  const gaps = Array.from({ length: count + 1 }, (_, i) => FIRST_GAP * SLOWDOWN ** i * (i === count ? 2 : 1));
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
    <section aria-labelledby="hero-title" className="kinetic-hero bg-paper text-espresso">
      <div className="relative overflow-hidden px-4 pt-[var(--hero-pad)] sm:px-6">
        <div className="@container relative mx-auto max-w-[90rem]">
          <div className="absolute bottom-10 right-0 top-[22cqw] hidden w-[52%] md:block">
            <CarSketch view="plan" at="end" />
          </div>
          {/* Sized from its container, so the one word always runs edge to edge. Keep the weight and
              letter spacing the same as .loading-mark, or the loader's wordmark won't land cleanly. */}
          <h1 id="hero-title" className="display relative whitespace-nowrap text-[18cqw]">
            <span className="kh-line">
              <span className="hero-wordmark kh-rise">
                <span data-loading-target="">{loading.wordmark.join("")}</span>
              </span>
            </span>
          </h1>

          <p className="display mt-6 text-xl sm:text-3xl md:mt-8 md:text-4xl">
            <span className="sr-only">{count} subteams. One car.</span>
            <span aria-hidden="true" className="flex flex-wrap items-baseline gap-x-[0.3em]">
              <span className="kh-fade" style={{ "--d": `${ROLL_START - 0.15}s` } as CSSProperties}>{count} subteams.</span>
              <span className="kh-roll">
                {subsystemNames.map((name, i) => (
                  <span
                    key={name}
                    className="kh-roll-step text-bark"
                    style={{ "--in": `${starts[i]}s`, "--in-d": `${gaps[i]}s`, "--out": `${starts[i + 1]}s`, "--out-d": `${gaps[i + 1]}s`, "--out-ease": i === subsystemNames.length - 1 ? "var(--settle)" : "linear" } as CSSProperties}
                  >
                    {name}
                  </span>
                ))}
                <span className="kh-roll-land" style={{ "--in": `${starts[subsystemNames.length]}s`, "--in-d": `${gaps[subsystemNames.length]}s` } as CSSProperties}>
                  One car.
                </span>
              </span>
            </span>
          </p>

          <div className="kh-fade mt-10 pb-16" style={{ "--d": `${landAt}s` } as CSSProperties}>
            <p className="max-w-md text-lg leading-relaxed text-bark">
              Western Sunstang is the student team that has designed, built and raced solar electric cars since {founded}. Built for the Formula Sun Grand Prix and the American Solar Challenge.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/sponsors#partner">Partner with us</ButtonLink>
              <ButtonLink href="/join" variant="outline">Join the team</ButtonLink>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-espresso px-4 text-paper sm:px-6">
        <dl className="mx-auto grid max-w-[90rem] grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={stagger(i)}
              className={`flex flex-col-reverse justify-end gap-3 py-8 ${i % 2 === 1 ? "border-s border-line-dark ps-4 sm:ps-6" : ""} ${i === 2 ? "md:border-s md:border-line-dark md:ps-6" : ""}`}
            >
              <dt className="max-w-[14rem] text-sm text-latte">{s.label}</dt>
              <dd className="display text-6xl text-gold md:text-7xl">{s.value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
