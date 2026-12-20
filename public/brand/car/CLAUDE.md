# public/brand/car/

Text-free line art cut from the team's CAD drawing sheet: `side.webp` (side elevation), `plan.webp` (top-down chassis) and `array.webp` (solar array, not used yet). White ink with the line in the alpha channel, so `components/ui/CarSketch` can colour them with a CSS mask.

To update for a new car: export the drawing sheet as a PNG with a transparent background, crop each view without any lettering, and save it as white RGB plus the original alpha (lossless WebP). Keep the file names, or update the ratios in `car-sketch.tsx`.
