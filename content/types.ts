// Shared shapes for everything in /content.
// Pages only read these types — edit the data files, not the pages.

export type Division = "mechanical" | "electrical" | "operations";

export type MilestoneStatus = "done" | "in-progress" | "planned";

export type Milestone = {
  /** Short time label, e.g. "Sep 2026" or "Winter 2027". */
  when: string;
  title: string;
  detail?: string;
  status: MilestoneStatus;
};

export type Goal = {
  title: string;
  detail: string;
};

export type Spec = {
  label: string;
  value: string;
};

export type Design = {
  title: string;
  summary: string;
  /** Optional photo or render in /public/subsystems. */
  image?: string;
  imageAlt?: string;
  specs?: Spec[];
};

export type Subsystem = {
  /** URL segment: /subsystems/<slug>. Never change once published. */
  slug: string;
  name: string;
  division: Division;
  /** One sentence shown on cards. */
  tagline: string;
  /** 2–4 sentences for the top of the subsystem page. */
  overview: string;
  image: string;
  imageAlt: string;
  /** What the subteam owns on the car. */
  responsibilities: string[];
  goals: Goal[];
  timeline: Milestone[];
  designs: Design[];
  /** Software, tools and skills a new member will pick up. */
  learn: string[];
};

export type Lead = {
  name: string;
  role: string;
  /** Subsystem slug, or a group key for non-subsystem roles. */
  group: "executive" | Division;
  /** Subsystem slugs this person leads (links their card to those pages). */
  subsystems?: string[];
  /** Path in /public/team, or null to show initials. */
  image: string | null;
  linkedin?: string;
  email?: string;
};

export type SponsorTier = "platinum" | "gold" | "silver" | "bronze" | "supporter";

export type Sponsor = {
  name: string;
  tier: SponsorTier;
  /** What they provide, in plain words. */
  support: string;
  /** Path in /public/sponsors (optional). */
  logo?: string;
  url?: string;
};
