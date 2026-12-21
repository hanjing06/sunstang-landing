import gsap from "gsap";

/*
  Photo hand-off between the home subteam ring and a subteam page.

  zoomOut() puts a fixed copy of the photo exactly over the one that was clicked and grows it to fill
  the screen. It lives on <body>, so it survives the client-side route change. On the subteam page,
  land() shrinks that copy into the page's own photo slot and removes it; the real photo is the
  same image, so the swap can't be seen.
*/

const ID = "zoom-handoff";

export function zoomOut(src: string, from: { left: number; top: number; width: number; height: number }) {
  document.getElementById(ID)?.remove();
  const el = document.createElement("div");
  el.id = ID;
  el.setAttribute("aria-hidden", "true");
  Object.assign(el.style, {
    position: "fixed",
    zIndex: "100",
    overflow: "hidden",
    background: "var(--color-ink)",
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    pointerEvents: "none",
  });
  const img = document.createElement("img");
  img.src = src;
  img.alt = "";
  Object.assign(img.style, { width: "100%", height: "100%", objectFit: "cover", display: "block" });
  el.appendChild(img);
  document.body.appendChild(el);

  return new Promise<void>((resolve) => {
    gsap.to(el, {
      left: 0,
      top: 0,
      width: window.innerWidth,
      height: window.innerHeight,
      duration: 0.75,
      ease: "power3.inOut",
      onComplete: resolve,
    });
  });
}

/** Call on the subteam page with its photo slot. No-op when the page wasn't reached from the ring. */
export function land(slot: HTMLElement) {
  const el = document.getElementById(ID);
  if (!el) return;
  // Wait a frame so the new page has laid out (and scrolled to the top).
  requestAnimationFrame(() => {
    const r = slot.getBoundingClientRect();
    gsap
      .timeline({ onComplete: () => el.remove() })
      .to(el, { left: r.left, top: r.top, width: r.width, height: r.height, duration: 0.85, ease: "power3.inOut", delay: 0.1 })
      .to(el, { opacity: 0, duration: 0.2 });
  });
}
