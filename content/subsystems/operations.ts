import type { Subsystem } from "../types";

// TODO(VP operations): review goals + timeline at the start of each term.
const operations: Subsystem = {
  slug: "operations",
  name: "Operations",
  division: "operations",
  tagline: "Funds, tells the story of, and runs the team behind the car.",
  overview:
    "Operations keeps Sunstang running: fundraising and sponsor relations, marketing and media, purchasing, internal affairs and events. No car gets built — or raced — without it, and it's a great fit for students from any faculty.",
  image: "/home/gallery-2.webp",
  imageAlt: "Sunstang team members at an event",
  responsibilities: [
    "Sponsorship outreach and partner relations",
    "Marketing, social media, photo and video",
    "Purchasing and budget tracking",
    "Recruitment, team events and merch",
  ],
  goals: [
    { title: "Grow partnerships", detail: "Renew past sponsors and bring in new partners for the next build cycle." },
    { title: "Tell the story", detail: "Post build progress every week so the community can follow the car to competition." },
    { title: "One source of truth", detail: "Keep the sponsor tracker, budget and calendar current and shared." },
  ],
  timeline: [
    { when: "Sep 2026", title: "Club fairs and recruitment", status: "done" },
    { when: "Oct 2026", title: "Team merch and team fee", status: "done" },
    { when: "Dec 2026", title: "Sponsorship package and renewals", status: "in-progress" },
    { when: "Winter 2027", title: "New partner outreach", status: "planned" },
    { when: "Spring 2027", title: "Unveiling event", status: "planned" },
    { when: "Summer 2027", title: "Competition logistics and coverage", status: "planned" },
  ],
  designs: [
    {
      title: "Sponsorship package",
      summary: "Tiered partnership packages that put partner brands on the car, the team and this site.",
    },
  ],
  learn: ["Sponsorship outreach", "Budgeting", "Social media", "Photography and video", "Event planning"],
};

export default operations;
