import type { Subsystem } from "../types";

// TODO(chassis lead): review goals + timeline at the start of each term.
const chassisFabrication: Subsystem = {
  slug: "chassis-fabrication",
  name: "Chassis & Fabrication",
  division: "mechanical",
  tagline: "Builds the frame that holds the car — and the driver — together.",
  overview:
    "Chassis & Fabrication designs the car's frame and roll cage, then cuts, welds and machines it. The subteam also makes enclosures and brackets for other subteams, so it sits at the centre of how every system mounts to the car.",
  image: "/subsystems/chassis-fabrication.webp",
  imageAlt: "Chassis members fabricating the steel frame",
  responsibilities: [
    "Frame and roll cage design to competition safety rules",
    "FEA on load cases: impact, rollover and suspension loads",
    "Welding, machining and fixturing",
    "Mounts and enclosures for every other subsystem",
  ],
  goals: [
    { title: "Rules-first design", detail: "Check every tube and joint against current ASC/FSGP regulations before cutting metal." },
    { title: "Shared mounting plan", detail: "One CAD master that shows where the aerobody, battery box and high-power box attach." },
    { title: "Shop skills", detail: "Every new member leaves the year able to safely cut, drill and machine a basic part." },
  ],
  timeline: [
    { when: "Sep 2026", title: "SolidWorks setup and shop safety", status: "done" },
    { when: "Sep 2026", title: "High-power box cut-outs with Powertrain", status: "done" },
    { when: "Dec 2026", title: "Frame revisions and FEA", status: "in-progress" },
    { when: "Winter 2027", title: "Tube cutting, jigging and welding", status: "planned" },
    { when: "Spring 2027", title: "Integration with suspension and body", status: "planned" },
    { when: "Summer 2027", title: "Scrutineering and competition", status: "planned" },
  ],
  designs: [
    {
      title: "Steel tube frame",
      summary: "A welded steel tube space frame with an integrated roll cage that protects the driver and carries suspension loads.",
      image: "/subsystems/chassis-fabrication.webp",
      imageAlt: "Steel tube chassis frame",
      specs: [
        { label: "Material", value: "Steel tubing" },
        { label: "Analysis", value: "FEA" },
        { label: "Joining", value: "TIG / MIG welding" },
      ],
    },
  ],
  learn: ["SolidWorks", "FEA", "Welding", "Machining", "GD&T", "Fixture design"],
};

export default chassisFabrication;
