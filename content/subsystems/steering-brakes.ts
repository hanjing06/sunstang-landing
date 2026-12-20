import type { Subsystem } from "../types";

// TODO(steering & brakes lead): review goals + timeline at the start of each term.
const steeringBrakes: Subsystem = {
  slug: "steering-brakes",
  name: "Steering & Brakes",
  division: "mechanical",
  tagline: "Points the car where it needs to go — and stops it every time.",
  overview:
    "Steering & Brakes designs the steering linkage and the hydraulic braking system. The subteam balances low weight and low friction against the safety margins competition scrutineers test hardest.",
  image: "/subsystems/steering-brakes.webp",
  imageAlt: "Steering and brakes members working on a brake assembly",
  responsibilities: [
    "Steering geometry and linkage",
    "Hydraulic brakes: pedals, master cylinders, lines and calipers",
    "Parking brake",
    "Brake and turning tests for scrutineering",
  ],
  goals: [
    { title: "Pass dynamic tests first try", detail: "Meet competition braking and turning-radius requirements with margin." },
    { title: "Lighter, low-drag brakes", detail: "Cut caliper drag and unsprung mass without giving up stopping power." },
    { title: "Serviceable layout", detail: "Make brake bleeding and pad changes quick at the track." },
  ],
  timeline: [
    { when: "Sep 2026", title: "Onboarding and rules review", status: "done" },
    { when: "Nov 2026", title: "Geometry study and component selection", status: "done" },
    { when: "Dec 2026", title: "Caliper mount and pedal box design", status: "in-progress" },
    { when: "Winter 2027", title: "Machining and assembly", status: "planned" },
    { when: "Spring 2027", title: "Brake and turning tests", status: "planned" },
    { when: "Summer 2027", title: "Competition", status: "planned" },
  ],
  designs: [
    {
      title: "Hydraulic brake system",
      summary: "Dual master cylinders on a custom pedal box, braided lines and disc brakes at the wheels, plus a separate parking brake.",
      image: "/subsystems/steering-brakes.webp",
      imageAlt: "Brake assembly",
      specs: [
        { label: "Pedals", value: "Tilton" },
        { label: "Rotors / hubs", value: "Nomura" },
        { label: "Lines", value: "BMRS" },
      ],
    },
  ],
  learn: ["SolidWorks", "Vehicle dynamics", "Hydraulics", "Machining", "Testing and data"],
};

export default steeringBrakes;
