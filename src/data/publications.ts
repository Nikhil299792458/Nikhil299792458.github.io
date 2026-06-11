import type { Publication } from "./types";

export const publications: Publication[] = [
  {
    id: "hydrogen-tvc-stability",
    title: "Hydrogen-enriched flame stabilization in a trapped vortex combustor",
    authors: "Nikhil Verma, Collaborators",
    venue: "Journal manuscript",
    year: 2026,
    type: "Under Review",
    status: "Under Review",
    abstract:
      "An experimental and analytical study of methane-hydrogen flame stabilization in a cavity-stabilized trapped vortex combustor across momentum flux ratio and cavity equivalence ratio.",
    keywords: ["Hydrogen", "TVC", "Lean blowout", "Flame stabilization"],
    doi: "https://doi.org/placeholder",
    pdf: "#",
    code: "#/code-data",
    bibtex:
      "@article{verma2026hydrogentvc,\n  title={Hydrogen-enriched flame stabilization in a trapped vortex combustor},\n  author={Verma, Nikhil and Collaborators},\n  journal={Manuscript under review},\n  year={2026}\n}",
  },
  {
    id: "lbo-reignition",
    title: "Lean blowout and reignition dynamics in cavity-stabilized methane-hydrogen flames",
    authors: "Nikhil Verma, Collaborators",
    venue: "Combustion conference manuscript",
    year: 2026,
    type: "In Preparation",
    status: "In Preparation",
    abstract:
      "Time-resolved optical and pressure measurements are used to describe local extinction, intermittent reignition, and global weakening near lean blowout.",
    keywords: ["LBO", "Reignition", "Chemiluminescence", "Pressure spectra"],
    pdf: "#",
    code: "#/projects",
    bibtex:
      "@inproceedings{verma2026lbo,\n  title={Lean blowout and reignition dynamics in cavity-stabilized methane-hydrogen flames},\n  author={Verma, Nikhil and Collaborators},\n  booktitle={Conference manuscript in preparation},\n  year={2026}\n}",
  },
  {
    id: "oh-plif-topology",
    title: "OH PLIF investigation of flame topology near blowout",
    authors: "Nikhil Verma, Collaborators",
    venue: "Diagnostics-focused preprint",
    year: 2025,
    type: "Preprint",
    status: "Draft Preprint",
    abstract:
      "Planar laser-induced fluorescence of OH is used to quantify flame-front fragmentation, intermittency, and local extinction pathways near blowout.",
    keywords: ["Diagnostics", "OH PLIF", "Flame topology", "Intermittency"],
    pdf: "#",
    code: "#/code-data",
    bibtex:
      "@misc{verma2025ohplif,\n  title={OH PLIF investigation of flame topology near blowout},\n  author={Verma, Nikhil and Collaborators},\n  year={2025},\n  note={Preprint draft}\n}",
  },
  {
    id: "srm-uq",
    title: "Level-set burnback modelling of solid rocket motors with uncertainty quantification",
    authors: "Nikhil Verma",
    venue: "Aerospace modelling report",
    year: 2025,
    type: "Conference",
    status: "Conference Paper",
    abstract:
      "A level-set burnback solver is coupled with internal ballistics and Monte Carlo uncertainty propagation for solid rocket motor performance prediction.",
    keywords: ["SRM", "Level-set", "Monte Carlo", "NASA CEA"],
    pdf: "#",
    code: "#/code-data",
    bibtex:
      "@inproceedings{verma2025srm,\n  title={Level-set burnback modelling of solid rocket motors with uncertainty quantification},\n  author={Verma, Nikhil},\n  booktitle={Aerospace modelling proceedings},\n  year={2025}\n}",
  },
  {
    id: "cfd-stabilization",
    title: "CFD analysis of reacting-flow stabilization in advanced combustors",
    authors: "Nikhil Verma, Collaborators",
    venue: "Computational combustion article",
    year: 2024,
    type: "Journal",
    status: "Manuscript Draft",
    abstract:
      "A computational study of recirculation, heat-release localization, scalar dissipation, and vortex-flame interaction in advanced combustor geometries.",
    keywords: ["CFD", "LES", "TVC", "Reacting flows"],
    doi: "https://doi.org/placeholder",
    pdf: "#",
    code: "#/code-data",
    bibtex:
      "@article{verma2024cfd,\n  title={CFD analysis of reacting-flow stabilization in advanced combustors},\n  author={Verma, Nikhil and Collaborators},\n  journal={Computational combustion article draft},\n  year={2024}\n}",
  },
];
