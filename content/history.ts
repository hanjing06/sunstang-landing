import type { HistoryStop } from "./types";
import { site } from "./site";

/*
  The history of Sunstang, told on the home page as a road trip: one road sign per stop, oldest
  first, with that place's photo behind it. Add, remove or reorder stops freely; the page adapts.

  TODO(operations): everything marked "placeholder" below is a stand-in. Replace each with the real
  year, event, place, dates, result and story, and swap the photo for one taken at that event
  (landscape .webp, about 1600px wide, in /public/history/).
*/

export const history: HistoryStop[] = [
  {
    year: String(site.founded),
    event: "Where it started",
    city: "London",
    country: "Ontario, Canada",
    dates: "Western Engineering",
    result: "Team founded",
    story: "Placeholder: a few lines on how the team started, who started it and what the first car was.",
    photo: "/home/hero.webp",
    photoAlt: "Placeholder photo: the team at competition",
  },
  {
    year: "YYYY",
    event: "Placeholder event",
    city: "City",
    country: "Region, Country",
    dates: "Month DD–DD",
    result: "Result placeholder",
    story: "Placeholder: how the race went. The car, the conditions, what broke and what held, and where the team finished.",
    photo: "/home/gallery-1.webp",
    photoAlt: "Placeholder photo for this stop",
  },
  {
    year: "YYYY",
    event: "Placeholder event",
    city: "City",
    country: "Region, Country",
    dates: "Month DD–DD",
    result: "Result placeholder",
    story: "Placeholder: how the race went. The car, the conditions, what broke and what held, and where the team finished.",
    photo: "/home/gallery-2.webp",
    photoAlt: "Placeholder photo for this stop",
  },
  {
    year: "YYYY",
    event: "Placeholder event",
    city: "City",
    country: "Region, Country",
    dates: "Month DD–DD",
    result: "Result placeholder",
    story: "Placeholder: how the race went. The car, the conditions, what broke and what held, and where the team finished.",
    photo: "/home/gallery-3.webp",
    photoAlt: "Placeholder photo for this stop",
  },
  {
    year: "YYYY",
    event: "Placeholder event",
    city: "City",
    country: "Region, Country",
    dates: "Month DD–DD",
    result: "Result placeholder",
    story: "Placeholder: how the race went. The car, the conditions, what broke and what held, and where the team finished.",
    photo: "/home/gallery-4.webp",
    photoAlt: "Placeholder photo for this stop",
  },
];

/** The last sign: where the road goes next. Its photo sits behind the final stretch. */
export const nextStop = {
  label: "Next stop",
  season: site.season,
  photo: "/subsystems/solar-array.webp",
  photoAlt: "Placeholder photo: the solar array",
};
