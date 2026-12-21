# components/layout/

The site chrome.

- `navbar.tsx` (client):
  - Layout: an espresso bar with the logo mark (`public/brand/sunstang-mark.png`) on the left, centred links and one gold "Partner with us" CTA on the right.
  - Edit the `navLinks` array to add or reorder pages.
  - The active page gets gold text plus a gold underline rule, so the state never relies on colour alone.
  - The mobile menu closes on Escape and on link click.
  - It slides up out of view while scrolling down and returns on any scroll up, at the top of the page, or when it takes keyboard focus. It stays while the mobile menu is open. The home subteam ring also hides it while pinned (`html[data-nav=hidden]`).
  - Use the logo image, never a text wordmark.
- `scroll-damper.tsx` (client): speed-based wheel damping. Slow scrolling passes through, and the faster the wheel moves the less of each step reaches the page, so a flick still lands on content. Tune the constants at the top of the file. It leaves touch, keyboard, scrollbar, anchors, zoom, inner scrollers, reduced motion and the intro native.
- `page-transition.tsx` (client, **not mounted right now**: add `<PageTransition />` after `<ScrollDamper />` in `app/layout.tsx` to turn it back on): the "headlight sweep". A link to another page sends a dark panel with a gold leading edge across the screen; the route changes while it covers the page, then it sweeps off. #anchor links are scrolled to while covered (and the sponsor carousel folds for them). Skipped for reduced motion, back/forward, new-tab and modified clicks, other sites, same-page links and the intro. Timings are at the top of the file.
- `footer.tsx`: one row whose columns all end on the same line: subsystems (listed automatically, three across so they end with the three "Get involved" links), "Get involved", then the season, © line and any social links that aren't `null` in `content/site.ts`, aligned right. Below `xl` the © block drops under the links. The giant cut-off SUNSTANG wordmark closes the page. If you add a "Get involved" link or a tenth subsystem, rebalance the rows so the columns still end together.
