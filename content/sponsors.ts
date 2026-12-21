import type { Sponsor, SponsorTier } from "./types";

// ─────────────────────────────────────────────────────────────
// SPONSORS — partners who supported the team over the last three seasons.
// Source: "SUNSTANG SPONSORSHIPS" tracker (only rows marked Received = Yes).
//
// Tier is by total contributed value (cash + in-kind + discounts):
//   platinum ≥ $10k · gold ≥ $5k · silver ≥ $2k · bronze ≥ $500 · supporter < $500
// Dollar amounts are intentionally NOT published on the site.
// Add a logo by dropping /public/sponsors/<slug>.svg and setting `logo`,
// and set `url` to their official site so the tile links out.
// See public/sponsors/CLAUDE.md.
// ─────────────────────────────────────────────────────────────

export const sponsors: Sponsor[] = [
  // Platinum
  { name: "Mitsuba", tier: "platinum", support: "Hub motors", logo: "/sponsors/mitsuba.png", url: "https://www.mitsuba.co.jp/en/" },
  { name: "Autotube", tier: "platinum", support: "Monetary support", logo: "/sponsors/autotube.svg", url: "https://www.autotube.com/" },
  { name: "Western USC", tier: "platinum", support: "Monetary support", logo: "/sponsors/western-usc.webp", url: "https://westernusc.ca/" },

  // Gold
  { name: "Airtech", tier: "gold", support: "Vacuum bagging and infusion consumables" },
  { name: "Gene Haas Foundation", tier: "gold", support: "Monetary support", logo: "/sponsors/gene-haas-foundation.webp", url: "https://www.ghaasfoundation.org/" },
  { name: "Westlake Epoxy", tier: "gold", support: "Infusion resin", logo: "/sponsors/westlake-epoxy.svg", url: "https://www.westlakeepoxy.com/" },
  { name: "Chery Automobile", tier: "gold", support: "Raw material and wheel machining", url: "https://www.cheryinternational.com/" },
  { name: "Evonik", tier: "gold", support: "Rohacell foam core", logo: "/sponsors/evonik.svg", url: "https://www.evonik.com/" },
  { name: "Busch", tier: "gold", support: "Vacuum pumps", logo: "/sponsors/busch.svg", url: "https://www.buschvacuum.com/" },
  { name: "Spartec Composites", tier: "gold", support: "Carbon fibre and mould making" },

  // Silver
  { name: "3M", tier: "silver", support: "Structural adhesives, tapes, fillers and safety gear", url: "https://www.3m.com/" },
  { name: "Cridel Thermoset Resin", tier: "silver", support: "Resins, primers and gelcoats" },
  { name: "Westool Precision Products", tier: "silver", support: "CNC machining" },
  { name: "Prohelion", tier: "silver", support: "Motor controllers", logo: "/sponsors/prohelion.svg", url: "https://prohelion.com/" },
  { name: "Formtech Plastics", tier: "silver", support: "Polycarbonate and thermoforming" },
  { name: "Bossard", tier: "silver", support: "Fasteners", logo: "/sponsors/bossard.svg", url: "https://www.bossard.com/" },
  { name: "Galaxy", tier: "silver", support: "In-kind support" },
  { name: "Fanshawe College", tier: "silver", support: "Welding and machining", logo: "/sponsors/fanshawe-college.png", url: "https://www.fanshawec.ca/" },
  { name: "Abaris Training", tier: "silver", support: "Nomex honeycomb core", logo: "/sponsors/abaris-training.png", url: "https://www.abaris.com/" },
  { name: "Kaiser Aluminum", tier: "silver", support: "Monetary support", logo: "/sponsors/kaiser-aluminum.png", url: "https://www.kaiseraluminum.com/" },
  { name: "Owens Corning", tier: "silver", support: "XPS plug foam", logo: "/sponsors/owens-corning.svg", url: "https://www.owenscorning.com/" },
  { name: "Rasckl Industrial", tier: "silver", support: "Caliper mount machining" },
  { name: "Cynergy Composites", tier: "silver", support: "Carbon fibre" },
  { name: "Fluidesign", tier: "silver", support: "Carbon fibre and post-cure oven access", url: "https://www.rowfluidesign.com/" },
  { name: "Henkel (Loctite)", tier: "silver", support: "Mould sealers and structural adhesives", url: "https://www.loctite.com/" },
  { name: "IEEE", tier: "silver", support: "Grant funding", url: "https://www.ieee.org/" },
  { name: "Texonic", tier: "silver", support: "Carbon fibre and E-glass", logo: "/sponsors/texonic.png", url: "https://texonic.net/en/" },

  // Bronze
  { name: "Electrosonic", tier: "bronze", support: "Wire, solder and electrical supplies", url: "https://www.e-sonic.com/" },
  { name: "Mitutoyo", tier: "bronze", support: "Measurement tools", logo: "/sponsors/mitutoyo.png", url: "https://www.mitutoyo.com/" },
  { name: "Fuji Spray", tier: "bronze", support: "Spray equipment", logo: "/sponsors/fuji-spray.png", url: "https://fujispray.com/" },
  { name: "TotalBoat", tier: "bronze", support: "Gelcoats, resins and supplies", url: "https://www.totalboat.com/" },
  { name: "Bridgestone", tier: "bronze", support: "Ecopia tires", url: "https://www.bridgestone.com/" },
  { name: "Öhlins USA", tier: "bronze", support: "Shocks", logo: "/sponsors/ohlins-usa.svg", url: "https://www.ohlins.com/" },
  { name: "Jushi Canada", tier: "bronze", support: "Fibreglass" },
  { name: "AGM Engineering", tier: "bronze", support: "Monetary support" },
  { name: "Brose", tier: "bronze", support: "Monetary support", logo: "/sponsors/brose.svg", url: "https://www.brose.com/" },
  { name: "Calgary Foundation", tier: "bronze", support: "Monetary support", logo: "/sponsors/calgary-foundation.svg", url: "https://calgaryfoundation.org/" },
  { name: "Diamond Aircraft", tier: "bronze", support: "Composite consumables", logo: "/sponsors/diamond-aircraft.svg", url: "https://www.diamondaircraft.com/" },
  { name: "MG Chemicals", tier: "bronze", support: "Electrical coatings", logo: "/sponsors/mg-chemicals.jpg", url: "https://mgchemicals.com/" },
  { name: "Summit Laser", tier: "bronze", support: "Laser cutting" },
  { name: "Facca Fastener", tier: "bronze", support: "Fasteners and connectors", url: "https://www.facca.com/" },
  { name: "Tool and Cutter Supply", tier: "bronze", support: "End mills and machining supplies" },
  { name: "NTN Bearing", tier: "bronze", support: "Bearings", logo: "/sponsors/ntn-bearing.svg", url: "https://ntnamericas.com/" },
  { name: "Titebond", tier: "bronze", support: "Adhesives", logo: "/sponsors/titebond.png", url: "https://www.titebond.com/" },
  { name: "White Cap", tier: "bronze", support: "Foam and hardware", url: "https://www.whitecap.com/" },
  { name: "Hawkeye Industries", tier: "bronze", support: "Primers and gelcoats" },
  { name: "Tilton Racing", tier: "bronze", support: "Pedals and master cylinders", logo: "/sponsors/tilton-racing.png", url: "https://tiltonracing.com/" },

  // Supporters
  { name: "General Sealants", tier: "supporter", support: "Sealant tapes", logo: "/sponsors/general-sealants.webp", url: "https://generalsealants.com/" },
  { name: "Haas Enterprises", tier: "supporter", support: "Laser and waterjet cutting" },
  { name: "Rexco", tier: "supporter", support: "Mould release" },
  { name: "Western WindEEE", tier: "supporter", support: "Hot-wire foam cutting and CNC", logo: "/sponsors/western-windeee.png", url: "https://windeee.ca/" },
  { name: "igus", tier: "supporter", support: "Motion components", logo: "/sponsors/igus.svg", url: "https://www.igus.com/" },
  { name: "BMRS", tier: "supporter", support: "Brake lines and fittings" },
  { name: "VR3 Engineering", tier: "supporter", support: "Steel tubing" },
  { name: "Princess Auto", tier: "supporter", support: "Tools", logo: "/sponsors/princess-auto.svg", url: "https://www.princessauto.com/" },
  { name: "SKF", tier: "supporter", support: "Bearings and rod ends", logo: "/sponsors/skf.svg", url: "https://www.skf.com/" },
  { name: "Honda Westgate", tier: "supporter", support: "Valve stems" },
  { name: "CGS Machine & Tool", tier: "supporter", support: "Trackside machining" },
  { name: "Composites Canada", tier: "supporter", support: "Composite materials", logo: "/sponsors/composites-canada.png", url: "https://compositescanada.com/" },
  { name: "Altair", tier: "supporter", support: "CFD and FEA software" },
  { name: "Ansys", tier: "supporter", support: "CFD and FEA software" },
  { name: "Essex Parts", tier: "supporter", support: "Disc brake calipers" },
  { name: "Fastenal", tier: "supporter", support: "Fasteners", url: "https://www.fastenal.com/" },
  { name: "Innovators Educational Foundation", tier: "supporter", support: "Competition fees" },
  { name: "Nomura", tier: "supporter", support: "Hubs, spindles and rotors" },
  { name: "Vari-Form", tier: "supporter", support: "Machining and monetary support" },
  { name: "Alumni donors", tier: "supporter", support: "Monetary support" },
];

/**
 * `note`: the line under a tier's name on the sponsor board when it has no package amount
 * (the paid tiers show theirs from `packages`). TODO(fundraising): confirm the wording.
 */
export const tierInfo: Record<SponsorTier, { label: string; note?: string }> = {
  platinum: { label: "Platinum" },
  gold: { label: "Gold" },
  silver: { label: "Silver" },
  bronze: { label: "Bronze" },
  supporter: { label: "Supporters", note: "Friends of the team" },
};

export const tierOrder: SponsorTier[] = ["platinum", "gold", "silver", "bronze", "supporter"];

/**
 * Packages offered to NEW sponsors on /sponsors.
 * TODO(fundraising): confirm thresholds and benefits each season.
 */
export const packages = [
  {
    tier: "Platinum",
    amount: "$10,000+",
    benefits: [
      "Largest logo placement on the car body",
      "Logo on team apparel and the website home page",
      "Named recognition at competitions and events",
      "Recruiting session with the full team",
    ],
  },
  {
    tier: "Gold",
    amount: "$5,000+",
    benefits: [
      "Large logo placement on the car",
      "Logo on team apparel and website",
      "Social media feature",
    ],
  },
  {
    tier: "Silver",
    amount: "$2,000+",
    benefits: ["Logo on the car", "Logo on the website", "Social media shout-out"],
  },
  {
    tier: "Bronze",
    amount: "Any amount or in-kind",
    benefits: ["Name on the car", "Name on the website"],
  },
] as const;

/** How partners can help — shown as cards on /sponsors. */
export const waysToGive = [
  { title: "Monetary", detail: "Funds competition travel, registration and the parts we can't make ourselves." },
  { title: "In-kind materials", detail: "Carbon fibre, resins, cores, fasteners and electronics go straight into the car." },
  { title: "Services", detail: "Machining, cutting, welding and testing time turn our designs into parts." },
  { title: "Software & discounts", detail: "CAD, CFD and FEA licenses and component discounts stretch every dollar." },
] as const;
