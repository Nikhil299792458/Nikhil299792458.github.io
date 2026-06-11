import type { GalleryItem } from "./types";

export const galleryItems: GalleryItem[] = [
  {
    id: "setup",
    title: "Trapped vortex combustor facility",
    category: "Experimental setup",
    caption: "Representative combustor test section with optical access, cavity injection, and diagnostic alignment.",
    label: "TVC Geometry Schematic",
  },
  {
    id: "flame",
    title: "Stabilized cavity flame",
    category: "Flame images",
    caption: "Illustrative flame-stabilization image for a methane-hydrogen operating condition.",
    label: "Flame Image Placeholder",
  },
  {
    id: "plif",
    title: "OH PLIF topology",
    category: "OH PLIF",
    caption: "Placeholder panel for single-shot OH radical field and flame-front extraction.",
    label: "OH PLIF Image Placeholder",
  },
  {
    id: "ohstar",
    title: "OH* chemiluminescence",
    category: "Chemiluminescence",
    caption: "High-speed heat-release surrogate image used for intermittency and blowout analysis.",
    label: "Chemiluminescence Snapshot",
  },
  {
    id: "cfd",
    title: "Reacting-flow temperature field",
    category: "CFD visualizations",
    caption: "Illustrative CFD temperature contour for cavity-stabilized reacting flow.",
    label: "CFD Temperature Contour",
  },
  {
    id: "cad",
    title: "Combustor CAD model",
    category: "CAD models",
    caption: "Geometric placeholder for combustor duct, cavity, and optical-window arrangement.",
    label: "TVC CAD Placeholder",
  },
  {
    id: "conference",
    title: "Conference presentation",
    category: "Conferences",
    caption: "Placeholder for conference poster or oral presentation related to combustion stability.",
    label: "Conference Media Placeholder",
  },
  {
    id: "instrumentation",
    title: "Diagnostic instrumentation",
    category: "Lab instrumentation",
    caption: "Representative instrumentation panel for lasers, cameras, pressure sensors, and DAQ.",
    label: "Instrumentation Placeholder",
  },
];
