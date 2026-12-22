import type { CSSProperties } from "react";
import Mustang from "@/components/sunset/mustang";
import { loading } from "@/content/screens";
import "./loading.css";

/** Shown in the window until `loading.photos` has photos: the mustang, cutting between brand colours. */
const PLACEHOLDERS = [
  { tone: "bg-gold text-espresso", far: "text-bark" },
  { tone: "bg-espresso text-gold", far: "text-latte" },
  { tone: "bg-oat text-espresso", far: "text-bark" },
];

function RunningMustang({ tone, far }: (typeof PLACEHOLDERS)[number]) {
  return (
    <span className={`flex h-full w-full items-center justify-center ${tone}`}>
      <svg viewBox="-12 -20 310 224" className="w-[84%]">
        <Mustang farClassName={far} />
      </svg>
    </span>
  );
}

/**
 * The home page's opening, once per visit, and the loading screen for slow connections. The wordmark splits open on a window of
 * photos that cut from one to the next; when the page is ready the window shuts and the wordmark
 * grows as the page appears. Hidden unless `gate.ts` turns it on.
 * It must stay the first element in <body>, so it is painted while the rest is still arriving.
 */
export default function LoadingScreen() {
  if (!loading.enabled) return null;
  const [start, end] = loading.wordmark;
  const { photos } = loading;
  const frames = photos.length || PLACEHOLDERS.length;

  return (
    <div className="loading-screen fixed inset-0 z-[200] items-center justify-center overflow-hidden bg-paper text-espresso">
      <p role="status" className="sr-only">
        {loading.label}
      </p>
      <div aria-hidden="true" className="loading-mark display flex items-center">
        <span>{start}</span>
        <span className="loading-window">
          <span className="loading-view">
            {/* Under the photos, so there is something to see while they download */}
            {photos.length > 0 && <RunningMustang {...PLACEHOLDERS[0]} />}
            {/* All frames stacked in one tall strip that jumps up a frame at a time */}
            <span
              className="loading-strip"
              style={
                {
                  height: `${frames * 100}%`,
                  animationDuration: `${frames * loading.cutEvery}ms`,
                  animationTimingFunction: `steps(${frames})`,
                } as CSSProperties
              }
            >
              {photos.length > 0
                ? photos.map((src) => (
                    // Lazy, so visitors who never see this screen don't download its photos.
                    // Plain <img>: it has to work before any JavaScript.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={src} src={src} alt="" loading="lazy" className="min-h-0 w-full flex-1 object-cover" />
                  ))
                : PLACEHOLDERS.map((p) => (
                    <span key={p.tone} className="min-h-0 w-full flex-1">
                      <RunningMustang {...p} />
                    </span>
                  ))}
            </span>
          </span>
        </span>
        <span>{end}</span>
      </div>
    </div>
  );
}
