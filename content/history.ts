import type { HistoryCar, HistoryStop } from "./types";
import { site } from "./site";

/*
  The history of Sunstang, told on the home page as a road trip, oldest first. Add, remove or
  reorder stops freely; the page adapts.

  Each stop's location marker is its license plates from the workshop wall (SVGs in
  /public/history/plates/). A stop with no plates shows a yellow road sign instead.

  TODO(operations): the events, routes and plate assignments below were read off the plates and
  framed photos on the workshop wall. Confirm each one, then replace every "placeholder" (dates,
  results, stories, car names) with the real thing. Give each stop the car raced that year: its
  name and a side-view icon (SVG facing right, in /public/history/cars/). Until an icon is set the
  timeline shows a placeholder silhouette with the year on it.

  Unused plate on the wall: /history/plates/nt-outback-97-663.svg (T 97·663, NT Outback). Add it
  to the stop it belongs to.
*/

const placeholder = {
  dates: "Dates TBC",
  result: "Result placeholder",
  story: "Placeholder: how the race went. The car, the conditions, what broke and what held, and where the team finished.",
  car: { name: "Car name placeholder", icon: null },
};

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
    plates: [],
  },
  {
    ...placeholder,
    year: "1993",
    event: "World Solar Challenge",
    city: "Darwin → Adelaide",
    country: "Northern Territory, Australia",
    plates: [
      { src: "/history/plates/sun-93.svg", alt: "SUN·93 World Solar Challenge plate" },
      { src: "/history/plates/sun-93-territory.svg", alt: "SUN·93 Northern Territory plate" },
    ],
  },
  {
    ...placeholder,
    year: "1995",
    event: "Sunrayce 95",
    city: "Indianapolis → Denver",
    country: "Indiana to Colorado, USA",
    plates: [{ src: "/history/plates/colorado-sunrayce-19.svg", alt: "Colorado Sunrayce plate, number 19" }],
  },
  {
    ...placeholder,
    year: "1996",
    event: "World Solar Challenge",
    city: "Darwin → Adelaide",
    country: "Northern Territory, Australia",
    plates: [
      { src: "/history/plates/sun-96.svg", alt: "SUN 96 plate" },
      { src: "/history/plates/nt-outback-78-496.svg", alt: "Northern Territory plate T 78·496" },
    ],
  },
  {
    ...placeholder,
    year: "1997",
    event: "Sunrayce 97",
    city: "Indianapolis → Colorado Springs",
    country: "Indiana to Colorado, USA",
    plates: [
      { src: "/history/plates/indiana-sunrayce-5.svg", alt: "Indiana Sunrayce 97 plate, number 5" },
      { src: "/history/plates/colorado-sunrayce-13.svg", alt: "Colorado Sunrayce 1997 plate, number 13" },
    ],
  },
];

/** The last sign: where the road goes next, with the car being built now. */
export const nextStop: { label: string; season: string; car: HistoryCar } = {
  label: "Next stop",
  season: site.season,
  car: { name: "Car name placeholder", icon: null },
};
