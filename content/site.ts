// Team-wide facts used across the site. Update once per season.

export const site = {
  name: "Western Sunstang",
  fullName: "Western Sunstang Solar Car Project",
  /** Current design season — shown on the About and subsystem pages. */
  season: "2026–27",
  founded: 1991,
  university: "Western University",
  competitions: [
    {
      name: "Formula Sun Grand Prix",
      short: "FSGP",
      blurb: "A multi-day track event where teams race for the most laps on solar power.",
    },
    {
      name: "American Solar Challenge",
      short: "ASC",
      blurb: "A cross-country road rally across the United States, run on sunlight.",
      url: "https://www.americansolarchallenge.org/",
    },
  ],
  links: {
    teamFee: "https://estore.eng.uwo.ca/products/sunstang-team-fee",
    // null hides the link. TODO(operations): add the team LinkedIn page when it exists.
    instagram: "https://www.instagram.com/westernsunstang/" as string | null,
    linkedin: null as string | null,
    sponsorshipEmail: "sunstang@uwo.ca" as string | null,
  },
  /** Big numbers on the landing page. Keep them true. */
  stats: [
    { value: "1991", label: "Founded at Western Engineering" },
    { value: "9", label: "Subteams, one car" },
    { value: "60+", label: "Industry partners in the last three seasons" },
    { value: "2", label: "Competitions: FSGP and ASC" },
  ],
} as const;
