"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { HistoryStop } from "@/content/types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
  Chapter 3 of the home scroll story: "Built to compete.", the history of Sunstang as a road trip.

  The stage pins and scrolling drives it sideways down a road, one stop per snapped step. Every
  stop is a panel with a photo from that place behind it, drifting slower than the road (parallax),
  and a yellow road sign naming the year, event, place and dates, with how it went beside it.
  The last panel is the next stop: the competitions the current car is built for.

  One set of markup serves both modes. Without JS or with reduced motion it is a plain vertical
  stack of the same panels; the film adds .hr-film to the stage, which lays the panels out in a row.

  Content: content/history.ts (stops, oldest first) and content/site.ts (competitions).
*/

/** Scroll distance per stop, in viewport heights. */
const STEP_VH = 0.9;

type Competition = { name: string; short: string; blurb: string };

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-[1.1em] shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square">
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}

function Photo({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="hr-photo absolute inset-y-0 left-0 w-full [.hr-film_&]:left-[-20%] [.hr-film_&]:w-[140%]">
        <Image src={src} alt={alt} fill sizes="140vw" priority={priority} className="object-cover" />
      </div>
      {/* Flat dim so the type stays legible on any photo. */}
      <div className="absolute inset-0 bg-ink/60" />
    </div>
  );
}

/** The road the signs stand beside: an edge line and a dashed centre line, continuous across panels. */
function Road() {
  return (
    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[14svh] border-t-2 border-paper/60 bg-ink">
      <svg className="absolute inset-x-0 top-1/2 h-1 w-full -translate-y-1/2">
        <line x1="0" y1="2" x2="100%" y2="2" stroke="var(--sun)" strokeWidth="4" strokeDasharray="56 44" />
      </svg>
    </div>
  );
}

/** A guide sign on two posts. The posts reach down to the road. */
function Sign({ children }: { children: React.ReactNode }) {
  return (
    <div className="hr-sign flex origin-bottom flex-col">
      <div className="w-[min(88vw,30rem)] rounded-[0.7rem] bg-sun p-1.5 text-ink">
        <div className="rounded-[0.45rem] border-[3px] border-ink px-5 py-4 md:px-6 md:py-5">{children}</div>
      </div>
      <div aria-hidden="true" className="flex h-[6svh] justify-around px-16 md:h-[14svh]">
        <span className="w-2 bg-muted-dark" />
        <span className="w-2 bg-muted-dark" />
      </div>
    </div>
  );
}

function Panel({ photo, photoAlt, priority, sign, story }: { photo: string; photoAlt: string; priority?: boolean; sign: React.ReactNode; story: React.ReactNode }) {
  return (
    <article className="hr-panel relative min-h-[90svh] w-full shrink-0 overflow-hidden [.hr-film_&]:h-full [.hr-film_&]:min-h-0 [.hr-film_&]:w-screen">
      <Photo src={photo} alt={photoAlt} priority={priority} />
      <Road />
      <div className="absolute inset-x-0 bottom-[14svh] top-0 mx-auto flex max-w-[90rem] flex-col justify-end gap-8 px-4 pt-28 sm:px-6 md:flex-row md:items-end md:justify-between md:gap-12 [.hr-film_&]:pt-[22svh]">
        <div className="hr-story max-w-md md:order-last md:mb-[14svh]">{story}</div>
        {sign}
      </div>
    </article>
  );
}

export default function HistoryRoad({
  stops,
  next,
  competitions,
}: {
  stops: HistoryStop[];
  next: { label: string; season: string; photo: string; photoAlt: string };
  competitions: readonly Competition[];
}) {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const years = [...stops.map((s) => s.year), next.season];
  const n = years.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        const stage = el.querySelector<HTMLElement>(".hr-stage")!;
        const track = el.querySelector<HTMLElement>(".hr-track")!;
        const panels = gsap.utils.toArray<HTMLElement>(".hr-panel", el);
        stage.classList.add("hr-film");

        let active = 0;
        const drive = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${(n - 1) * STEP_VH * window.innerHeight}`,
            pin: true,
            scrub: 0.8,
            snap: { snapTo: 1 / (n - 1), inertia: false, duration: { min: 0.3, max: 0.9 }, delay: 0.08, ease: "power2.inOut" },
            invalidateOnRefresh: true,
            refreshPriority: 0, // after the pins above it (see team-story.tsx)
            onUpdate: (self) => {
              const i = Math.round(self.progress * (n - 1));
              if (i !== active) setIndex((active = i));
            },
            // The navbar slides away while the road holds the screen (it comes back on focus).
            onToggle: (self) => {
              if (self.isActive) document.documentElement.dataset.nav = "hidden";
              else delete document.documentElement.dataset.nav;
            },
          },
        });
        drive
          .fromTo(track, { x: 0 }, { x: () => -(track.scrollWidth - stage.clientWidth), duration: 1 }, 0)
          .fromTo(el.querySelector(".hr-cursor"), { xPercent: 0 }, { xPercent: 100, duration: 1 }, 0);

        panels.forEach((panel, i) => {
          const near = { trigger: panel, containerAnimation: drive, scrub: true };
          // The place drifts slower than the road.
          gsap.fromTo(panel.querySelector(".hr-photo"), { xPercent: 10 }, { xPercent: -10, ease: "none", scrollTrigger: { ...near, start: "left right", end: "right left" } });
          if (i === 0) return;
          // Each sign swings upright as you reach it; the story rises in after it.
          gsap.fromTo(panel.querySelector(".hr-sign"), { rotation: -6, yPercent: 8 }, { rotation: 0, yPercent: 0, ease: "power2.out", scrollTrigger: { ...near, start: "left 95%", end: "left 35%" } });
          gsap.fromTo(panel.querySelector(".hr-story"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, ease: "power2.out", scrollTrigger: { ...near, start: "left 55%", end: "left 15%" } });
        });

        return () => {
          stage.classList.remove("hr-film");
          delete document.documentElement.dataset.nav;
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="race-title" className="bg-ink text-paper">
      <div className="hr-stage relative [&.hr-film]:h-svh [&.hr-film]:min-h-[600px] [&.hr-film]:overflow-hidden">
        {/* Header: above the panels when static, over the road while driving. */}
        <div className="relative z-20 mx-auto max-w-[90rem] px-4 py-16 sm:px-6 md:py-24 [.hr-film_&]:absolute [.hr-film_&]:inset-x-0 [.hr-film_&]:top-0 [.hr-film_&]:py-0 [.hr-film_&]:pt-[3svh]">
          <div className="flex items-end justify-between gap-6">
            <h2 id="race-title" className="display text-[10vw] leading-[0.85] lg:text-8xl 2xl:text-9xl">
              Built to compete.
            </h2>
            <p aria-hidden="true" className="hidden shrink-0 pb-1 text-2xl tabular-nums text-sun display md:text-4xl [.hr-film_&]:block">
              {years[index]}
            </p>
          </div>
          {/* Route: one stop per mark, the gold cursor is where you are. */}
          <div aria-hidden="true" className="relative mt-5 hidden h-3 [.hr-film_&]:block">
            <div className="absolute inset-x-0 top-1/2 border-t border-paper/40" />
            <div className="absolute inset-0 flex justify-between">
              {years.map((y, i) => (
                <span key={i} className={`mt-[3px] size-1.5 rounded-full transition-colors duration-300 ${i <= index ? "bg-sun" : "bg-paper/50"}`} />
              ))}
            </div>
            <div className="hr-cursor absolute inset-0">
              <span className="absolute left-0 top-0 size-3 -translate-x-1/2 rounded-full bg-sun" />
            </div>
          </div>
        </div>

        <div className="hr-track flex flex-col [.hr-film_&]:absolute [.hr-film_&]:inset-0 [.hr-film_&]:w-max [.hr-film_&]:flex-row">
          {stops.map((s, i) => (
            <Panel
              key={i}
              photo={s.photo}
              photoAlt={s.photoAlt}
              priority={i === 0}
              sign={
                <Sign>
                  <p className="flex items-center justify-between gap-4 text-sm font-semibold uppercase tracking-[0.08em]">
                    {s.event}
                    <Arrow className="text-2xl" />
                  </p>
                  <h3 className="display mt-3 text-5xl leading-[0.85] md:text-7xl">{s.city}</h3>
                  <p className="mt-2 text-lg font-medium">{s.country}</p>
                  <div className="mt-4 flex items-baseline justify-between gap-4 border-t-[3px] border-ink pt-3">
                    <span className="display text-3xl tabular-nums md:text-4xl">{s.year}</span>
                    <span className="text-sm font-medium">{s.dates}</span>
                  </div>
                </Sign>
              }
              story={
                <>
                  <p className="display text-3xl text-sun md:text-4xl">{s.result}</p>
                  <p className="mt-4 text-lg leading-relaxed text-paper/85">{s.story}</p>
                </>
              }
            />
          ))}

          {/* The next stop: where the current car is headed. */}
          <Panel
            photo={next.photo}
            photoAlt={next.photoAlt}
            sign={
              <Sign>
                <p className="flex items-center justify-between gap-4 text-sm font-semibold uppercase tracking-[0.08em]">
                  {next.label}
                  <span className="display text-xl tabular-nums">{next.season}</span>
                </p>
                <ul className="mt-3 divide-y-[3px] divide-ink">
                  {competitions.map((c) => (
                    <li key={c.short} className="flex items-center justify-between gap-4 py-2">
                      <h3 className="display text-5xl leading-[0.9] md:text-7xl">
                        <span className="sr-only">{c.name} </span>
                        <span aria-hidden="true">{c.short}</span>
                      </h3>
                      <Arrow className="text-4xl" />
                    </li>
                  ))}
                </ul>
              </Sign>
            }
            story={
              <ul className="space-y-6">
                {competitions.map((c) => (
                  <li key={c.short}>
                    <p className="display text-2xl text-sun md:text-3xl">{c.name}</p>
                    <p className="mt-2 text-lg leading-relaxed text-paper/85">{c.blurb}</p>
                  </li>
                ))}
              </ul>
            }
          />
        </div>
      </div>
    </section>
  );
}
