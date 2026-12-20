import type { Division, Subsystem } from "../types";
import aerodynamics from "./aerodynamics";
import batteryPack from "./battery-pack";
import chassisFabrication from "./chassis-fabrication";
import driverControls from "./driver-controls";
import operations from "./operations";
import powertrain from "./powertrain";
import solarArray from "./solar-array";
import steeringBrakes from "./steering-brakes";
import suspension from "./suspension";

// To add a subsystem: create <slug>.ts next to this file, import it here,
// and add it to the list. Its page at /subsystems/<slug> is generated for you.
export const subsystems: Subsystem[] = [
  solarArray,
  batteryPack,
  powertrain,
  driverControls,
  aerodynamics,
  chassisFabrication,
  suspension,
  steeringBrakes,
  operations,
];

export const divisions: Record<Division, { name: string; blurb: string }> = {
  electrical: { name: "Electrical", blurb: "Collect, store and use every watt." },
  mechanical: { name: "Mechanical", blurb: "Structure, dynamics and aerodynamics." },
  operations: { name: "Operations", blurb: "Funding, media and the team itself." },
};

export function getSubsystem(slug: string): Subsystem | undefined {
  return subsystems.find((s) => s.slug === slug);
}
