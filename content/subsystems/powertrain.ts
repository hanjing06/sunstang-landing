import type { Subsystem } from "../types";

// TODO(powertrain lead): review goals + timeline at the start of each term.
const powertrain: Subsystem = {
  slug: "powertrain",
  name: "Powertrain",
  division: "electrical",
  tagline: "Turns stored energy into motion — safely.",
  overview:
    "Powertrain owns the path from battery to wheel: the in-hub motor, its motor controller, and the high-power box that switches, protects and pre-charges the high-voltage system. The subteam also designs the safety and DC-DC boards that keep low- and high-voltage systems apart.",
  image: "/subsystems/powertrain.webp",
  imageAlt: "Powertrain members wiring the high-power box",
  responsibilities: [
    "Hub motor and motor controller integration",
    "High-power box: contactors, pre-charge and protection",
    "Safety board and high-voltage interlock (HVIL)",
    "DC-DC conversion from the pack to the 12 V system",
  ],
  goals: [
    { title: "New high-power box", detail: "Replace the fuse-based system with Gigavac GX14 contactors for safer, cleaner switching." },
    { title: "Simpler pre-charge", detail: "Redesign the pre-charge board so a single, clear sequence brings the HV system up." },
    { title: "HVIL and DC-DC", detail: "Add a high-voltage interlock loop and a second, pre-charged DC-DC box." },
  ],
  timeline: [
    { when: "Sep 2026", title: "Build night: box cut-outs and phase cables", status: "done" },
    { when: "Oct 2026", title: "Motor controller bench test over CAN", status: "done" },
    { when: "Dec 2026", title: "Safety board and pre-charge redesign", status: "in-progress" },
    { when: "Winter 2027", title: "Contactor upgrade and HVIL", status: "planned" },
    { when: "Spring 2027", title: "DC-DC box and full-system test", status: "planned" },
    { when: "Summer 2027", title: "Competition", status: "planned" },
  ],
  designs: [
    {
      title: "High-power box",
      summary: "The enclosure where the pack meets the motor controller: contactors, pre-charge, fusing and cooling in one serviceable box.",
      image: "/subsystems/powertrain.webp",
      imageAlt: "High-power box wiring",
      specs: [
        { label: "Motor", value: "Mitsuba M2096 hub motor" },
        { label: "Controller", value: "Prohelion WaveSculptor 22" },
        { label: "Contactors", value: "Gigavac GX14" },
        { label: "PCB tool", value: "Altium" },
      ],
    },
  ],
  learn: ["High-voltage safety", "Altium", "Power electronics", "CAN bus", "Wiring and crimping", "draw.io system diagrams"],
};

export default powertrain;
