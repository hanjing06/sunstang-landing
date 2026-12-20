import type { Subsystem } from "../types";

// TODO(aero lead): review goals + timeline at the start of each term.
const aerodynamics: Subsystem = {
  slug: "aerodynamics",
  name: "Aerodynamics",
  division: "mechanical",
  tagline: "Shapes and builds the carbon-fibre body that cuts through the air.",
  overview:
    "Aerodynamics designs the car's outer shell and turns it into a lightweight composite part. The subteam runs CFD on body shapes, builds moulds, and lays up carbon fibre and fibreglass by hand and by resin infusion. Every gram and every bit of drag counts when the car runs on sunlight.",
  image: "/subsystems/aerodynamics.webp",
  imageAlt: "Aerodynamics members working on a composite body panel",
  responsibilities: [
    "Aerobody shape design and CFD analysis",
    "Mould making from CNC-machined foam plugs",
    "Composite layup: carbon fibre, fibreglass and foam or honeycomb cores",
    "Canopy, windshield and body mounting to the chassis",
  ],
  goals: [
    { title: "Vacuum-bagged layups", detail: "Move from hand layup to vacuum bagging so every panel cures with less excess resin and a consistent finish." },
    { title: "Sandwich panels", detail: "Bag the foam core in with the fibre (3 plies, core, 3 plies) for a stiffer body at the same weight." },
    { title: "Plan mounting first", detail: "Design flanges and windshield attachment points before the final layup, and test them on scrap parts." },
    { title: "Resin infusion", detail: "Document a repeatable infusion procedure the next team can follow step by step." },
  ],
  timeline: [
    { when: "Sep 2026", title: "Onboarding and composites training", status: "done" },
    { when: "Oct 2026", title: "Body concepts and CFD comparison", status: "done" },
    { when: "Dec 2026", title: "Mounting plan and test coupons", status: "in-progress" },
    { when: "Winter 2027", title: "Plug machining and mould prep", status: "planned" },
    { when: "Spring 2027", title: "Final aerobody layup and trim", status: "planned" },
    { when: "Summer 2027", title: "Fit-up, finish and competition", status: "planned" },
  ],
  designs: [
    {
      title: "Composite aerobody",
      summary: "A layered shell: a fibreglass base, a twill carbon structural layer and a 1K plain-weave carbon finishing layer, with a core where stiffness matters.",
      image: "/subsystems/aerodynamics.webp",
      imageAlt: "Composite aerobody work in progress",
      specs: [
        { label: "Process", value: "Vacuum bag / resin infusion" },
        { label: "Finish ply", value: "1K plain-weave carbon" },
        { label: "Core", value: "Rohacell foam / Nomex honeycomb" },
      ],
    },
    {
      title: "Lessons from the 2020 aerobody",
      summary: "Uneven peel-ply saturation left mixed finishes, the hand layup carried excess resin, and the core was added after cure. The new process fixes all three.",
    },
  ],
  learn: ["SolidWorks", "CFD (Ansys / Altair)", "Mould making", "Vacuum bagging", "Resin infusion", "Composite repair"],
};

export default aerodynamics;
