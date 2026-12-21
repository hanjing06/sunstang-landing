"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { HistoryCar, HistoryStop } from "@/content/types";

gsap.registerPlugin(useGSAP);

/*
  Chapter 3 of the home scroll story: "Built to compete.", the history of Sunstang as a road trip.

  One screen, not scroll-driven. You move through it chronologically by swiping left or right
  (touch, trackpad or mouse drag), by clicking a year on the timeline, or with the arrow keys on
  the timeline. The page itself scrolls past normally.

  Everything moves on one paused timeline (`drive`, one second per stop), so it always agrees:
    - the stop panels slide sideways: each stop's license plates from the workshop wall as its
      location marker (or a yellow road sign where there are none), and the story of how it went;
    - the car rides the timeline itself, inside a small window onto an SVG landscape: far
      mountains, near hills, the sun and the road's centre line scroll past at different speeds.
      As the car passes a stop its icon pops over to the car raced that year.

  Car icons come from content/history.ts (`car.icon`, a side view facing right). Until one is set,
  a placeholder silhouette with the year on it stands in.

  One set of markup serves both modes. Without JS or with reduced motion it is a plain vertical
  stack of the panels, with no timeline; the film adds .hr-film to the stage.
*/

type Competition = { name: string; short: string; blurb: string };

/** The landscape window, in its own 160 × 90 units. The car rides from x = PAD to x = 160 − PAD. */
const WIN = { w: 160, h: 90 };
const PAD = 22;
/** Car icon box in course units, origin at the middle of its wheels' contact line. */
const CAR = { w: 84, h: 26 };

const FAR =
  "M0 58 L18 40 L30 50 L48 30 L66 52 L82 38 L100 54 L118 34 L140 50 L160 42 L178 56 L196 36 L214 50 L232 32 L252 52 L270 40 L290 54 L308 34 L330 50 L350 38 L370 54 L388 32 L408 50 L428 40 L446 54 L466 36 L480 46 L480 72 L0 72 Z";
const NEAR = "M0 64 Q20 52 40 62 T80 60 T120 64 T160 58 T200 64 T240 56 T280 64 T320 58 T360 64 T400 56 T440 64 T480 60 L480 72 L0 72 Z";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-[1.1em] shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square">
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}

/** One car icon: the team's own side view, or the placeholder with the year on it. */
function CarIcon({ car, year }: { car: HistoryCar; year: string }) {
  if (car.icon) {
    return <image href={car.icon} x={-CAR.w / 2} y={-CAR.h} width={CAR.w} height={CAR.h} preserveAspectRatio="xMidYMax meet" />;
  }
  return (
    <g>
      {/* Placeholder: a low solar-car body, canopy and two wheels. Replace via content/history.ts. */}
      <path d="M -42 -7 C -40 -15 -22 -20 0 -20 C 20 -20 36 -15 42 -7 L 42 -5 L -42 -5 Z" fill="var(--sun)" />
      <ellipse cx="8" cy="-19" rx="8" ry="4.5" fill="var(--ink)" stroke="var(--sun)" strokeWidth="1.5" />
      <circle cx="-27" cy="-4" r="4" fill="var(--ink)" stroke="var(--paper)" strokeWidth="1.5" />
      <circle cx="27" cy="-4" r="4" fill="var(--ink)" stroke="var(--paper)" strokeWidth="1.5" />
      <text x="-16" y="-9" fontSize="8" fontWeight="700" fill="var(--ink)" letterSpacing="0.5">
        {year}
      </text>
    </g>
  );
}

/** The window the car drives through: a landscape that scrolls as the timeline moves. */
function Landscape({ cars, years }: { cars: HistoryCar[]; years: string[] }) {
  return (
    <svg viewBox={`0 0 ${WIN.w} ${WIN.h}`} className="block size-full">
      <rect width={WIN.w} height={WIN.h} fill="var(--ink)" />
      <circle className="hr-sun" cx="128" cy="22" r="9" fill="var(--sun)" />
      <path className="hr-far" d={FAR} fill="var(--paper)" fillOpacity="0.12" />
      <path className="hr-near" d={NEAR} fill="var(--paper)" fillOpacity="0.22" />
      <rect y="71" width={WIN.w} height="19" fill="var(--cocoa)" />
      <line x1="0" y1="71" x2={WIN.w} y2="71" stroke="var(--paper)" strokeOpacity="0.5" strokeWidth="1" />
      <line className="hr-lane" x1="0" y1="81" x2={WIN.w} y2="81" stroke="var(--sun)" strokeWidth="1.5" strokeDasharray="7 6" />
      <g className="hr-car">
        <g transform="scale(0.62)">
          {cars.map((c, i) => (
            <g key={i} className="hr-icon">
              <CarIcon car={c} year={years[i]} />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}

/** A guide sign. */
function Sign({ children }: { children: ReactNode }) {
  return (
    <div className="hr-sign w-[min(100%,30rem)] shrink-0 origin-bottom rounded-[0.7rem] bg-sun p-1.5 text-ink">
      <div className="rounded-[0.45rem] border-[3px] border-ink px-5 py-4 md:px-6 md:py-5">{children}</div>
    </div>
  );
}

/**
 * A stop's location marker: its license plates from the workshop wall, hung slightly askew and
 * overlapping like they are there, with the place captioned underneath.
 */
function Plates({ stop }: { stop: HistoryStop }) {
  const [first, ...rest] = stop.plates;
  return (
    <div className="hr-sign w-[min(100%,30rem)] shrink-0 origin-top">
      <div>
        <Image src={first.src} alt={first.alt} width={300} height={150} unoptimized className="relative z-10 w-[76%] -rotate-2" />
        {rest.map((p, i) => (
          <Image key={p.src} src={p.src} alt={p.alt} width={300} height={150} unoptimized className={`-mt-[12%] ms-auto block w-[62%] ${i % 2 ? "-rotate-1" : "rotate-3"}`} />
        ))}
      </div>
      <h3 className="display mt-5 text-3xl leading-[0.9] md:text-5xl">{stop.city}</h3>
      <p className="mt-2 font-medium text-paper/80 md:text-lg">
        {stop.event} · {stop.country}
      </p>
      <p className="mt-1 text-sm tabular-nums text-paper/60">
        {stop.year} · {stop.dates}
      </p>
    </div>
  );
}

function Panel({ sign, story }: { sign: ReactNode; story: ReactNode }) {
  return (
    <article className="hr-panel relative w-full shrink-0 border-t border-line-dark [.hr-film_&]:h-full [.hr-film_&]:w-screen [.hr-film_&]:border-0">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-12 [.hr-film_&]:h-full [.hr-film_&]:justify-center [.hr-film_&]:py-6">
        {sign}
        <div className="hr-story max-w-md">{story}</div>
      </div>
    </article>
  );
}

function CarLine({ car }: { car: HistoryCar }) {
  return <p className="mt-4 text-sm font-medium uppercase tracking-[0.08em] text-paper/60">Car: {car.name}</p>;
}

export default function HistoryRoad({
  stops,
  next,
  competitions,
}: {
  stops: HistoryStop[];
  next: { label: string; season: string; car: HistoryCar };
  competitions: readonly Competition[];
}) {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const go = useRef<(i: number) => void>(() => {});
  const years = [...stops.map((s) => s.year), next.season];
  const labels = [...stops.map((s) => `${s.year}, ${s.city}`), `${next.label}, ${next.season}`];
  const cars = [...stops.map((s) => s.car), next.car];
  const n = years.length;

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        const stage = el.querySelector<HTMLElement>(".hr-stage")!;
        const track = el.querySelector<HTMLElement>(".hr-track")!;
        const panels = gsap.utils.toArray<HTMLElement>(".hr-panel", el);
        const icons = gsap.utils.toArray<SVGGElement>(".hr-icon", el);
        stage.classList.add("hr-film");
        const span = n - 1;
        const from = PAD;
        const to = WIN.w - PAD;

        // The car's icon follows the car itself: it swaps as the car passes each stop.
        let shown = 0;
        gsap.set(icons, { autoAlpha: 0, scale: 1, transformOrigin: "50% 100%" });
        gsap.set(icons[0], { autoAlpha: 1 });
        const follow = () => {
          const i = Math.round(drive.time());
          if (i === shown) return;
          gsap.to(icons[shown], { autoAlpha: 0, scale: 0.6, duration: 0.15, ease: "power2.in", overwrite: true });
          gsap.fromTo(icons[i], { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "back.out(2.6)", overwrite: true });
          shown = i;
        };

        const drive = gsap.timeline({ paused: true, defaults: { ease: "none", duration: span }, onUpdate: follow });
        drive
          // The stops slide past.
          .fromTo(track, { xPercent: 0 }, { xPercent: (-100 * span) / n }, 0)
          // The window rides the timeline; inside it the car rides the window, so it is always
          // right above the stop it is at, and the window never leaves the timeline's ends.
          .fromTo(el.querySelector(".hr-cursor"), { xPercent: 0 }, { xPercent: 100 }, 0)
          .fromTo(el.querySelector(".hr-window"), { xPercent: (-100 * from) / WIN.w }, { xPercent: (-100 * to) / WIN.w }, 0)
          .fromTo(el.querySelector(".hr-car"), { x: from, y: 78 }, { x: to, y: 78 }, 0)
          // The landscape: further things move slower.
          .fromTo(el.querySelector(".hr-sun"), { x: 0 }, { x: -24 }, 0)
          .fromTo(el.querySelector(".hr-far"), { x: 0 }, { x: -WIN.w }, 0)
          .fromTo(el.querySelector(".hr-near"), { x: 0 }, { x: -2 * WIN.w }, 0)
          .fromTo(el.querySelector(".hr-lane"), { strokeDashoffset: 0 }, { strokeDashoffset: 130 * span }, 0);
        panels.forEach((panel, i) => {
          if (i === 0) return;
          // Each sign swings upright as you pull up to it; the story rises in after it.
          drive.fromTo(panel.querySelector(".hr-sign"), { rotation: -6, yPercent: 8 }, { rotation: 0, yPercent: 0, duration: 0.5, ease: "power2.out" }, i - 0.55);
          drive.fromTo(panel.querySelector(".hr-story"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" }, i - 0.35);
        });
        drive.progress(0);

        let at = 0;
        go.current = contextSafe!((target: number) => {
          const i = Math.max(0, Math.min(span, target));
          if (i === at) return;
          const far = Math.abs(i - at);
          at = i;
          setIndex(i);
          // Further stops take longer, like a longer drive, but never drag.
          gsap.to(drive, { progress: i / span, duration: Math.min(0.9 + 0.35 * far, 2.4), ease: "power3.inOut", overwrite: true });
        });

        // Swipe left for later, right for earlier: touch, pen or mouse drag...
        let start: { x: number; y: number } | null = null;
        const down = (e: PointerEvent) => void (start = { x: e.clientX, y: e.clientY });
        const up = (e: PointerEvent) => {
          if (!start) return;
          const dx = e.clientX - start.x;
          const dy = e.clientY - start.y;
          start = null;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go.current(at + (dx < 0 ? 1 : -1));
        };
        // ...and a sideways trackpad swipe: one stop per gesture.
        let sum = 0;
        let locked = false;
        let idle: ReturnType<typeof setTimeout> | undefined;
        const wheel = (e: WheelEvent) => {
          if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
          e.preventDefault(); // not the browser's back/forward gesture
          sum += e.deltaX;
          clearTimeout(idle);
          idle = setTimeout(() => ((sum = 0), (locked = false)), 180);
          if (!locked && Math.abs(sum) > 40) {
            locked = true;
            go.current(at + (sum > 0 ? 1 : -1));
          }
        };
        stage.addEventListener("pointerdown", down);
        stage.addEventListener("pointerup", up);
        stage.addEventListener("wheel", wheel, { passive: false });

        return () => {
          stage.removeEventListener("pointerdown", down);
          stage.removeEventListener("pointerup", up);
          stage.removeEventListener("wheel", wheel);
          clearTimeout(idle);
          stage.classList.remove("hr-film");
          go.current = () => {};
          setIndex(0);
        };
      });
    },
    { scope: root },
  );

  const onKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const i = Math.max(0, Math.min(n - 1, index + (e.key === "ArrowRight" ? 1 : -1)));
    go.current(i);
    e.currentTarget.querySelectorAll<HTMLButtonElement>(".hr-stop")[i]?.focus();
  };

  return (
    <section ref={root} aria-labelledby="race-title" className="bg-ink text-paper">
      {/* overflow-clip, not hidden: focusing a timeline button must never scroll the stage sideways. */}
      <div className="hr-stage relative touch-pan-y [&.hr-film]:flex [&.hr-film]:h-svh [&.hr-film]:min-h-[640px] [&.hr-film]:cursor-grab [&.hr-film]:select-none [&.hr-film]:flex-col [&.hr-film]:overflow-clip [&.hr-film]:active:cursor-grabbing">
        <div className="relative z-20 mx-auto w-full max-w-[90rem] px-4 py-16 sm:px-6 md:py-24 [.hr-film_&]:shrink-0 [.hr-film_&]:py-0 [.hr-film_&]:pt-[4svh]">
          <h2 id="race-title" className="display text-[10vw] leading-[0.85] lg:text-8xl 2xl:text-9xl">
            Built to compete.
          </h2>

          {/* The timeline: every stop is a button; the car drives to the one you pick. */}
          <nav aria-label="Sunstang history" onKeyDown={onKey} className="relative mt-6 hidden [.hr-film_&]:block">
            {/* The window onto the landscape, riding the line. Decorative. */}
            <div aria-hidden="true" className="relative h-[5.625rem] md:h-[7.875rem]">
              <div className="hr-cursor pointer-events-none absolute inset-0">
                <div className="hr-window absolute bottom-2 left-0 h-full w-40 overflow-hidden rounded-md border-2 border-paper/60 md:w-56">
                  <Landscape cars={cars} years={years} />
                </div>
              </div>
            </div>
            <div className="relative">
              <div aria-hidden="true" className="absolute inset-x-0 top-[7px] border-t border-paper/40" />
              <ol className="relative flex justify-between">
                {years.map((y, i) => (
                  <li key={i} className={`flex w-0 ${i === 0 ? "justify-start" : i === n - 1 ? "justify-end" : "justify-center"}`}>
                    <button
                      type="button"
                      onClick={() => go.current(i)}
                      aria-label={labels[i]}
                      aria-current={i === index ? "step" : undefined}
                      tabIndex={i === index ? 0 : -1}
                      className={`hr-stop group flex shrink-0 flex-col gap-2 ${i === 0 ? "-ms-[7px] items-start" : i === n - 1 ? "-me-[7px] items-end" : "items-center"}`}
                    >
                      <span aria-hidden="true" className={`size-3.5 rounded-full border-2 border-ink transition-[background-color,scale] duration-200 group-hover:scale-125 ${i <= index ? "bg-sun" : "bg-paper/60"}`} />
                      <span aria-hidden="true" className={`display whitespace-nowrap text-sm tabular-nums transition-colors duration-200 md:text-lg ${i === index ? "text-sun" : "text-paper/70 group-hover:text-paper max-md:invisible"}`}>
                        {y}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
        </div>

        {/* The stops, below the timeline: they slide past inside this area and never cover it. */}
        <div className="relative [.hr-film_&]:min-h-0 [.hr-film_&]:flex-1 [.hr-film_&]:overflow-clip">
          <div className="hr-track flex flex-col [.hr-film_&]:absolute [.hr-film_&]:inset-0 [.hr-film_&]:w-max [.hr-film_&]:flex-row">
            {stops.map((s, i) => (
              <Panel
                key={i}
                sign={
                  s.plates.length ? (
                    <Plates stop={s} />
                  ) : (
                  <Sign>
                    <p className="flex items-center justify-between gap-4 text-sm font-semibold uppercase tracking-[0.08em]">
                      {s.event}
                      <Arrow className="text-2xl" />
                    </p>
                    <h3 className="display mt-3 text-4xl leading-[0.85] md:text-7xl">{s.city}</h3>
                    <p className="mt-2 font-medium md:text-lg">{s.country}</p>
                    <div className="mt-4 flex items-baseline justify-between gap-4 border-t-[3px] border-ink pt-3">
                      <span className="display text-2xl tabular-nums md:text-4xl">{s.year}</span>
                      <span className="text-sm font-medium">{s.dates}</span>
                    </div>
                  </Sign>
                  )
                }
                story={
                  <>
                    <p className="display text-2xl text-sun md:text-4xl">{s.result}</p>
                    <p className="mt-3 leading-relaxed text-paper/85 md:mt-4 md:text-lg">{s.story}</p>
                    <CarLine car={s.car} />
                  </>
                }
              />
            ))}

            {/* The next stop: where the current car is headed. */}
            <Panel
              sign={
                <Sign>
                  <p className="flex items-center justify-between gap-4 text-sm font-semibold uppercase tracking-[0.08em]">
                    {next.label}
                    <span className="display text-xl tabular-nums">{next.season}</span>
                  </p>
                  <ul className="mt-2 divide-y-[3px] divide-ink">
                    {competitions.map((c) => (
                      <li key={c.short} className="flex items-center justify-between gap-4 py-2">
                        <h3 className="display text-4xl leading-[0.9] md:text-7xl">
                          <span className="sr-only">{c.name} </span>
                          <span aria-hidden="true">{c.short}</span>
                        </h3>
                        <Arrow className="text-3xl md:text-4xl" />
                      </li>
                    ))}
                  </ul>
                </Sign>
              }
              story={
                <>
                  <ul className="space-y-4 md:space-y-6">
                    {competitions.map((c) => (
                      <li key={c.short}>
                        <p className="display text-xl text-sun md:text-3xl">{c.name}</p>
                        <p className="mt-2 leading-relaxed text-paper/85 max-md:[.hr-film_&]:hidden md:text-lg">{c.blurb}</p>
                      </li>
                    ))}
                  </ul>
                  <CarLine car={next.car} />
                </>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
