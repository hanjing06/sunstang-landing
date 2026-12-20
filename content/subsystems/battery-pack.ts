import type { Subsystem } from "../types";

// TODO(battery lead): review goals + timeline at the start of each term.
const batteryPack: Subsystem = {
  slug: "battery-pack",
  name: "Battery Pack",
  division: "electrical",
  tagline: "Stores every watt the array collects, and keeps it safe.",
  overview:
    "Battery Pack designs and assembles the car's high-voltage lithium-ion pack and the battery management system (BMS) that watches every cell. The subteam also owns pack telemetry, so the team can see voltages, temperatures and faults live while the car runs.",
  image: "/subsystems/battery-pack.webp",
  imageAlt: "Battery pack members assembling cell modules",
  responsibilities: [
    "Cell selection, module layout and pack enclosure",
    "Battery management system (BMS) integration",
    "Charging procedures and the charger",
    "Pack telemetry and high-voltage safety",
  ],
  goals: [
    { title: "Live BMS telemetry", detail: "Stream BMS data over CAN into a time-series database and a live dashboard everyone can read." },
    { title: "Onboard telemetry board", detail: "Replace the laptop link with an ESP32-based telemetry board in the car." },
    { title: "Safety first", detail: "Every member completes battery and electrical safety training before touching the pack." },
  ],
  timeline: [
    { when: "Sep 2026", title: "Battery and electrical safety training", status: "done" },
    { when: "Nov 2026", title: "BMS → CAN → InfluxDB → Grafana pipeline", status: "done" },
    { when: "Dec 2026", title: "Telemetry dashboard and decoded signals", status: "in-progress" },
    { when: "Winter 2027", title: "ESP32 telemetry board", status: "planned" },
    { when: "Spring 2027", title: "Pack inspection, balancing and charge tests", status: "planned" },
    { when: "Summer 2027", title: "Scrutineering and competition", status: "planned" },
  ],
  designs: [
    {
      title: "BMS telemetry pipeline",
      summary: "The BMS talks over CAN. A CAN adapter feeds a Python logger, which writes to InfluxDB; Grafana turns it into a live dashboard.",
      specs: [
        { label: "Bus", value: "CAN" },
        { label: "Storage", value: "InfluxDB 3" },
        { label: "Dashboard", value: "Grafana" },
      ],
    },
    {
      title: "High-voltage pack",
      summary: "Lithium-ion modules in a protected enclosure, monitored cell by cell by the BMS and isolated from the low-voltage system.",
      image: "/subsystems/battery-pack.webp",
      imageAlt: "Battery modules on the bench",
    },
  ],
  learn: ["Battery safety", "CAN bus", "Python", "InfluxDB", "Grafana", "ESP32", "Pack design"],
};

export default batteryPack;
