import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "tvc-stability-map",
    title: "Hydrogen-enriched TVC stability map",
    category: "Experiment",
    summary:
      "Operating-envelope mapping for methane-hydrogen flames in a trapped vortex combustor.",
    objective:
      "Quantify lean and rich blowout boundaries as functions of momentum flux ratio, cavity equivalence ratio, and hydrogen fraction.",
    methods: ["Parametric facility testing", "Mass-flow calibration", "LBO/RBO detection", "Uncertainty bands"],
    tools: ["LabVIEW", "Python", "Mass flow controllers", "Pressure sensors"],
    inputData: ["Fuel-air flow rates", "Hydrogen fraction", "Cavity jet velocity", "Mainstream velocity"],
    outputData: ["Stability boundary", "Blowout equivalence ratio", "Operating maps"],
    keyResults: ["Editable illustrative data structure", "Hydrogen enrichment shifts the representative LBO boundary lower"],
    figureLabel: "TVC Stability Map Placeholder",
    repository: "https://github.com/",
    relatedPublication: "Hydrogen-enriched flame stabilization in a trapped vortex combustor",
  },
  {
    id: "plif-processing",
    title: "OH PLIF flame-front analysis",
    category: "Diagnostics",
    summary:
      "Image-processing workflow for OH PLIF correction, segmentation, topology, and intermittency maps.",
    objective:
      "Convert raw OH PLIF frames into quantitative flame-front and extinction descriptors.",
    methods: ["Background subtraction", "Flat-field correction", "Thresholding", "Connected-component analysis"],
    tools: ["Python", "OpenCV", "NumPy", "Matplotlib"],
    inputData: ["ICCD frames", "Laser-sheet correction", "Background images"],
    outputData: ["Flame-front coordinates", "Intermittency fields", "Topology metrics"],
    keyResults: ["Repeatable processing pipeline", "Frame-resolved flame topology near blowout"],
    figureLabel: "OH PLIF Image Placeholder",
    repository: "https://github.com/",
    relatedPublication: "OH PLIF investigation of flame topology near blowout",
  },
  {
    id: "ohstar-detection",
    title: "OH* chemiluminescence blowout detection",
    category: "Diagnostics",
    summary:
      "High-speed chemiluminescence analysis for heat-release intermittency and precursor detection.",
    objective:
      "Identify statistical signatures of weakening heat release prior to global blowout.",
    methods: ["ROI intensity extraction", "RMS fluctuation", "Threshold intermittency", "Spectral analysis"],
    tools: ["High-speed camera", "Bandpass filter", "Python", "SciPy"],
    inputData: ["OH* image sequences", "Exposure metadata", "Flow conditions"],
    outputData: ["Global intensity", "Local intermittency", "Blowout markers"],
    keyResults: ["Intermittency measure for near-LBO states", "Integrated optical-pressure analysis ready"],
    figureLabel: "Chemiluminescence Snapshot",
    repository: "https://github.com/",
    relatedPublication: "Lean blowout and reignition dynamics in cavity-stabilized methane-hydrogen flames",
  },
  {
    id: "pressure-spectral-analysis",
    title: "Dynamic pressure spectral analysis",
    category: "Diagnostics",
    summary:
      "Pressure time-series processing for FFT, PSD, spectrograms, and instability-mode tracking.",
    objective:
      "Analyze combustion pressure signatures and pressure-heat-release coupling near instability and blowout.",
    methods: ["FFT", "Welch PSD", "Spectrogram", "Cross-correlation"],
    tools: ["DAQ", "Piezoelectric pressure sensors", "SciPy", "Recharts"],
    inputData: ["Pressure voltage traces", "Calibration factors", "Sampling frequency"],
    outputData: ["PSD peaks", "RMS pressure", "Mode evolution"],
    keyResults: ["Reusable signal-processing scripts", "Representative pressure spectrum chart"],
    figureLabel: "Pressure Spectrum Placeholder",
    repository: "https://github.com/",
  },
  {
    id: "cantera-flame-speed",
    title: "Cantera CH4/H2 flame-speed calculator",
    category: "Code",
    summary:
      "Combustion-kinetics tool for laminar burning velocity trends under methane-hydrogen blending.",
    objective:
      "Compute representative laminar flame speed, adiabatic flame temperature, and radical trends for fuel blends.",
    methods: ["1D freely propagating flames", "Mechanism selection", "Parametric sweeps"],
    tools: ["Cantera", "Python", "YAML mechanisms"],
    inputData: ["Fuel composition", "Equivalence ratio", "Temperature", "Pressure"],
    outputData: ["Burning velocity", "Temperature", "Species profiles"],
    keyResults: ["Editable chart data for academic communication", "Kinetics-ready workflow"],
    figureLabel: "Cantera Flame Speed Plot",
    repository: "https://github.com/",
  },
  {
    id: "cfd-automation",
    title: "CFD automation for reacting-flow simulations",
    category: "CFD",
    summary:
      "Automation scripts for case setup, solver monitoring, and post-processing of reacting-flow simulations.",
    objective:
      "Reduce manual effort in repeated CFD studies while preserving reproducible boundary conditions and chemistry settings.",
    methods: ["Template generation", "Batch execution", "Residual monitoring", "Field extraction"],
    tools: ["ANSYS Fluent", "CONVERGE CFD", "Python", "ParaView"],
    inputData: ["Mesh", "Boundary conditions", "Chemistry mechanism"],
    outputData: ["Temperature fields", "OH fields", "Pressure spectra", "Validation plots"],
    keyResults: ["Modular case-management scripts", "Consistent post-processing outputs"],
    figureLabel: "CFD Temperature Contour",
    repository: "https://github.com/",
  },
  {
    id: "srm-levelset",
    title: "Solid rocket motor level-set burnback solver",
    category: "Propulsion",
    summary:
      "Level-set based geometric burnback and internal-ballistics coupling for solid rocket motors.",
    objective:
      "Predict burning area, chamber pressure, and thrust evolution for complex grain geometries.",
    methods: ["Signed distance fields", "Level-set propagation", "Pressure-coupled burn rate"],
    tools: ["Python", "NumPy", "NASA CEA"],
    inputData: ["Grain geometry", "Propellant coefficients", "Nozzle geometry"],
    outputData: ["Burning area", "Pressure history", "Thrust curve"],
    keyResults: ["Flexible grain-model representation", "UQ-ready internal ballistics"],
    figureLabel: "SRM Burnback Evolution",
    repository: "https://github.com/",
  },
  {
    id: "cea-automation",
    title: "NASA CEA thermochemistry automation",
    category: "Propulsion",
    summary:
      "Wrapper utilities for equilibrium thermochemistry and propulsion performance estimates.",
    objective:
      "Automate propellant thermochemistry evaluation for repeated rocket-performance studies.",
    methods: ["Input-file generation", "Output parsing", "Parameter sweeps"],
    tools: ["NASA CEA", "Python", "Pandas"],
    inputData: ["Propellant composition", "Chamber pressure", "Expansion ratio"],
    outputData: ["Characteristic velocity", "Molecular weight", "Temperature", "Gamma"],
    keyResults: ["Reproducible CEA post-processing", "Integrated SRM solver coupling"],
    figureLabel: "CEA Thermochemistry Placeholder",
    repository: "https://github.com/",
  },
  {
    id: "srm-uq",
    title: "Monte Carlo UQ framework for SRM",
    category: "Code",
    summary:
      "Uncertainty propagation framework for solid rocket motor pressure and thrust predictions.",
    objective:
      "Assess sensitivity of motor performance to burn-rate coefficients, geometry, and thermochemical properties.",
    methods: ["Monte Carlo sampling", "Sobol-style screening", "Distribution fitting"],
    tools: ["Python", "SciPy", "Pandas"],
    inputData: ["Parameter distributions", "Solver configuration", "Operating envelope"],
    outputData: ["Confidence intervals", "Sensitivity ranking", "Probabilistic thrust curves"],
    keyResults: ["Performance uncertainty bands", "Parameter-importance ranking"],
    figureLabel: "UQ Distribution Placeholder",
    repository: "https://github.com/",
  },
  {
    id: "labview-daq",
    title: "LabVIEW-based combustion data acquisition",
    category: "Systems",
    summary:
      "DAQ interface for synchronized flow, pressure, temperature, and optical trigger metadata.",
    objective:
      "Improve repeatability and metadata quality for combustor operating-condition acquisition.",
    methods: ["Instrument control", "Trigger synchronization", "Safety-state logging"],
    tools: ["LabVIEW", "NI DAQ", "Mass flow controllers"],
    inputData: ["Sensor voltages", "Flow commands", "Trigger channels"],
    outputData: ["Timestamped data files", "Operating metadata", "Run log"],
    keyResults: ["Experiment-ready acquisition interface", "Structured run metadata"],
    figureLabel: "DAQ Interface Placeholder",
    repository: "https://github.com/",
  },
  {
    id: "vendor-management",
    title: "Vendor management system for laboratory procurement",
    category: "Systems",
    summary:
      "Structured procurement tracker for laboratory hardware, diagnostics, and consumables.",
    objective:
      "Support transparent equipment procurement, quotation comparison, and laboratory record keeping.",
    methods: ["Database schema", "Status tracking", "Vendor comparison"],
    tools: ["React", "TypeScript", "Static data"],
    inputData: ["Vendor details", "Quotations", "Purchase status"],
    outputData: ["Procurement dashboard", "Comparison tables", "Audit-ready records"],
    keyResults: ["Operational support for research infrastructure", "Reusable lab-management pattern"],
    figureLabel: "Procurement System Placeholder",
    repository: "https://github.com/",
  },
];
