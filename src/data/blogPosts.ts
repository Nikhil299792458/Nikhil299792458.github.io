import type { BlogPost } from "./types";

export const blogPosts: BlogPost[] = [
  {
    slug: "damkohler-number-practical-combustors",
    title: "Understanding Damkohler number in practical combustors",
    date: "2026-03-12",
    tags: ["Combustion", "Scaling", "TVC"],
    summary:
      "A research note on interpreting flow and chemical time scales in stabilized turbulent flames.",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Why the ratio matters",
        body: [
          "The Damkohler number compares the residence time available to the chemical time needed for heat release. In a practical combustor, the quantity is never a single universal value; it varies across recirculation zones, shear layers, and strained flame-front regions.",
          "Near lean blowout, a local decrease in residence time or an increase in chemical time can move portions of the flame toward extinction even when the global equivalence ratio appears only modestly lean.",
        ],
      },
      {
        heading: "How hydrogen changes the interpretation",
        body: [
          "Hydrogen enrichment generally reduces the effective chemical time through faster radical production and higher laminar burning velocity. This can increase the apparent Damkohler number in regions where transport and mixing remain comparable.",
          "The stabilizing effect must still be weighed against flashback risk, NOx formation, and altered heat-release coupling.",
        ],
      },
    ],
  },
  {
    slug: "hydrogen-addition-methane-air-flames",
    title: "How hydrogen addition affects methane-air flames",
    date: "2026-02-08",
    tags: ["Hydrogen", "Kinetics", "Flame Speed"],
    summary:
      "A concise discussion of flame speed, ignition delay, flammability, diffusivity, and emissions implications.",
    readingTime: "8 min read",
    sections: [
      {
        heading: "Kinetic acceleration",
        body: [
          "Hydrogen addition increases the availability of H and OH radicals, accelerates chain-branching pathways, and raises laminar burning velocity. These effects can broaden lean operability for combustors that are limited by chemical time scales.",
          "The same properties can create design challenges, especially when high diffusivity and flame speed increase flashback susceptibility.",
        ],
      },
      {
        heading: "Combustor-level consequences",
        body: [
          "In cavity-stabilized systems, hydrogen enrichment can strengthen local reignition and improve resistance to global blowout. The final stability response depends on mixing, cavity residence time, heat loss, and strain.",
        ],
      },
    ],
  },
  {
    slug: "momentum-flux-ratio-tvc",
    title: "Momentum flux ratio in trapped vortex combustors",
    date: "2026-01-21",
    tags: ["TVC", "Fluid Mechanics", "Non-dimensional Numbers"],
    summary:
      "Interpreting mainstream-cavity interaction through the momentum flux ratio J.",
    readingTime: "6 min read",
    sections: [
      {
        heading: "Physical meaning of J",
        body: [
          "The momentum flux ratio compares the cavity jet momentum to the mainstream momentum. It influences jet penetration, shear-layer entrainment, recirculation strength, and the exchange of products and reactants between the cavity and main duct.",
          "A low value can under-energize the cavity recirculation, while an excessively high value can disturb the trapped vortex and reduce the effective flameholding benefit.",
        ],
      },
      {
        heading: "Use in stability maps",
        body: [
          "Plotting lean blowout equivalence ratio against J offers a compact way to compare geometry, velocity ratio, and fuel blending effects. Such maps are especially useful for experimental planning and model validation.",
        ],
      },
    ],
  },
  {
    slug: "oh-plif-versus-ohstar",
    title: "OH PLIF versus OH* chemiluminescence",
    date: "2025-12-03",
    tags: ["Diagnostics", "PLIF", "Chemiluminescence"],
    summary:
      "A diagnostic comparison between planar OH radical imaging and line-of-sight heat-release surrogate measurements.",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Complementary observables",
        body: [
          "OH PLIF provides spatially resolved information about the OH radical field and can be used as a flame-front marker. OH* chemiluminescence is line-of-sight integrated and often treated as a heat-release-rate surrogate.",
          "For blowout studies, PLIF is powerful for topology and local extinction, while chemiluminescence is valuable for time-resolved intermittency and global heat-release tracking.",
        ],
      },
    ],
  },
  {
    slug: "fft-psd-combustion-pressure",
    title: "FFT and PSD analysis of combustion pressure signals",
    date: "2025-11-15",
    tags: ["Signal Processing", "Pressure", "Instability"],
    summary:
      "A practical note on spectral analysis of pressure fluctuations in reacting-flow experiments.",
    readingTime: "9 min read",
    sections: [
      {
        heading: "From voltage to spectra",
        body: [
          "Pressure traces should be calibrated, detrended, windowed, and checked for sampling adequacy before interpreting spectral peaks. Welch PSD estimates are often more stable than a single FFT for noisy experimental records.",
          "Near instability, coherent peaks can indicate acoustic or hydrodynamic coupling. Near blowout, broadband fluctuation growth and intermittency can be equally important.",
        ],
      },
    ],
  },
  {
    slug: "cantera-ch4-h2-flame-speed",
    title: "Cantera tutorial for CH4/H2 laminar flame speed",
    date: "2025-10-04",
    tags: ["Cantera", "Hydrogen", "Python"],
    summary:
      "Setting up representative one-dimensional premixed flames for methane-hydrogen blends.",
    readingTime: "10 min read",
    sections: [
      {
        heading: "Sweep design",
        body: [
          "A useful sweep varies hydrogen fraction, equivalence ratio, pressure, and inlet temperature while keeping mechanism selection explicit. Mesh refinement settings should be reported because flame speed can be sensitive to resolution.",
        ],
      },
    ],
  },
  {
    slug: "level-set-srm-burnback",
    title: "Level-set method for solid rocket motor burnback",
    date: "2025-09-22",
    tags: ["SRM", "Level-set", "Propulsion"],
    summary:
      "Using signed distance fields to propagate burning surfaces in solid rocket motor grain geometries.",
    readingTime: "8 min read",
    sections: [
      {
        heading: "Geometric propagation",
        body: [
          "The level-set equation evolves an implicit surface according to local burn rate. The method is attractive for complex grain geometries because topology changes can be handled without explicit surface remeshing.",
        ],
      },
    ],
  },
  {
    slug: "rayleigh-criterion-combustion-instability",
    title: "Introduction to Rayleigh criterion in combustion instability",
    date: "2025-08-30",
    tags: ["Instability", "Rayleigh Index", "Pressure"],
    summary:
      "A compact explanation of pressure and heat-release phasing in combustion instability.",
    readingTime: "6 min read",
    sections: [
      {
        heading: "Pressure-heat-release coupling",
        body: [
          "Combustion oscillations can grow when heat release is sufficiently in phase with pressure fluctuations over an acoustic cycle. The Rayleigh index provides a useful diagnostic measure of that coupling.",
        ],
      },
    ],
  },
];
