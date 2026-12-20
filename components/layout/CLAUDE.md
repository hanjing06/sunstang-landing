# components/layout/

The site chrome.

- `navbar.tsx` (client):
  - Layout: an espresso bar with the logo mark (`public/brand/sunstang-mark.png`) on the left, centred links and one gold "Partner with us" CTA on the right.
  - Edit the `navLinks` array to add or reorder pages.
  - The active page gets gold text plus a gold underline rule, so the state never relies on colour alone.
  - The mobile menu closes on Escape and on link click.
  - Use the logo image, never a text wordmark.
- `scroll-damper.tsx` (client): speed-based wheel damping. Slow scrolling passes through, and the faster the wheel moves the less of each step reaches the page, so a flick still lands on content. Tune the constants at the top of the file. It leaves touch, keyboard, scrollbar, anchors, zoom, inner scrollers, reduced motion and the intro native.
- `footer.tsx`: lists subsystems automatically and hides social links that are `null` in `content/site.ts`. Not yet redesigned for the brown and yellow palette.
