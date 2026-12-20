# components/layout/

The site chrome.

- `navbar.tsx` (client):
  - Layout: an espresso bar with the logo mark (`public/brand/sunstang-mark.png`) on the left, centred links and one gold "Partner with us" CTA on the right.
  - Edit the `navLinks` array to add or reorder pages.
  - The active page gets gold text plus a gold underline rule, so the state never relies on colour alone.
  - The mobile menu closes on Escape and on link click.
  - Use the logo image, never a text wordmark.
- `scroll-damper.tsx` (client): speed-based wheel damping. Slow scrolling passes through, and the faster the wheel moves the less of each step reaches the page, so a flick still lands on content. Tune the constants at the top of the file. It leaves touch, keyboard, scrollbar, anchors, zoom, inner scrollers, reduced motion and the intro native.
- `page-transition.tsx` (client, **not mounted right now**: add `<PageTransition />` after `<ScrollDamper />` in `app/layout.tsx` to turn it back on): the "headlight sweep". A link to another page sends a dark panel with a gold leading edge across the screen; the route changes while it covers the page, then it sweeps off. #anchor links are scrolled to while covered (and the sponsor carousel folds for them). Skipped for reduced motion, back/forward, new-tab and modified clicks, other sites, same-page links and the intro. Timings are at the top of the file.
- `footer.tsx`: lists subsystems automatically and hides social links that are `null` in `content/site.ts`. Not yet redesigned for the brown and yellow palette.
