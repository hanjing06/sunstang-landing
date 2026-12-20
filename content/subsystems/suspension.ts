import type { Subsystem } from "../types";

// TODO(suspension lead): review goals + timeline at the start of each term.
const suspension: Subsystem = {
  slug: "suspension",
  name: "Suspension",
  division: "mechanical",
  tagline: "Keeps the tires planted and the ride efficient.",
  overview:
    "Suspension designs the links, uprights and shocks that connect the wheels to the chassis. A solar car needs low rolling resistance and low weight, so the subteam tunes geometry, tires and alignment for efficiency as much as handling.",
  image: "/subsystems/suspension.webp",
  imageAlt: "Suspension members fitting a shock and control arm",
  responsibilities: [
    "Front and rear suspension geometry",
    "Control arms, uprights, bearings and rod ends",
    "Shock selection and tuning",
    "Tires, wheels and alignment",
  ],
  goals: [
    { title: "Lower rolling resistance", detail: "Pair low-resistance tires with careful alignment to waste less energy per kilometre." },
    { title: "Lighter uprights", detail: "Use FEA to remove mass from uprights and arms while keeping safety factors." },
    { title: "Repeatable setup", detail: "A documented alignment procedure anyone on the team can run." },
  ],
  timeline: [
    { when: "Sep 2026", title: "Onboarding and geometry basics", status: "done" },
    { when: "Nov 2026", title: "Kinematics study", status: "done" },
    { when: "Dec 2026", title: "Upright and arm FEA", status: "in-progress" },
    { when: "Winter 2027", title: "Machining and assembly", status: "planned" },
    { when: "Spring 2027", title: "Alignment and ride testing", status: "planned" },
    { when: "Summer 2027", title: "Competition", status: "planned" },
  ],
  designs: [
    {
      title: "Double-wishbone front, trailing-arm rear",
      summary: "Independent front suspension for steering and grip, with a single trailing arm carrying the rear hub motor.",
      image: "/subsystems/suspension.webp",
      imageAlt: "Suspension assembly",
      specs: [
        { label: "Shocks", value: "Öhlins" },
        { label: "Tires", value: "Bridgestone Ecopia" },
        { label: "Bearings", value: "SKF / NTN" },
      ],
    },
  ],
  learn: ["SolidWorks", "FEA", "Vehicle kinematics", "Machining", "Alignment"],
};

export default suspension;
