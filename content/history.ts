import type { HistoryCar, HistoryStop } from "./types";
import { site } from "./site";

/*
  The history of Sunstang, told on the home page as a road trip: one road sign per stop, oldest
  first, with the car of that year driving the course below. Add, remove or reorder stops freely; the page adapts.

  TODO(operations): everything marked "placeholder" below is a stand-in. Replace each with the real
  year, event, place, dates, result and story, and give each stop the car raced
  that year: its name and a side-view icon (SVG facing right, in /public/history/cars/). Until an
  icon is set the course shows a placeholder silhouette with the year on it.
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
    car: { name: "Car name placeholder", icon: null },
  },
  {
    year: "YYYY",
    event: "Placeholder event",
    city: "City",
    country: "Region, Country",
    dates: "Month DD–DD",
    result: "Result placeholder",
    story: "Placeholder: how the race went. The car, the conditions, what broke and what held, and where the team finished.",
    car: { name: "Car name placeholder", icon: null },
  },
  {
    year: "YYYY",
    event: "Placeholder event",
    city: "City",
    country: "Region, Country",
    dates: "Month DD–DD",
    result: "Result placeholder",
    story: "Placeholder: how the race went. The car, the conditions, what broke and what held, and where the team finished.",
    car: { name: "Car name placeholder", icon: null },
  },
  {
    year: "YYYY",
    event: "Placeholder event",
    city: "City",
    country: "Region, Country",
    dates: "Month DD–DD",
    result: "Result placeholder",
    story: "Placeholder: how the race went. The car, the conditions, what broke and what held, and where the team finished.",
    car: { name: "Car name placeholder", icon: null },
  },
  {
    year: "YYYY",
    event: "Placeholder event",
    city: "City",
    country: "Region, Country",
    dates: "Month DD–DD",
    result: "Result placeholder",
    story: "Placeholder: how the race went. The car, the conditions, what broke and what held, and where the team finished.",
    car: { name: "Car name placeholder", icon: null },
  },
];

/** The last sign: where the road goes next, with the car being built now. */
export const nextStop: { label: string; season: string; car: HistoryCar } = {
  label: "Next stop",
  season: site.season,
  car: { name: "Car name placeholder", icon: null },
};
