import type { TeachingItem } from "./types";

export const teachingItems: TeachingItem[] = [
  {
    title: "Teaching assistantship in thermal sciences",
    type: "Teaching Assistantship",
    topics: ["Thermodynamics", "Combustion", "Fluid mechanics"],
    description:
      "Supported tutorials, problem-solving sessions, grading, and concept clarification for undergraduate and graduate students.",
  },
  {
    title: "Combustion laboratory demonstrations",
    type: "Laboratory",
    topics: ["Flame stabilization", "Equivalence ratio", "Diagnostics"],
    description:
      "Guided students through safe operation, flame observation, data logging, and uncertainty-aware interpretation.",
  },
  {
    title: "Python for engineers tutorials",
    type: "Workshop",
    topics: ["Python", "Signal processing", "Data visualization"],
    description:
      "Developed examples for time-series analysis, curve fitting, uncertainty propagation, and scientific plotting.",
  },
  {
    title: "CFD and reacting-flow mentoring",
    type: "Mentoring",
    topics: ["CFD", "LES", "Mesh sensitivity", "Post-processing"],
    description:
      "Mentored junior researchers on case setup, solver controls, validation quantities, and field visualization.",
  },
  {
    title: "Chemical kinetics reading notes",
    type: "Lecture Notes",
    topics: ["Chemical kinetics", "Cantera", "Laminar flame speed"],
    description:
      "Prepared structured notes and examples for interpreting flame-speed trends and elementary reaction pathways.",
  },
  {
    title: "Experimental diagnostics mini-course",
    type: "Workshop Material",
    topics: ["OH PLIF", "Chemiluminescence", "Pressure spectra"],
    description:
      "Created teaching resources on optical alignment, correction workflows, and spectral analysis of combustion signals.",
  },
];
