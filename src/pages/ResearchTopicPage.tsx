import { useParams } from "react-router-dom";
import AnimatedSection from "../components/AnimatedSection";
import EquationBlock from "../components/EquationBlock";
import PlaceholderVisual from "../components/PlaceholderVisual";
import FlameSpeedComparison from "../components/charts/FlameSpeedComparison";
import PressureSpectrum from "../components/charts/PressureSpectrum";
import StabilityMap from "../components/charts/StabilityMap";
import Container from "../components/layout/Container";
import PageHeader from "../components/layout/PageHeader";
import SectionTitle from "../components/layout/SectionTitle";
import SEO from "../components/SEO";
import Badge from "../components/ui/Badge";
import Tabs from "../components/ui/Tabs";
import { researchThemes, softwareStack } from "../data/researchThemes";

function AcademicTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: Array<Array<string>>;
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-white shadow-card">
      <table className="min-w-full divide-y divide-line text-sm">
        <thead className="bg-ink-950 text-white">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 text-left font-semibold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row) => (
            <tr key={row.join("-")} className="bg-white">
              {row.map((cell) => (
                <td key={cell} className="px-4 py-3 leading-6 text-slate-700">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BulletGrid({ items }: { items: string[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <article key={item} className="rounded-lg border border-line bg-white p-5 shadow-card">
          <p className="text-sm leading-6 text-slate-700">{item}</p>
        </article>
      ))}
    </div>
  );
}

function TVCSchematic() {
  return (
    <figure className="rounded-lg border border-line bg-white p-5 shadow-card">
      <svg viewBox="0 0 720 360" role="img" aria-labelledby="tvc-title tvc-desc" className="h-auto w-full">
        <title id="tvc-title">Trapped vortex combustor schematic</title>
        <desc id="tvc-desc">Inline schematic showing main duct, cavity, cavity inlet, recirculation vortex, flame zone, and main flow arrow.</desc>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#c66a2e" />
          </marker>
        </defs>
        <rect x="40" y="70" width="640" height="110" rx="10" fill="#0b1f3f" />
        <rect x="260" y="180" width="220" height="110" rx="6" fill="#173966" />
        <rect x="322" y="250" width="58" height="55" rx="4" fill="#35c7f3" opacity="0.65" />
        <path d="M80 125 H620" stroke="#c66a2e" strokeWidth="10" markerEnd="url(#arrow)" />
        <path d="M310 238 C330 200, 410 198, 430 238 C410 278, 330 278, 310 238" fill="none" stroke="#7be7ff" strokeWidth="8" />
        <path d="M350 175 C372 144, 421 146, 445 177 C425 201, 375 205, 350 175" fill="#c66a2e" opacity="0.75" />
        <text x="78" y="105" fill="#fff" fontSize="18" fontFamily="Arial">Main duct</text>
        <text x="495" y="145" fill="#fff" fontSize="16" fontFamily="Arial">Main flow</text>
        <text x="300" y="318" fill="#0b1f3f" fontSize="17" fontFamily="Arial">Cavity inlet</text>
        <text x="275" y="272" fill="#fff" fontSize="17" fontFamily="Arial">Cavity</text>
        <text x="450" y="260" fill="#fff" fontSize="15" fontFamily="Arial">Recirculation vortex</text>
        <text x="370" y="155" fill="#fff" fontSize="15" fontFamily="Arial">Flame zone</text>
      </svg>
    </figure>
  );
}

function HydrogenCombustion() {
  const challenges = [
    "Hydrogen is attractive as a carbon-free fuel at the point of use, but its high diffusivity and high laminar burning velocity can alter flashback and flame-acoustic coupling behavior.",
    "Hydrogen addition to methane-air flames generally reduces ignition delay, increases extinction strain resistance, and extends lean flammability.",
    "NOx formation can increase because hydrogen-enriched flames may produce higher local temperatures and stronger radical pools, depending on equivalence ratio and residence time.",
    "In combustor design, hydrogen enrichment must be evaluated together with material compatibility, injector design, flashback arresting, and operating-envelope constraints.",
    "For LBO and RBO studies, hydrogen changes both chemistry and transport: stabilization improvements may arise from faster chemical response and stronger local reignition.",
    "The relevant physics can be interpreted through Damkohler number because hydrogen changes the chemical time scale while geometry and flow set the residence time.",
  ];

  return (
    <>
      <AnimatedSection className="py-16">
        <Container>
          <SectionTitle
            eyebrow="Hydrogen Combustion"
            title="Fuel chemistry, stability, and operability"
            description="Hydrogen enrichment modifies chemical kinetics, transport, flame speed, extinction limits, and practical combustor constraints."
          />
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.9fr]">
            <BulletGrid items={challenges} />
            <FlameSpeedComparison />
          </div>
        </Container>
      </AnimatedSection>
      <AnimatedSection className="bg-white py-16">
        <Container>
          <SectionTitle eyebrow="Combustion Implications" title="Methane-rich and hydrogen-enriched flame comparison" />
          <div className="mt-10">
            <AcademicTable
              columns={["Parameter", "Methane-rich flame", "Hydrogen-enriched flame", "Combustion implication"]}
              rows={[
                ["Laminar flame speed", "Lower", "Substantially higher", "Shorter chemical time and stronger flame propagation"],
                ["Flammability limit", "Narrower", "Wider", "Extended lean operation and altered safety envelope"],
                ["Ignition delay", "Longer", "Shorter", "Faster ignition and local reignition tendency"],
                ["Extinction strain rate", "Lower", "Higher", "Improved resistance to strained extinction"],
                ["Diffusivity", "Moderate", "High", "Preferential diffusion and flashback sensitivity"],
                ["Adiabatic flame temperature", "Moderate", "Can increase locally", "Potential NOx and material-temperature implications"],
                ["NOx tendency", "Lower in comparable lean states", "Potentially higher", "Requires residence-time and equivalence-ratio control"],
                ["Flashback risk", "Lower", "Higher", "Injector and boundary-layer design become critical"],
              ]}
            />
          </div>
        </Container>
      </AnimatedSection>
    </>
  );
}

function TrappedVortexCombustor() {
  const points = [
    "A trapped vortex combustor uses a cavity to anchor a recirculation zone that can retain hot products and radicals for flameholding.",
    "Cavity stabilization is useful because it increases effective residence time while isolating part of the flame from the high-speed mainstream.",
    "The mainstream-cavity interaction is controlled by cavity geometry, shear-layer entrainment, cavity jet momentum, and the local equivalence ratio.",
    "Momentum flux ratio J links cavity-jet strength to the mainflow and is a compact organizing parameter for stability maps.",
    "Lean and rich blowout limits identify operating conditions where chemistry, mixing, residence time, and heat loss no longer support stable heat release.",
    "Hydrogen enrichment can shift stability boundaries by increasing flame speed and radical-pool activity, but it also introduces flashback and NOx constraints.",
  ];

  return (
    <>
      <AnimatedSection className="py-16">
        <Container>
          <SectionTitle
            eyebrow="Trapped Vortex Combustor"
            title="Cavity recirculation, residence time, and flameholding"
            description="This page organizes the trapped vortex combustor as a coupled geometry-flow-chemistry system."
          />
          <div className="mt-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <BulletGrid items={points} />
            <TVCSchematic />
          </div>
        </Container>
      </AnimatedSection>
      <AnimatedSection className="bg-white py-16">
        <Container>
          <SectionTitle eyebrow="Geometry Parameters" title="Editable experimental geometry table" />
          <div className="mt-10">
            <AcademicTable
              columns={["Parameter", "Description", "Research relevance"]}
              rows={[
                ["Cavity length L", "Streamwise cavity dimension", "Sets residence volume and shear-layer length"],
                ["Cavity depth D", "Wall-normal cavity dimension", "Controls vortex structure and optical access"],
                ["L/D ratio", "Primary cavity aspect ratio", "Influences vortex trapping and flameholding"],
                ["Main duct height H", "Mainstream passage height", "Sets mainflow velocity and blockage effect"],
                ["Slot width", "Cavity injection width", "Controls jet momentum and mixing scale"],
                ["Mainstream velocity", "Bulk duct velocity", "Defines flow time and Reynolds number"],
                ["Cavity jet velocity", "Fuel-air or pilot jet velocity", "Defines momentum flux ratio J"],
                ["Fuel-air mixture", "CH4/H2/air composition", "Sets equivalence ratio and chemical time scale"],
                ["Optical access", "Quartz window and line-of-sight geometry", "Enables PLIF and chemiluminescence diagnostics"],
              ]}
            />
          </div>
        </Container>
      </AnimatedSection>
      <AnimatedSection className="py-16">
        <Container>
          <SectionTitle
            eyebrow="Stability Map"
            title="Momentum flux ratio versus lean blowout equivalence ratio"
            description="The chart uses editable illustrative data for H0, H10, H20, and H50 fuel blends. Replace values with measured research data as campaigns mature."
          />
          <div className="mt-10">
            <StabilityMap />
          </div>
        </Container>
      </AnimatedSection>
    </>
  );
}

function LeanBlowout() {
  const mechanisms = [
    "Lean blowout is the loss of globally sustainable heat release as the local mixture, residence time, heat loss, and flame stretch move the flame outside its stable envelope.",
    "Local extinction can occur where scalar dissipation rate and strain exceed the flame's ability to maintain radical production.",
    "Residence time reduction weakens recirculation-zone flameholding, especially when mainflow-cavity exchange increases without sufficient heat feedback.",
    "Intermittent reignition may occur through edge-flame propagation, hot product-gas recirculation, or autoignition pockets in favorable local mixtures.",
    "Chemiluminescence intermittency and dynamic pressure signatures can reveal progressive weakening before complete blowout.",
  ];

  const timeline = ["Stable flame", "Intermittent extinction", "Local reignition", "Global weakening", "Blowout"];

  return (
    <>
      <AnimatedSection className="py-16">
        <Container>
          <SectionTitle
            eyebrow="Lean Blowout"
            title="Extinction, reignition, and instability signatures"
            description="LBO is treated as a transient, spatially distributed process rather than a single scalar threshold."
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <BulletGrid items={mechanisms} />
            <div className="rounded-lg border border-line bg-white p-6 shadow-card">
              <h2 className="font-serif text-2xl font-bold text-ink-950">Process timeline</h2>
              <div className="mt-6 grid gap-3">
                {timeline.map((step, index) => (
                  <div key={step} className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-950 text-sm font-bold text-hydrogen-300">
                      {index + 1}
                    </span>
                    <span className="font-semibold text-slate-800">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </AnimatedSection>
      <AnimatedSection className="bg-white py-16">
        <Container>
          <SectionTitle
            eyebrow="Signal Processing"
            title="OH* intensity, pressure spectra, and Rayleigh coupling"
            description="Near blowout, time-resolved signals can reveal RMS growth, intermittent heat release, spectral peaks, and pressure-heat-release phasing."
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="grid gap-4">
              {[
                "OH* intensity time series for global and local heat-release surrogate tracking",
                "RMS fluctuation and intermittency metrics for precursor detection",
                "FFT/PSD and spectrogram analysis for time-localized spectral signatures",
                "Pressure-heat release coupling interpreted through the Rayleigh index concept",
              ].map((item) => (
                <article key={item} className="rounded-lg border border-line bg-paper p-5 shadow-card">
                  <p className="text-sm leading-6 text-slate-700">{item}</p>
                </article>
              ))}
              <EquationBlock
                title="Rayleigh index"
                equation="RI ∝ ∫ p'(t) q'(t) dt over one acoustic cycle"
                description="Positive pressure-heat-release phasing can feed acoustic oscillations; negative phasing tends to damp them."
              />
            </div>
            <PressureSpectrum />
          </div>
        </Container>
      </AnimatedSection>
    </>
  );
}

function OpticalDiagnostics() {
  const tabs = [
    {
      id: "plif",
      label: "OH PLIF",
      content: (
        <p className="text-sm leading-6 text-slate-700">
          Laser-induced fluorescence of OH provides a flame-front marker through planar laser-sheet excitation and ICCD imaging. Processing includes
          background subtraction, flat-field correction, shot-to-shot normalization, flame-front extraction, and intermittency-map construction.
        </p>
      ),
    },
    {
      id: "ohstar",
      label: "OH* Chemiluminescence",
      content: (
        <p className="text-sm leading-6 text-slate-700">
          OH* chemiluminescence near 308 nm is used as a line-of-sight heat-release-rate surrogate. High-speed imaging supports global and local
          intensity statistics, flame oscillation tracking, and blowout precursor analysis.
        </p>
      ),
    },
    {
      id: "pressure",
      label: "Dynamic Pressure",
      content: (
        <p className="text-sm leading-6 text-slate-700">
          Dynamic pressure measurements quantify combustion instability, acoustic response, FFT and PSD features, SPL trends, sensor installation
          effects, and sampling-frequency requirements.
        </p>
      ),
    },
    {
      id: "emissions",
      label: "Emissions",
      content: (
        <p className="text-sm leading-6 text-slate-700">
          CO, CO2, NOx, O2, and UBHC measurements support combustion-efficiency estimates and incomplete-combustion analysis near blowout.
        </p>
      ),
    },
    {
      id: "thermal",
      label: "Thermocouples",
      content: (
        <p className="text-sm leading-6 text-slate-700">
          Thermocouple measurements provide exit-temperature profiles, thermal non-uniformity estimates, time averaging, and boundary data for model validation.
        </p>
      ),
    },
  ];

  return (
    <>
      <AnimatedSection className="py-16">
        <Container>
          <SectionTitle
            eyebrow="Optical Diagnostics"
            title="Quantifying flame topology and heat-release dynamics"
            description="Diagnostic integration makes it possible to interpret flame stabilization through local structure and global signals."
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <PlaceholderVisual label="OH PLIF and Chemiluminescence Diagnostic Panel" variant="cyan" />
            <Tabs tabs={tabs} />
          </div>
        </Container>
      </AnimatedSection>
      <AnimatedSection className="bg-white py-16">
        <Container>
          <SectionTitle eyebrow="Diagnostic Matrix" title="Measurements and scientific use" />
          <div className="mt-10">
            <AcademicTable
              columns={["Diagnostic", "Quantity", "Temporal resolution", "Spatial resolution", "Scientific use"]}
              rows={[
                ["OH PLIF", "OH radical field", "Single-shot or phase-locked", "Planar", "Flame-front topology and local extinction"],
                ["OH* chemiluminescence", "Heat-release-rate surrogate", "High-speed", "Line-of-sight", "Intermittency and oscillation tracking"],
                ["Dynamic pressure", "p'(t)", "High bandwidth", "Point measurement", "Instability and spectral analysis"],
                ["Emissions", "CO, CO2, NOx, O2, UBHC", "Time averaged", "Sample-line integrated", "Efficiency and pollutant assessment"],
                ["Thermocouples", "Temperature", "Moderate", "Point or traverse", "Thermal profile and validation data"],
              ]}
            />
          </div>
        </Container>
      </AnimatedSection>
    </>
  );
}

function CfdLes() {
  return (
    <>
      <AnimatedSection className="py-16">
        <Container>
          <SectionTitle
            eyebrow="CFD and LES"
            title="Computational combustion and experimental validation"
            description="Computational work connects recirculation, heat release, turbulence-chemistry interaction, and diagnostics-derived validation quantities."
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <BulletGrid
              items={[
                "RANS is useful for screening, parametric studies, and mean-flow interpretation, while LES resolves unsteady coherent structures important to cavity-stabilized flames.",
                "Reacting-flow modelling requires deliberate selection between detailed chemistry, reduced chemistry, finite-rate closures, and flamelet models.",
                "Turbulence-chemistry interaction controls heat-release localization, scalar dissipation, flame stretch, and extinction behavior.",
                "Mesh sensitivity, time-step constraints, and boundary-condition uncertainty must be reported because they directly affect model credibility.",
                "Validation against experiments should compare not only temperature and pressure but also OH fields, heat-release patterns, spectra, and stability boundaries.",
              ]}
            />
            <PlaceholderVisual label="CFD Temperature Contour" caption="Placeholder for LES/RANS field visualization." />
          </div>
        </Container>
      </AnimatedSection>
      <AnimatedSection className="bg-white py-16">
        <Container>
          <SectionTitle eyebrow="Software Stack" title="Tools for computation and visualization" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {softwareStack.map((tool) => (
              <article key={tool} className="rounded-lg border border-line bg-paper p-5 shadow-card">
                <h2 className="font-serif text-xl font-bold text-ink-950">{tool}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  Used for reacting-flow setup, thermochemistry, post-processing, visualization, or automation.
                </p>
              </article>
            ))}
          </div>
        </Container>
      </AnimatedSection>
      <AnimatedSection className="py-16">
        <Container>
          <SectionTitle eyebrow="Workflow" title="CFD workflow and post-processing quantities" />
          <div className="mt-8 rounded-lg border border-line bg-white p-6 shadow-card">
            <div className="flex flex-wrap gap-3">
              {["Geometry", "Mesh", "Boundary Conditions", "Chemistry", "Solver", "Post-processing", "Validation"].map((step) => (
                <Badge key={step} tone="cyan">{step}</Badge>
              ))}
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[
              "Temperature",
              "OH mass fraction",
              "Heat release rate",
              "Mixture fraction",
              "Scalar dissipation rate",
              "Vorticity",
              "Q-criterion",
              "Pressure spectra",
              "LES quality index",
            ].map((quantity) => (
              <article key={quantity} className="rounded-lg border border-line bg-white p-4 text-sm font-semibold text-ink-950 shadow-sm">
                {quantity}
              </article>
            ))}
          </div>
        </Container>
      </AnimatedSection>
    </>
  );
}

function SrmModelling() {
  return (
    <>
      <AnimatedSection className="py-16">
        <Container>
          <SectionTitle
            eyebrow="Solid Rocket Motor Modelling"
            title="Burnback, internal ballistics, and uncertainty quantification"
            description="SRM modelling projects couple grain geometry, thermochemistry, pressure dynamics, and uncertainty propagation."
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <BulletGrid
              items={[
                "Level-set burnback represents the moving propellant surface as an implicit signed distance field.",
                "Internal ballistics couple burning area, chamber pressure, nozzle mass flow, and thrust generation.",
                "NASA CEA thermochemistry provides equilibrium properties for propellant-performance calculations.",
                "Pressure-coupled burn rate, erosive burning, and nozzle erosion can be incorporated as model extensions.",
                "Monte Carlo uncertainty quantification and sensitivity analysis identify dominant contributors to pressure and thrust variability.",
              ]}
            />
            <PlaceholderVisual label="SRM Burnback Evolution" variant="dark" />
          </div>
        </Container>
      </AnimatedSection>
      <AnimatedSection className="bg-white py-16">
        <Container>
          <SectionTitle eyebrow="Model Pipeline" title="From CAD geometry to uncertainty propagation" />
          <div className="mt-8 rounded-lg border border-line bg-paper p-6 shadow-card">
            <div className="flex flex-wrap gap-3">
              {[
                "CAD grain geometry",
                "Signed distance function",
                "Level-set propagation",
                "Burning area",
                "Chamber pressure",
                "Thrust",
                "Uncertainty propagation",
              ].map((step) => (
                <Badge key={step} tone="cyan">{step}</Badge>
              ))}
            </div>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <EquationBlock title="Pressure-coupled burn rate" equation="r_b = a P^n" />
            <EquationBlock title="Level-set burnback" equation="dphi/dt + r_b |grad phi| = 0" />
          </div>
        </Container>
      </AnimatedSection>
    </>
  );
}

const renderers: Record<string, () => JSX.Element> = {
  "hydrogen-combustion": HydrogenCombustion,
  "trapped-vortex-combustor": TrappedVortexCombustor,
  "lean-blowout": LeanBlowout,
  "optical-diagnostics": OpticalDiagnostics,
  "cfd-les": CfdLes,
  "srm-modelling": SrmModelling,
};

export default function ResearchTopicPage() {
  const { slug = "" } = useParams();
  const theme = researchThemes.find((item) => item.slug === slug);
  const Renderer = renderers[slug];

  if (!theme || !Renderer) {
    return (
      <>
        <SEO title="Research Theme Not Found | Nikhil Verma" description="The requested research theme could not be found." />
        <PageHeader eyebrow="Research" title="Research theme not found" description="Please return to the research overview and select an available theme." />
      </>
    );
  }

  return (
    <>
      <SEO title={`${theme.title} | Nikhil Verma`} description={theme.summary} />
      <PageHeader eyebrow="Research Theme" title={theme.title} description={theme.description} />
      <main>
        <Renderer />
      </main>
    </>
  );
}
