import type { ExperimentSubsystem } from "./types";

export const experimentSubsystems: ExperimentSubsystem[] = [
  {
    subsystem: "Trapped vortex combustor facility",
    components: "Main duct, cavity, optical windows, ignition hardware",
    purpose: "Generate controlled cavity-stabilized methane-hydrogen flames",
    notes: "Designed for stability mapping and optical access",
  },
  {
    subsystem: "Fuel and air supply system",
    components: "Compressed air, methane line, hydrogen line, regulators",
    purpose: "Provide controlled premixed or partially premixed operating conditions",
    notes: "Hydrogen operation requires leak checks and purge protocols",
  },
  {
    subsystem: "Mass flow control",
    components: "MFCs, calibration curves, flow meters",
    purpose: "Set equivalence ratio, momentum flux ratio, and blending fraction",
    notes: "Calibration uncertainty is tracked in the operating matrix",
  },
  {
    subsystem: "Optical access",
    components: "Quartz windows, sheet optics, camera ports",
    purpose: "Enable PLIF, chemiluminescence, and visual imaging",
    notes: "Window fouling and alignment are monitored during campaigns",
  },
  {
    subsystem: "Ignition and safety",
    components: "Igniter, purge lines, flashback arrestors, interlocks",
    purpose: "Support repeatable startup and safe hydrogen operation",
    notes: "Safety states are logged with every test condition",
  },
  {
    subsystem: "Data acquisition",
    components: "DAQ modules, pressure sensors, thermocouples, trigger channels",
    purpose: "Synchronize dynamic pressure, thermal, and optical metadata",
    notes: "Sampling frequency is chosen based on target instability bandwidth",
  },
  {
    subsystem: "Diagnostics integration",
    components: "ICCD, high-speed camera, filters, pressure transducers",
    purpose: "Measure flame topology, heat-release surrogate, and acoustic response",
    notes: "Diagnostic timing is recorded with the run log",
  },
  {
    subsystem: "Calibration and uncertainty",
    components: "Flow calibration, camera correction, pressure calibration",
    purpose: "Quantify measurement uncertainty and repeatability",
    notes: "Uncertainty bars should accompany stability boundaries",
  },
];

export const experimentalWorkflow = [
  "Define operating condition",
  "Set flow rates",
  "Ignite",
  "Stabilize",
  "Acquire diagnostics",
  "Reduce phi_c",
  "Detect LBO/RBO",
  "Save data",
  "Post-process",
];
