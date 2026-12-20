import type { Subsystem } from "../types";

// TODO(solar lead): review goals + timeline at the start of each term.
const solarArray: Subsystem = {
  slug: "solar-array",
  name: "Solar Array & MPPT",
  division: "electrical",
  tagline: "Catches the sunlight that powers everything else.",
  overview:
    "Solar Array & MPPT designs, encapsulates and wires the solar cells on the car's top surface, and owns the maximum power point trackers (MPPTs) that squeeze the most power out of the array in every light condition.",
  image: "/subsystems/solar-array.webp",
  imageAlt: "Solar array members laying out solar cells",
  responsibilities: [
    "Array layout, string design and bypass diodes",
    "Cell encapsulation and bonding to the aerobody",
    "MPPT selection, configuration and testing",
    "IV-curve characterisation of the array",
  ],
  goals: [
    { title: "Characterise the array", detail: "Measure IV curves for every string so we know exactly what the array delivers." },
    { title: "Durable encapsulation", detail: "Fix past delamination problems with a tested encapsulation and adhesion procedure." },
    { title: "MPPT path forward", detail: "Compare buying high-efficiency (~98%) MPPTs against building a boost converter in-house." },
  ],
  timeline: [
    { when: "Sep 2026", title: "Onboarding and solar car primer", status: "done" },
    { when: "Nov 2026", title: "Array audit and remaining-cell inventory", status: "done" },
    { when: "Dec 2026", title: "IV characterisation and MPPT review", status: "in-progress" },
    { when: "Winter 2027", title: "Encapsulation trials and layout", status: "planned" },
    { when: "Spring 2027", title: "Array build and mounting", status: "planned" },
    { when: "Summer 2027", title: "Competition", status: "planned" },
  ],
  designs: [
    {
      title: "Monocrystalline array",
      summary: "High-efficiency back-contact silicon cells laid out in strings across the top of the aerobody, each feeding its own MPPT.",
      image: "/subsystems/solar-array.webp",
      imageAlt: "Solar cells on the array",
      specs: [
        { label: "Cells", value: "SunPower Maxeon Gen 2" },
        { label: "MPPT target", value: "≥ 95% efficiency" },
        { label: "Topology", value: "Boost converter" },
      ],
    },
    {
      title: "In-house MPPT study",
      summary: "A boost-converter design for up to 150 V and 7 A+, with isolated sensing, pre-charge and over-voltage protection.",
    },
  ],
  learn: ["Photovoltaics", "Power electronics", "Altium", "IV testing", "Encapsulation", "Excel modelling"],
};

export default solarArray;
