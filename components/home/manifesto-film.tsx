"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
  The manifesto as a motion-graphics title sequence, scrolled like a film.

  Copy conventions (edit in app/page.tsx):
    |        splits the copy into beats, one full-screen title card each
    *word*   a keyword: it punches in from a zoom, whatever the card's style
  Both are stripped for screen readers and for the plain paragraph.

  The stage pins; each scroll step snaps to the next card. Cards alternate between rising and
  sliding in (STYLES below) over a slow camera push.
  The last card is the finale: its other words drop away and the keyword rushes the camera,
  clearing the screen for the subteam ring, which plays its own entrance (subteam-ring.tsx).

  Every tween is a fromTo and each card is shown only inside its own beat (tl.set at both ends),
  so whatever the scroll position, refresh or resize, at most one card is on screen.

  Without JS or with reduced motion the cards are hidden and the plain paragraph shows instead.
*/

type Word = { text: string; key: boolean };
type Style = "rise" | "track" | "slide" | "split" | "chars" | "zoom";

/** Entrance per card, in order, repeating. The last card always rises, then runs the finale.
 *  "track", "split", "chars" and "zoom" are also implemented below if you want more variety. */
const STYLES: Style[] = ["rise", "slide"];
/** Scroll distance per beat, in viewport heights. */
const BEAT_VH = 0.6;
/** Extra beats of scroll for the finale's exit. */
const FINALE = 0.7;

function words(copy: string): Word[] {
  return copy
    .trim()
    .split(/\s+/)
    .map((raw) => {
      const m = raw.match(/^(.*)\*(.+)\*(.*)$/);
      return m ? { text: m[1] + m[2] + m[3], key: true } : { text: raw, key: false };
    });
}

export default function ManifestoFilm({ copy }: { copy: string }) {
  const root = useRef<HTMLDivElement>(null);
  const beats = copy.split("|").map(words);
  const styleOf = (i: number): Style => (i === beats.length - 1 ? "rise" : STYLES[i % STYLES.length]);
  const plain = beats
    .flat()
    .map((w) => w.text)
    .join(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        const stage = el.querySelector<HTMLElement>(".mf-stage")!;
        const cards = gsap.utils.toArray<HTMLElement>(".mf-beat", el);

        // One line filling ~88% of the width on wide screens; on phones the card wraps, sized so its
        // longest word fills the width. Capped by height either way.
        const fit = () => {
          const w = stage.clientWidth * 0.88;
          const h = stage.clientHeight * 0.34;
          const narrow = stage.clientWidth < 768;
          cards.forEach((c) => {
            const line = c.querySelector<HTMLElement>(".mf-line")!;
            // Measure at rest, whatever the tracking entrance has done to the letter spacing.
            const spacing = line.style.letterSpacing;
            line.style.letterSpacing = "-0.01em";
            line.style.fontSize = "100px";
            line.style.whiteSpace = "nowrap";
            line.style.maxWidth = "";
            const widest = narrow
              ? Math.max(...Array.from(line.querySelectorAll<HTMLElement>(".mf-in"), (p) => p.offsetWidth))
              : line.scrollWidth;
            let size = Math.min((100 * w) / widest, h);
            line.style.fontSize = `${size}px`;
            if (narrow) {
              line.style.whiteSpace = "normal";
              line.style.maxWidth = `${w}px`;
              while (line.scrollHeight > h * 2 && size > 24) {
                size *= 0.92;
                line.style.fontSize = `${size}px`;
              }
            }
            line.style.letterSpacing = spacing;
          });
        };
        fit();
        stage.classList.add("mf-film");

        const tl = gsap.timeline({
          defaults: { immediateRender: false },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${(cards.length + FINALE) * BEAT_VH * window.innerHeight}`,
            pin: true,
            scrub: 0.5,
            snap: { snapTo: "labels", duration: { min: 0.3, max: 0.8 }, delay: 0.05, ease: "power2.inOut", inertia: false },
            onRefresh: fit,
            refreshPriority: 2, // after the team photo's pin, before the subteam ring (see team-story.tsx)
          },
        });

        // Start state, rendered now: every card hidden, every word and letter behind its mask.
        gsap.set(cards, { autoAlpha: 0, scale: 1, rotation: 0 });
        gsap.set(el.querySelectorAll(".mf-line"), { scale: 1, autoAlpha: 1, letterSpacing: "-0.01em" });
        gsap.set(el.querySelectorAll(".mf-in"), { xPercent: 0, yPercent: 110, scale: 1, autoAlpha: 1 });
        gsap.set(el.querySelectorAll(".mf-ch"), { yPercent: 110 });

        const rest = { xPercent: 0, yPercent: 0, scale: 1, autoAlpha: 1 };

        cards.forEach((card, i) => {
          const line = card.querySelector<HTMLElement>(".mf-line")!;
          const parts = Array.from(card.querySelectorAll<HTMLElement>(".mf-in"));
          const keys = parts.filter((p) => p.dataset.key === "1");
          const plainParts = parts.filter((p) => p.dataset.key !== "1");
          const style = card.dataset.style as Style;
          const finale = i === cards.length - 1;
          const t = i;
          const outAt = t + 0.72;

          // Visible only inside its own beat (the finale clears itself).
          tl.set(card, { autoAlpha: 1 }, t);
          if (!finale) tl.set(card, { autoAlpha: 0 }, t + 1);

          // Camera: a slow push in through the beat.
          tl.fromTo(card, { scale: 0.94 }, { scale: 1.06, duration: 1, ease: "none" }, t);

          // Keywords punch in from a zoom in every style.
          keys.forEach((p, j) => {
            tl.fromTo(p, { ...rest, scale: 2.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.34, ease: "back.out(2.8)" }, t + 0.16 + j * 0.05);
          });

          // Entrances.
          switch (style) {
            case "rise":
              plainParts.forEach((p, j) => tl.fromTo(p, { ...rest, yPercent: 110 }, { yPercent: 0, duration: 0.32, ease: "expo.out" }, t + j * 0.05));
              break;
            case "slide":
              plainParts.forEach((p, j) => tl.fromTo(p, { ...rest, xPercent: -105 }, { xPercent: 0, duration: 0.32, ease: "expo.out" }, t + j * 0.05));
              break;
            case "split":
              plainParts.forEach((p, j) =>
                tl.fromTo(p, { ...rest, yPercent: j % 2 ? 110 : -110 }, { yPercent: 0, duration: 0.34, ease: "expo.out" }, t + 0.02 * j),
              );
              break;
            case "chars":
              plainParts.forEach((p) => tl.set(p, rest, t));
              tl.fromTo(
                card.querySelectorAll(".mf-ch"),
                { yPercent: 110 },
                { yPercent: 0, duration: 0.28, ease: "back.out(1.8)", stagger: 0.012 },
                t,
              );
              break;
            case "track":
              plainParts.forEach((p) => tl.set(p, rest, t));
              tl.fromTo(line, { letterSpacing: "0.55em", autoAlpha: 0 }, { letterSpacing: "-0.01em", autoAlpha: 1, duration: 0.45, ease: "expo.out" }, t);
              break;
            case "zoom":
              plainParts.forEach((p) => tl.set(p, rest, t));
              tl.fromTo(line, { scale: 3.2, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.4, ease: "expo.out" }, t);
              break;
          }
          tl.addLabel(`beat-${i}`, t + 0.5);

          if (finale) {
            // The other words drop away, then the keyword rushes the camera and clears the screen.
            plainParts.forEach((p, j) => tl.fromTo(p, { yPercent: 0 }, { yPercent: 110, duration: 0.25, ease: "expo.in" }, outAt + j * 0.03));
            const hero = keys[keys.length - 1] ?? parts[parts.length - 1];
            tl.fromTo(hero, { scale: 1, autoAlpha: 1 }, { scale: 9, autoAlpha: 0, duration: 0.6, ease: "expo.in", transformOrigin: "50% 55%" }, outAt + 0.12);
            tl.set(card, { autoAlpha: 0 }, outAt + 0.75);
            tl.to({}, { duration: 0.1 }, outAt + 0.75);
            return;
          }

          // Exits, each the mirror of its entrance.
          switch (style) {
            case "rise":
              parts.forEach((p, j) => tl.fromTo(p, { yPercent: 0 }, { yPercent: -110, duration: 0.26, ease: "expo.in" }, outAt + j * 0.03));
              break;
            case "slide":
              parts.forEach((p, j) => tl.fromTo(p, { xPercent: 0 }, { xPercent: 105, duration: 0.26, ease: "expo.in" }, outAt + j * 0.03));
              break;
            case "split":
              parts.forEach((p, j) => tl.fromTo(p, { yPercent: 0 }, { yPercent: j % 2 ? -110 : 110, duration: 0.26, ease: "expo.in" }, outAt + 0.02 * j));
              break;
            case "chars":
              tl.fromTo(card.querySelectorAll(".mf-ch"), { yPercent: 0 }, { yPercent: -110, duration: 0.22, ease: "expo.in", stagger: 0.006 }, outAt);
              keys.forEach((p) => tl.fromTo(p, { yPercent: 0 }, { yPercent: -110, duration: 0.22, ease: "expo.in" }, outAt + 0.08));
              break;
            case "track":
              tl.fromTo(line, { letterSpacing: "-0.01em", autoAlpha: 1 }, { letterSpacing: "0.3em", autoAlpha: 0, duration: 0.26, ease: "expo.in" }, outAt);
              break;
            case "zoom":
              tl.fromTo(line, { scale: 1, autoAlpha: 1 }, { scale: 0.6, autoAlpha: 0, duration: 0.26, ease: "expo.in" }, outAt);
              break;
          }
        });

        return () => stage.classList.remove("mf-film");
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="bg-paper text-ink">
      <div className="mf-stage relative flex min-h-[60svh] items-center overflow-hidden px-4 py-24 sm:px-6 [&.mf-film]:h-svh [&.mf-film]:py-0">
        <p className="sr-only">{plain}</p>

        {/* Title cards: decorative, hidden until the film runs. */}
        {beats.map((beat, i) => {
          const style = styleOf(i);
          return (
            <div key={i} data-style={style} aria-hidden="true" className="mf-beat invisible absolute inset-0 flex items-center justify-center">
              {/* A div, not a p: the global p { text-wrap: pretty } would undo nowrap. */}
              <div className="mf-line display whitespace-nowrap text-center leading-[0.95]">
                {beat.map((w, j) => (
                  <span key={j}>
                    {/* Words wipe through a mask; keywords zoom, so theirs doesn't clip. */}
                    <span className={`inline-block pb-[0.08em] align-bottom ${w.key ? "" : "overflow-hidden"}`}>
                      <span data-key={w.key ? "1" : "0"} className={`mf-in inline-block origin-bottom ${w.key ? "font-semibold" : ""}`}>
                        {style === "chars" && !w.key
                          ? Array.from(w.text, (ch, k) => (
                              <span key={k} className="mf-ch inline-block">
                                {ch}
                              </span>
                            ))
                          : w.text}
                      </span>
                    </span>
                    {j < beat.length - 1 ? " " : ""}
                  </span>
                ))}
              </div>
            </div>
          );
        })}

        {/* Reduced motion and no JS: the plain paragraph. Hidden while the film runs. */}
        <div aria-hidden="true" className="relative mx-auto w-full max-w-[90rem] [.mf-film_&]:hidden">
          <div className="max-w-6xl text-4xl font-medium leading-[1.12] tracking-[-0.02em] md:text-6xl">{plain}</div>
        </div>
      </div>
    </div>
  );
}
