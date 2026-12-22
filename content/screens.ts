// ─────────────────────────────────────────────────────────────
// LOADING SCREEN AND 404 PAGE
//
// The loading screen is the wordmark splitting open on a window of photos (components/loading/);
// the 404 page is a mustang running past the setting sun (components/sunset/).
// Edit the words and timings here; tune the gallop in components/sunset/sunset.css.
// ─────────────────────────────────────────────────────────────

export const loading = {
  /** false switches the loading screen off everywhere. */
  enabled: true,
  /** Read out by screen readers. */
  label: "Loading the page.",
  /** The two halves of the wordmark. The photo window opens between them. */
  wordmark: ["Sun", "stang"],
  /**
   * Photos for the window, in order, e.g. "/loading/shell.webp". Put them in public/loading/
   * (sizes are in the CLAUDE.md there). While this is empty, the mustang runs in the window.
   */
  photos: [] as string[],
  /** How long each photo stays up (ms). */
  cutEvery: 400,

  /**
   * true also plays it for everyone as the home page's opening, once per visit (browser tab).
   * It is skipped for visitors who prefer reduced motion and for links to a spot on the page.
   */
  openingOnHome: true,
  /**
   * On any page, visitors on a slow connection see it while they wait: those whose page took longer than this
   * many ms to start arriving, or whose browser reports a 2G/3G-speed connection.
   */
  slowAfter: 1200,
  /** Once shown, stay at least this long (ms), so the window has time to open. */
  minShow: 1600,
  /** Show the page after this long (ms) even if photos are still loading. */
  giveUpAfter: 10000,
};

export const notFound = {
  metaTitle: "Page not found",
  title: "Off course.",
  body: "This page may have moved, or the address is wrong. Pick up the route from here.",
  /** The first one is the main (gold) button. */
  actions: [
    { label: "Back home", href: "/" },
    { label: "Meet the subteams", href: "/subsystems" },
    { label: "Join the team", href: "/join" },
  ],
};
