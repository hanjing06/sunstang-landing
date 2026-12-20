import type { Subsystem } from "../types";

// TODO(driver controls lead): review goals + timeline at the start of each term.
const driverControls: Subsystem = {
  slug: "driver-controls",
  name: "Driver Controls",
  division: "electrical",
  tagline: "The car's brain: every button, display and signal between driver and machine.",
  overview:
    "Driver Controls designs the custom boards and firmware that link the driver to the car. Its Driver Controls Board handles every input and output, the Vehicle Control Unit runs the dashboard, and telemetry sends live data to the chase team.",
  image: "/subsystems/driver-controls.webp",
  imageAlt: "Driver controls members testing a circuit board",
  responsibilities: [
    "Driver Controls Board: all I/O and vehicle logic",
    "Vehicle Control Unit (VCU): dashboard and centre console",
    "Telemetry: receiving and displaying live car data",
    "CAN bus network shared with the motor controllers and BMS",
  ],
  goals: [
    { title: "Custom STM32 VCU", detail: "Bring up the new VCU firmware on STM32 with FreeRTOS for predictable timing." },
    { title: "Clean CAN network", detail: "One documented message list for every board on the bus, with tools to debug it." },
    { title: "Onboarding that sticks", detail: "A starter guide covering KiCad, STM32CubeIDE and key terms so new members ship a board in their first term." },
  ],
  timeline: [
    { when: "Sep 2026", title: "Onboarding: KiCad, STM32CubeIDE, CAN basics", status: "done" },
    { when: "Oct 2026", title: "VCU block diagrams and schematics", status: "done" },
    { when: "Dec 2026", title: "CAN debugging and VCU firmware", status: "in-progress" },
    { when: "Winter 2027", title: "PCB layout, order (JLCPCB) and bring-up", status: "planned" },
    { when: "Spring 2027", title: "Integration with powertrain and BMS", status: "planned" },
    { when: "Summer 2027", title: "Competition", status: "planned" },
  ],
  designs: [
    {
      title: "Vehicle Control Unit",
      summary: "An STM32-based board in the centre console that reads driver inputs, drives the dashboard and talks to the rest of the car over CAN.",
      image: "/subsystems/driver-controls.webp",
      imageAlt: "Driver controls circuit board",
      specs: [
        { label: "MCU", value: "STM32" },
        { label: "RTOS", value: "FreeRTOS" },
        { label: "Network", value: "CAN" },
        { label: "PCB tool", value: "KiCad" },
      ],
    },
  ],
  learn: ["KiCad", "PCB design", "STM32CubeIDE", "Embedded C", "FreeRTOS", "CAN bus", "Soldering"],
};

export default driverControls;
