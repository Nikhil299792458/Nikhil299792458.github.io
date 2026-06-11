import type { LinkItem } from "./types";

export const profile = {
  name: "Nikhil Verma",
  role: "PhD Research Scholar",
  headline: "PhD Research Scholar | Combustion and Propulsion",
  institute: "Indian Institute of Science, Bangalore",
  department: "Department of Mechanical Engineering",
  location: "Bangalore, India",
  email: "nikhil.verma@example.edu",
  tagline:
    "Experimental and computational investigation of hydrogen-enriched flame stabilization, blowout dynamics, and reacting-flow physics in advanced combustors.",
  researchStatement:
    "My research aims to connect chemical kinetics, turbulent transport, vortex dynamics, and experimental diagnostics to understand flame stabilization and extinction in practical combustor geometries.",
  biography:
    "Nikhil Verma is a PhD Research Scholar in Mechanical Engineering at the Indian Institute of Science, Bangalore, working at the interface of combustion physics, propulsion, optical diagnostics, and computational reacting-flow analysis. His doctoral research examines hydrogen-enriched methane flames in trapped vortex combustor configurations, with emphasis on flameholding, lean and rich blowout, reignition dynamics, and data-rich diagnostics.",
  motivation:
    "The transition toward low-carbon propulsion and energy systems requires combustors that operate reliably with hydrogen-enriched fuels while maintaining stability, efficiency, and acceptable emissions. This portfolio organizes research questions, experimental tools, computational workflows, and technical outputs around that objective.",
  thesisFocus:
    "Hydrogen-enriched flame stabilization, lean and rich blowout limits, and diagnostic characterization of cavity-stabilized turbulent reacting flows in a trapped vortex combustor.",
  cvUrl: "#/cv",
};

export const profileLinks: LinkItem[] = [
  { label: "Google Scholar", href: "https://scholar.google.com/" },
  { label: "GitHub", href: "https://github.com/" },
  { label: "ORCID", href: "https://orcid.org/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "ResearchGate", href: "https://www.researchgate.net/" },
];

export const researchAreas = [
  "Hydrogen combustion",
  "Trapped vortex combustors",
  "Turbulent reacting flows",
  "Lean blowout",
  "Rich blowout",
  "Optical diagnostics",
  "CFD and LES",
  "Propulsion",
  "Solid rocket motor modelling",
];

export const stats = [
  { value: 4, suffix: "+", label: "Major research themes" },
  { value: 100, suffix: "+", label: "Operating conditions studied" },
  { value: 6, suffix: "+", label: "Diagnostic and simulation tools" },
  { value: 10, suffix: "+", label: "Technical projects" },
];
