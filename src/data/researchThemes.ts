import {
  Atom,
  Flame,
  Gauge,
  Microscope,
  Orbit,
  Rocket,
  Waves,
} from "lucide-react";
import type { ResearchTheme } from "./types";

export const researchThemes: ResearchTheme[] = [
  {
    slug: "hydrogen-combustion",
    title: "Hydrogen Combustion",
    shortTitle: "Hydrogen Combustion",
    summary:
      "Hydrogen-enriched methane combustion for low-carbon energy conversion, high flame speed, extended flammability, and altered extinction behavior.",
    description:
      "This theme examines how hydrogen addition modifies laminar burning velocity, radical pool chemistry, ignition delay, extinction strain rate, blowout margin, emissions, and combustor operability.",
    methods: ["CH4/H2 blending", "Flame-speed analysis", "Chemical kinetics", "LBO/RBO mapping"],
    questions: [
      "How does hydrogen enrichment alter the effective Damkohler number of cavity-stabilized flames?",
      "What hydrogen fraction improves lean stability without unacceptable flashback or NOx penalties?",
      "How do H, O, and OH radical pools reorganize near extinction?"
    ],
    keywords: ["Hydrogen", "Flame speed", "NOx", "Flashback", "Extinction"],
    route: "/research/hydrogen-combustion",
    icon: Atom,
  },
  {
    slug: "trapped-vortex-combustor",
    title: "Trapped Vortex Combustor",
    shortTitle: "TVC Stability",
    summary:
      "Cavity-stabilized combustion with recirculation-zone flameholding, residence-time control, and momentum-flux-ratio sensitivity.",
    description:
      "The trapped vortex combustor is studied as a compact flameholding architecture where cavity jets, mainflow shear, mixing, and residence time jointly determine the stable operating envelope.",
    methods: ["Cavity flow control", "Momentum flux ratio sweeps", "Equivalence-ratio mapping", "Optical access design"],
    questions: [
      "How does momentum flux ratio reshape cavity recirculation and local residence time?",
      "What cavity conditions separate stable flameholding from lean and rich blowout?",
      "How does hydrogen enrichment modify the stabilization boundary?"
    ],
    keywords: ["TVC", "Cavity", "Recirculation", "Momentum flux ratio", "Flameholding"],
    route: "/research/trapped-vortex-combustor",
    icon: Orbit,
  },
  {
    slug: "lean-blowout",
    title: "Lean Blowout and Reignition Dynamics",
    shortTitle: "LBO and Reignition",
    summary:
      "Transient extinction, intermittent reignition, chemiluminescence intermittency, and pressure-heat-release coupling near stability limits.",
    description:
      "Lean blowout is treated as a dynamic transition involving local extinction, reduced residence time, flame stretch, scalar dissipation, edge-flame motion, and intermittent heat release.",
    methods: ["OH* imaging", "Pressure spectra", "Time-series statistics", "Rayleigh-index analysis"],
    questions: [
      "What low-order signatures precede global blowout?",
      "Can intermittent local reignition be detected from optical and pressure signals?",
      "How do cavity products and edge flames extend the stability margin?"
    ],
    keywords: ["LBO", "Reignition", "Rayleigh index", "PSD", "Scalar dissipation"],
    route: "/research/lean-blowout",
    icon: Gauge,
  },
  {
    slug: "optical-diagnostics",
    title: "Optical Diagnostics",
    shortTitle: "Diagnostics",
    summary:
      "OH PLIF, OH* chemiluminescence, pressure sensing, emissions, and thermal measurements for quantitative flame characterization.",
    description:
      "Diagnostic workflows combine flame-front markers, heat-release-rate surrogates, dynamic pressure, exhaust composition, and uncertainty-aware post-processing.",
    methods: ["OH PLIF", "OH* chemiluminescence", "FFT/PSD", "Emissions analysis", "Temperature mapping"],
    questions: [
      "How can OH fields be converted into robust flame-front and intermittency maps?",
      "Which global optical signatures indicate local extinction?",
      "How should diagnostics be synchronized for coupled stability analysis?"
    ],
    keywords: ["PLIF", "Chemiluminescence", "ICCD", "Pressure", "Emissions"],
    route: "/research/optical-diagnostics",
    icon: Microscope,
  },
  {
    slug: "cfd-les",
    title: "CFD, LES and Computational Combustion",
    shortTitle: "CFD and LES",
    summary:
      "Numerical modelling of turbulent reacting flows using RANS, LES, finite-rate chemistry, flamelet closures, and experimental validation.",
    description:
      "Computational work supports geometry screening, interpretation of diagnostics, and validation of turbulence-chemistry interaction models for cavity-stabilized reacting flows.",
    methods: ["RANS/LES", "Finite-rate chemistry", "Flamelet modelling", "Mesh sensitivity", "Post-processing automation"],
    questions: [
      "Which flow structures dominate heat-release localization in the cavity?",
      "How sensitive are stability predictions to chemistry reduction and mesh resolution?",
      "What validation quantities connect LES to PLIF and OH* measurements?"
    ],
    keywords: ["LES", "RANS", "Finite-rate chemistry", "Flamelet", "Validation"],
    route: "/research/cfd-les",
    icon: Waves,
  },
  {
    slug: "srm-modelling",
    title: "Solid Rocket Motor Modelling",
    shortTitle: "SRM Modelling",
    summary:
      "Level-set burnback, internal ballistics, NASA CEA thermochemistry, pressure-coupled burn rate, and uncertainty propagation.",
    description:
      "Solid rocket motor modelling projects combine geometric burnback, chamber-pressure prediction, thrust modelling, sensitivity studies, and Monte Carlo uncertainty quantification.",
    methods: ["Level-set methods", "Internal ballistics", "NASA CEA automation", "Monte Carlo UQ"],
    questions: [
      "How do grain-geometry tolerances propagate into thrust histories?",
      "How can thermochemistry and burnback be coupled efficiently?",
      "Which parameters dominate pressure and thrust uncertainty?"
    ],
    keywords: ["SRM", "Burnback", "Internal ballistics", "NASA CEA", "UQ"],
    route: "/research/srm-modelling",
    icon: Rocket,
  },
  {
    slug: "propulsion-systems",
    title: "Propulsion Systems",
    shortTitle: "Propulsion",
    summary:
      "Application of combustion stability, diagnostics, and simulation workflows to aerospace propulsion and energy-conversion hardware.",
    description:
      "This cross-cutting theme connects gas turbines, combustors, rocket systems, and laboratory-scale research platforms through stability and operability metrics.",
    methods: ["System integration", "Combustor testing", "Data acquisition", "Performance analysis"],
    questions: [
      "How can laboratory measurements inform practical combustor design?",
      "Which diagnostics scale from model combustors to R&D hardware?",
      "How can operability maps support safer hydrogen deployment?"
    ],
    keywords: ["Propulsion", "Gas turbines", "Operability", "Aerospace R&D"],
    route: "/research",
    icon: Flame,
  },
];

export const nonDimensionalNumbers = [
  {
    name: "Reynolds number",
    symbol: "Re",
    equation: "Re = rho U L / mu",
    use: "Separates viscous and inertial transport scales in the main duct and cavity jets.",
  },
  {
    name: "Damkohler number",
    symbol: "Da",
    equation: "Da = tau_flow / tau_chem",
    use: "Compares flow residence time with chemical time scale for extinction and stabilization.",
  },
  {
    name: "Karlovitz number",
    symbol: "Ka",
    equation: "Ka = tau_flame / tau_eta",
    use: "Indicates flame interaction with small-scale turbulent eddies.",
  },
  {
    name: "Momentum flux ratio",
    symbol: "J",
    equation: "J = (rho_c U_c^2) / (rho_m U_m^2)",
    use: "Controls cavity jet penetration, recirculation, and mainstream-cavity exchange.",
  },
  {
    name: "Equivalence ratio",
    symbol: "phi",
    equation: "phi = (F/A)_actual / (F/A)_stoich",
    use: "Defines local mixture strength and lean or rich stability boundaries.",
  },
  {
    name: "Strouhal number",
    symbol: "St",
    equation: "St = f L / U",
    use: "Non-dimensionalizes oscillatory shear-layer and pressure-coupled dynamics.",
  },
  {
    name: "Scalar dissipation rate",
    symbol: "chi",
    equation: "chi = 2 D |grad Z|^2",
    use: "Quantifies molecular mixing intensity and extinction tendency in mixture-fraction space.",
  },
];

export const softwareStack = [
  "ANSYS Fluent",
  "CONVERGE CFD",
  "Cantera",
  "CHEMKIN",
  "NASA CEA",
  "Tecplot",
  "ParaView",
  "PyVista",
  "Python",
];
