import type { Lead } from "./types";

// ─────────────────────────────────────────────────────────────
// LEADS — the only file to edit when leadership changes.
//
// • Add a photo to /public/team/<first-last>.webp (portrait, ~800×1067),
//   or set image: null to show initials.
// • `subsystems` links the lead's card to /subsystems/<slug>.
// • Order here = order on the About page.
//
// Roster for 2026–27, from the lead headshot shoot. Naomi carries over
// from last season in the same role (her photo is last year's).
// TODO(internal affairs): new `linkedin` links were found by web search and
// must be confirmed with each lead before launch.
// ─────────────────────────────────────────────────────────────

export const leads: Lead[] = [
  // Executive
  { name: "Ria Kala", role: "Project Manager", group: "executive", image: "/team/ria-kala.webp", linkedin: "https://www.linkedin.com/in/riakala/" },
  { name: "Brynn Burley Smith", role: "Operations Director", group: "executive", subsystems: ["operations"], image: "/team/brynn-burley-smith.webp", linkedin: "https://www.linkedin.com/in/brynnburleysmith/" },
  { name: "Liam McFadden", role: "Electrical Director", group: "executive", image: "/team/liam-mcfadden.webp", linkedin: "https://www.linkedin.com/in/liam-mcfadden-693b9a355/" },
  // TODO(internal affairs): headshot file spells it "Franko"; last season's site and LinkedIn say "Franco".
  { name: "Franco Moreno", role: "Mechanical Director", group: "executive", image: "/team/franco-moreno.webp", linkedin: "https://www.linkedin.com/in/franco-moreno-b78087249/" },
  { name: "Evette Lin", role: "Electrical Consultant", group: "executive", image: "/team/evette-lin.webp", linkedin: "https://www.linkedin.com/in/evette-lin-44012b26a/" },

  // Electrical
  { name: "Leonardo Sylvain", role: "Solar & MPPT Lead", group: "electrical", subsystems: ["solar-array"], image: "/team/leonardo-sylvain.webp", linkedin: "https://www.linkedin.com/in/leonardosylvain07/" },
  { name: "Sughra Hussain", role: "Solar & MPPT Lead", group: "electrical", subsystems: ["solar-array"], image: "/team/sughra-hussain.webp", linkedin: "https://www.linkedin.com/in/sughra-hussain05/" },
  { name: "Sean Virostek", role: "Battery Pack Lead", group: "electrical", subsystems: ["battery-pack"], image: "/team/sean-virostek.webp", linkedin: "https://www.linkedin.com/in/sean-virostek-b2436939a/" },
  { name: "Matias Ortega Gutierrez", role: "Battery Pack Lead", group: "electrical", subsystems: ["battery-pack"], image: "/team/matias-ortega-gutierrez.webp", linkedin: "https://www.linkedin.com/in/matiasortegagutierrez/" },
  { name: "Hanjing Lin", role: "Driver Controls Lead", group: "electrical", subsystems: ["driver-controls"], image: "/team/hanjing-lin.webp", linkedin: "https://www.linkedin.com/in/hanjing-lin-790252113/" },
  { name: "Mats Leis", role: "Driver Controls Lead", group: "electrical", subsystems: ["driver-controls"], image: "/team/mats-leis.webp", linkedin: "https://www.linkedin.com/in/mats-leis-4b9911271/" },
  { name: "Holly Mescal", role: "Powertrain Lead (Senior)", group: "electrical", subsystems: ["powertrain"], image: "/team/holly-mescal.webp", linkedin: "https://www.linkedin.com/in/holly-mescal-00b724215/" },
  { name: "Sean Grenier", role: "Powertrain Lead (Junior)", group: "electrical", subsystems: ["powertrain"], image: "/team/sean-grenier.webp", linkedin: "https://www.linkedin.com/in/sean-grenier-81a2473ba/" },

  // Mechanical
  { name: "Dorothy Li", role: "Chassis & Fabrication Lead (Senior)", group: "mechanical", subsystems: ["chassis-fabrication"], image: "/team/dorothy-li.webp", linkedin: "https://www.linkedin.com/in/-dorothy-li/" },
  { name: "Lucas Pannunzio", role: "Chassis & Fabrication Lead (Senior)", group: "mechanical", subsystems: ["chassis-fabrication"], image: "/team/lucas-pannunzio.webp", linkedin: "https://www.linkedin.com/in/lucas-pannunzio-953655346/" },
  { name: "Sanjay Thambipillai", role: "Chassis & Fabrication Lead (Junior)", group: "mechanical", subsystems: ["chassis-fabrication"], image: "/team/sanjay-thambipillai.webp", linkedin: "https://www.linkedin.com/in/sanjay-thambipillai/" },
  { name: "Kevin Hua", role: "Steering & Brakes Lead (Senior)", group: "mechanical", subsystems: ["steering-brakes"], image: "/team/kevin-hua.webp", linkedin: "https://www.linkedin.com/in/kevin-hua-29040430b/" },
  { name: "Nathanael Tewodros", role: "Steering & Brakes Lead", group: "mechanical", subsystems: ["steering-brakes"], image: "/team/nathanael-tewodros.webp", linkedin: "https://www.linkedin.com/in/nathanael-tewodros-65222129a/" },
  { name: "Ling Li", role: "Suspension Lead (Senior)", group: "mechanical", subsystems: ["suspension"], image: "/team/ling-li.webp", linkedin: "https://www.linkedin.com/in/ling06/" },
  { name: "Daniel Zhao", role: "Suspension Lead", group: "mechanical", subsystems: ["suspension"], image: "/team/daniel-zhao.webp", linkedin: "https://www.linkedin.com/in/dzhao114/" },
  { name: "Maya Faris Watban", role: "Aerodynamics Lead", group: "mechanical", subsystems: ["aerodynamics"], image: "/team/maya-faris-watban.webp", linkedin: "https://www.linkedin.com/in/maya-faris-watban-1a716a397/" },
  { name: "Haydi Fahmy", role: "Aerodynamics Lead", group: "mechanical", subsystems: ["aerodynamics"], image: "/team/haydi-fahmy.webp" },

  // Operations
  { name: "Lilian Yang", role: "Sponsorship Lead", group: "operations", subsystems: ["operations"], image: "/team/lilian-yang.webp", linkedin: "https://www.linkedin.com/in/lilian-m-yang/" },
  { name: "Anaar Layla Teja", role: "Sponsorship Lead", group: "operations", subsystems: ["operations"], image: "/team/anaar-layla-teja.webp", linkedin: "https://www.linkedin.com/in/anaarlayla/" },
  { name: "Evelyne Champagne", role: "Media Lead", group: "operations", subsystems: ["operations"], image: "/team/evelyne-champagne.webp", linkedin: "https://www.linkedin.com/in/evelyne-champagne/" },
  { name: "Jade Liu", role: "Procurement Lead", group: "operations", subsystems: ["operations"], image: "/team/jade-liu.webp", linkedin: "https://www.linkedin.com/in/jade-liu-331305249/" },
  { name: "Naomi LaFleur", role: "Internal Affairs Lead", group: "operations", subsystems: ["operations"], image: "/team/naomi.webp", linkedin: "https://www.linkedin.com/in/naomilafleur/" },
];

export const leadGroups = [
  { key: "executive", name: "Executive", description: "Team-wide direction, operations and technical coordination." },
  { key: "electrical", name: "Electrical", description: "Power generation, energy storage, propulsion and the car's electronics." },
  { key: "mechanical", name: "Mechanical", description: "The structure, dynamics and aerodynamics that shape the car." },
  { key: "operations", name: "Operations", description: "Fundraising, media, purchasing and the work that keeps the team moving." },
] as const;

export function leadsFor(subsystemSlug: string): Lead[] {
  return leads.filter((lead) => lead.subsystems?.includes(subsystemSlug));
}
