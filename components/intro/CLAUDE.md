# components/intro/

The home page "Loading Icarus" intro. Configure it in `content/intro.ts`. It stays off while `model` is null.

## Sequence

1. **Load:** shows LOADING ICARUS with real download progress.
2. **Build:** the CAD parts appear bottom-up. Each is traced in gold edges, then fills in clay.
3. **Drive:** the car turns, accelerates toward the camera, and its headlights swell into a flood of light.
4. **Reveal:** a short hold, then a 500ms fade to the hero.

The whole intro runs about 8 seconds.

## Files

- `intro.tsx` (client) is the overlay. It holds the DOM layer (type, progress bar, headlight discs and flood), the Skip button and Escape handling. While the intro runs it makes the page underneath `inert`. It sets the sessionStorage flag when the intro ends.
- `icarus-scene.ts` is an imperative Three.js timeline with no React. It loads the GLB, normalises its orientation and scale, and schedules the parts. It projects headlight anchors to screen space every frame. It is dynamically imported, so Three.js only loads when the intro plays.

## How playback is decided

An inline script in `app/layout.tsx` sets `<html data-intro="play">` before first paint. It only does so on `/`, on the first visit of the session, when the user allows motion, and when a model is configured. CSS in `globals.css` hides the overlay otherwise, so there is no flash.

If WebGL is missing or the model fails to load, the intro ends at once and the page shows normally.

## Notes

- The headlight discs use a blur, and the flood is a solid paper fill. This is the one deliberate exception to the no-glow rule, because the user asked for headlights brightening into the hero.
- Three.js can't read OKLCH, so `SCENE_COLORS` holds hex equivalents of espresso, oat and gold. Keep them in sync with `docs/palette.md`.
- The CSP allows `blob:` in `connect-src` because GLTFLoader decodes embedded textures through blob URLs.
