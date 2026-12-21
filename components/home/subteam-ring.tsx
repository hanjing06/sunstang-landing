"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Subsystem } from "@/content/types";
import ButtonLink from "@/components/ui/button-link";
import SubsystemRow from "@/components/subsystem/subsystem-row";
import type { RingScene } from "./ring-scene";
import { zoomOut } from "./zoom-handoff";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
  Chapter 2 of the home scroll story: "Nine teams." as a ring you stand inside.

  The subteam photos hang on the inside of a cylinder, drawn in WebGL (ring-scene.ts, Three.js loaded
  on demand) through a focal lens: the front photo bulges toward you and stays sharp, the sides
  curve away and soften. The stage pins and scrolling turns the ring one subteam per snapped step.

  Clicking the front photo (or the name) flattens the lens, then the photo grows to fill the screen
  and lands in the subteam page's own photo slot (zoom-handoff.ts). Clicking a side photo turns to it.

  Without JS or with reduced motion the ring isn't rendered: the plain numbered index shows instead.
  The canvas is decorative; the name link and prev/next buttons carry the interaction.
*/

const pad = (n: number) => String(n).padStart(2, "0");
/** Snap-to-subteam scroll distance, in viewport heights per step. */
const STEP_VH = 0.7;

export default function SubteamRing({ subsystems }: { subsystems: Subsystem[] }) {
  const root = useRef<HTMLElement>(null);
  const router = useRouter();
  const [ring, setRing] = useState(false);
  const [index, setIndex] = useState(0);
  const goTo = useRef<(i: number) => void>(() => {});
  const open = useRef<(i: number) => void>(() => {});
  const n = subsystems.length;
  const current = subsystems[index];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        setRing(true);
        return () => setRing(false);
      });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!ring) return;
      const el = root.current!;
      const stage = el.querySelector<HTMLElement>(".rg-stage")!;
      const view = el.querySelector<HTMLElement>(".rg-view")!;
      const canvas = el.querySelector<HTMLCanvasElement>(".rg-canvas")!;
      const step = (Math.PI * 2) / n;

      let scene: RingScene | null = null;
      let dirty = true;
      let busy = false;
      const panel = { W: 0, H: 0, R: 0 };
      const state = { rot: 0, lens: 1 };
      // Entrance: the ring swings in from behind and the lens comes up (see the intro below).
      const entry = { spin: -1.6 * step, lens: 0 };
      let active = 0;

      // Front photo W × H at true size; radius from the gap between neighbours.
      const layout = () => {
        const cw = view.clientWidth;
        const ch = view.clientHeight;
        panel.W = Math.min(cw * (cw < 768 ? 0.54 : 0.56), ch * 1.3);
        // Landscape on wide screens; portrait on phones, where there is height to spare.
        panel.H = cw < 768 ? Math.min(ch * 0.78, panel.W * 1.35) : panel.W / 1.5;
        panel.R = panel.W / 0.62;
        scene?.resize({ width: cw, height: ch }, panel);
        dirty = true;
      };

      import("./ring-scene").then(({ createRingScene }) => {
        if (!root.current) return;
        scene = createRingScene(canvas, subsystems.map((s) => s.image), () => (dirty = true));
        layout();
      });

      const update = () => {
        dirty = true;
        const i = Math.max(0, Math.min(n - 1, Math.round(state.rot / step)));
        if (i !== active) {
          active = i;
          setIndex(i);
        }
      };

      const turn = gsap.to(state, {
        rot: (n - 1) * step,
        ease: "none",
        onUpdate: update,
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${(n - 1) * STEP_VH * window.innerHeight}`,
          pin: true,
          scrub: 0.8,
          refreshPriority: 1, // after the team photo's pin above (see team-story.tsx)
          snap: { snapTo: 1 / (n - 1), inertia: false, duration: { min: 0.25, max: 0.7 }, delay: 0.08, ease: "power2.inOut" },
          invalidateOnRefresh: true,
          onRefresh: layout,
          // The navbar slides away while the ring holds the screen (it comes back on focus).
          onToggle: (self) => {
            if (self.isActive) document.documentElement.dataset.nav = "hidden";
            else delete document.documentElement.dataset.nav;
          },
        },
      });

      const tick = () => {
        if (!scene || !dirty) return;
        dirty = false;
        scene.setRotation(state.rot + entry.spin);
        scene.setLens(state.lens * entry.lens);
        scene.render();
      };
      gsap.ticker.add(tick);

      // Entrance, played as the stage rises in after the manifesto clears the screen: the heading's
      // letters rise in, the ring swings round into place under the lens, the caption follows.
      // Reverses when scrolled back above, so it plays again on the way down.
      const intro = gsap
        .timeline({ paused: true, onUpdate: () => void (dirty = true) })
        .fromTo(el.querySelectorAll(".rg-ch"), { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: "expo.out", stagger: 0.035 }, 0)
        .fromTo(entry, { spin: -1.6 * step, lens: 0 }, { spin: 0, lens: 1, duration: 1.6, ease: "expo.out" }, 0.1)
        .fromTo(el.querySelectorAll(".rg-rise"), { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out", stagger: 0.08 }, 0.5);
      ScrollTrigger.create({
        trigger: stage,
        start: "top 70%",
        refreshPriority: 1,
        onEnter: () => void intro.play(),
        onLeaveBack: () => void intro.reverse(),
      });

      goTo.current = (i: number) => {
        const st = turn.scrollTrigger!;
        const to = st.start + (Math.max(0, Math.min(n - 1, i)) / (n - 1)) * (st.end - st.start);
        window.scrollTo({ top: to, behavior: "smooth" });
      };

      // Flatten the lens so the photo sits at its true rect, then hand it to the overlay. Deliberately
      // outside the GSAP context: unmounting this page must not revert the overlay mid-hand-off.
      open.current = (i: number) => {
        if (busy) return;
        busy = true;
        const s = subsystems[i];
        const r = view.getBoundingClientRect();
        const from = { left: r.left + (r.width - panel.W) / 2, top: r.top + (r.height - panel.H) / 2, width: panel.W, height: panel.H };
        gsap.to(state, {
          lens: 0,
          duration: 0.3,
          ease: "power2.out",
          onUpdate: () => void (dirty = true),
          onComplete: () => {
            zoomOut(s.image, from).then(() => router.push(`/subsystems/${s.slug}`));
          },
        });
      };

      const onClick = (e: globalThis.MouseEvent) => {
        if (!scene) return;
        const r = canvas.getBoundingClientRect();
        const i = scene.pick(e.clientX - r.left, e.clientY - r.top);
        if (i < 0) return;
        if (i === active) open.current(i);
        else goTo.current(i);
      };
      const onMove = (e: globalThis.MouseEvent) => {
        if (!scene) return;
        const r = canvas.getBoundingClientRect();
        canvas.style.cursor = scene.pick(e.clientX - r.left, e.clientY - r.top) >= 0 ? "pointer" : "";
      };
      canvas.addEventListener("click", onClick);
      canvas.addEventListener("mousemove", onMove);

      subsystems.forEach((s) => router.prefetch(`/subsystems/${s.slug}`));

      return () => {
        gsap.ticker.remove(tick);
        delete document.documentElement.dataset.nav;
        canvas.removeEventListener("click", onClick);
        canvas.removeEventListener("mousemove", onMove);
        scene?.dispose();
        scene = null;
        goTo.current = () => {};
        open.current = () => {};
      };
    },
    { scope: root, dependencies: [ring] },
  );

  // The name rises in, like the site's scroll reveals.
  useEffect(() => {
    if (!ring || !root.current) return;
    gsap.fromTo(root.current.querySelector(".rg-name"), { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power2.out", overwrite: true });
  }, [index, ring]);

  const onNameClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    open.current(index);
  };

  return (
    <section ref={root} id="subsystems" aria-labelledby="subsystems-title" className="bg-paper text-ink">
      {/* Reduced motion and no JS get the plain numbered index. Both versions are in the server HTML
          and CSS picks one, so nothing swaps (and nothing below moves) after the page loads. */}
      <div className="rg-list hidden px-4 py-20 sm:px-6 md:py-32 motion-reduce:block">
        <div className="mx-auto max-w-[90rem]">
          <p aria-hidden="true" className="display mb-14 text-[10vw] md:mb-20 lg:text-8xl 2xl:text-9xl">
            Nine teams.{" "}
            <br />
            One car.
          </p>
          <ol>
            {subsystems.map((s, i) => (
              <SubsystemRow key={s.slug} subsystem={s} index={i} />
            ))}
          </ol>
        </div>
      </div>
      <noscript>
        <style>{".rg-stage{display:none!important}.rg-list{display:block!important}"}</style>
      </noscript>
        <div className="rg-stage relative flex h-svh bg-paper motion-reduce:hidden min-h-[600px] flex-col overflow-hidden pt-[3svh]">
          <div className="mx-auto flex w-full max-w-[90rem] items-end justify-between gap-6 px-4 sm:px-6">
            <h2 id="subsystems-title" className="display text-[10vw] leading-[0.85] lg:text-8xl 2xl:text-9xl">
              <span className="sr-only">Nine teams.</span>
              <span aria-hidden="true" className="inline-block overflow-hidden pb-[0.06em] align-bottom">
                {Array.from("Nine teams.", (ch, i) => (
                  <span key={i} className="rg-ch inline-block whitespace-pre">
                    {ch}
                  </span>
                ))}
              </span>
            </h2>
            <p aria-hidden="true" className="rg-rise display shrink-0 pb-1 text-2xl tabular-nums md:text-4xl">
              {pad(index + 1)}
              <span className="text-muted"> / {pad(n)}</span>
            </p>
          </div>

          <div className="rg-view relative mt-[1svh] min-h-0 flex-1" aria-hidden="true">
            <canvas className="rg-canvas absolute inset-0 size-full" />
          </div>

          <div className="rg-rise mx-auto w-full max-w-[90rem] px-4 pb-[4svh] pt-[2svh] sm:px-6">
            {/* Tick ruler: one tick per subteam, the current one tall. */}
            <div aria-hidden="true" className="flex items-end justify-center gap-1.5">
              {subsystems.map((s, i) => (
                <span key={s.slug} className={`w-px bg-ink transition-[height,opacity] duration-300 ${i === index ? "h-4" : "h-2 opacity-30"}`} />
              ))}
            </div>
            <div className="mt-3 flex flex-col items-center text-center">
              {/* Fixed heights (two lines for the name on phones, two for the tagline) so the caption and
                  buttons never move as subteams change. */}
              <h3 className="display flex h-[1.8em] items-end justify-center text-[9vw] leading-[0.9] md:h-[0.9em] md:text-[5vw] 2xl:text-[5rem]">
                <Link
                  href={`/subsystems/${current.slug}`}
                  onClick={onNameClick}
                  className="rg-name inline-block transition-colors duration-150 hover:text-purple"
                >
                  {current.name}
                </Link>
              </h3>
              <p className="mt-3 hidden h-[3.25em] max-w-md leading-relaxed text-ink/80 md:block">{current.tagline}</p>
            </div>
            <div className="mt-2 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => goTo.current(index - 1)}
                disabled={index === 0}
                className="min-h-11 text-xs font-bold uppercase tracking-[0.08em] transition-[opacity,color] duration-150 hover:text-purple disabled:opacity-30"
              >
                ← Prev<span className="sr-only">ious subteam</span>
              </button>
              <ButtonLink href="/subsystems" variant="outline">All subteams</ButtonLink>
              <button
                type="button"
                onClick={() => goTo.current(index + 1)}
                disabled={index === n - 1}
                className="min-h-11 text-xs font-bold uppercase tracking-[0.08em] transition-[opacity,color] duration-150 hover:text-purple disabled:opacity-30"
              >
                Next<span className="sr-only"> subteam</span> →
              </button>
            </div>
          </div>
        </div>
    </section>
  );
}
