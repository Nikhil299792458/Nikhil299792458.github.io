import { ArrowRight } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import EquationBlock from "../components/EquationBlock";
import ResearchCard from "../components/cards/ResearchCard";
import DamkohlerTrend from "../components/charts/DamkohlerTrend";
import Container from "../components/layout/Container";
import PageHeader from "../components/layout/PageHeader";
import SectionTitle from "../components/layout/SectionTitle";
import SEO from "../components/SEO";
import Badge from "../components/ui/Badge";
import { nonDimensionalNumbers, researchThemes } from "../data/researchThemes";

const researchQuestions = [
  "How do hydrogen enrichment, cavity residence time, and radical chemistry jointly modify lean and rich blowout boundaries?",
  "Which optical and pressure signatures provide reliable precursors for local extinction and global blowout?",
  "How can CFD/LES quantities such as heat release, scalar dissipation, vorticity, and OH fields be validated against diagnostics?",
  "What non-dimensional groups best collapse operating maps across fuel blend, momentum ratio, and combustor geometry?",
];

const methods = [
  "Controlled methane-hydrogen experiments in a trapped vortex combustor",
  "OH PLIF and OH* chemiluminescence for flame-front and heat-release surrogate analysis",
  "Dynamic pressure spectra, emissions, and temperature measurements",
  "Cantera kinetics, CFD/LES, finite-rate chemistry, and flamelet modelling",
  "Level-set burnback, NASA CEA thermochemistry, and Monte Carlo uncertainty quantification",
];

export default function ResearchOverviewPage() {
  return (
    <>
      <SEO
        title="Research Overview | Nikhil Verma"
        description="Research overview for hydrogen combustion, trapped vortex combustors, blowout dynamics, optical diagnostics, CFD/LES, and SRM modelling."
      />
      <PageHeader
        eyebrow="Research Overview"
        title="Hydrogen-enriched flame stabilization and reacting-flow physics"
        description="A rigorous research map connecting flame chemistry, turbulent transport, cavity recirculation, optical diagnostics, and computational combustion."
      />
      <main>
        <AnimatedSection className="py-16">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr]">
              <div>
                <SectionTitle eyebrow="Research Map" title="From chemical time scales to combustor operability" />
                <p className="mt-5 text-base leading-8 text-slate-700">
                  The central research problem is to understand how hydrogen-enriched flames stabilize, weaken, reignite, and finally
                  blow out in cavity-stabilized turbulent flows. The research map spans fuel chemistry, mainflow-cavity interaction,
                  optical diagnostics, signal processing, and CFD/LES validation.
                </p>
                <div className="mt-6 grid gap-3">
                  {researchQuestions.map((question) => (
                    <div key={question} className="flex gap-3 rounded-lg border border-line bg-white p-4 shadow-sm">
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-copper-600" aria-hidden="true" />
                      <p className="text-sm leading-6 text-slate-700">{question}</p>
                    </div>
                  ))}
                </div>
              </div>
              <DamkohlerTrend />
            </div>
          </Container>
        </AnimatedSection>

        <AnimatedSection className="bg-white py-16">
          <Container>
            <SectionTitle
              eyebrow="Methods"
              title="Experimental and computational method stack"
              description="The method stack is designed for traceable measurements, reproducible computation, and physics-based interpretation."
            />
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {methods.map((method) => (
                <article key={method} className="rounded-lg border border-line bg-paper p-5 shadow-card">
                  <p className="text-sm leading-6 text-slate-700">{method}</p>
                </article>
              ))}
            </div>
          </Container>
        </AnimatedSection>

        <AnimatedSection className="py-16">
          <Container>
            <SectionTitle
              eyebrow="Non-dimensional Scaling"
              title="Governing parameters and equation blocks"
              description="These quantities organize combustor operating points, stability boundaries, turbulent-flame interaction, and model validation."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {nonDimensionalNumbers.map((item) => (
                <article key={item.name} className="rounded-lg border border-line bg-white p-5 shadow-card">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-serif text-xl font-bold text-ink-950">{item.name}</h2>
                    <Badge tone="cyan">{item.symbol}</Badge>
                  </div>
                  <p className="mt-3 rounded-md bg-ink-950 px-3 py-2 font-mono text-sm text-hydrogen-300">{item.equation}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-700">{item.use}</p>
                </article>
              ))}
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <EquationBlock title="Momentum flux ratio" equation="J = (rho_c U_c^2) / (rho_m U_m^2)" />
              <EquationBlock title="Damkohler number" equation="Da = tau_flow / tau_chem" />
              <EquationBlock title="Flow time scale" equation="tau_flow ≈ L_c / U_c" />
              <EquationBlock title="Chemical time scale" equation="tau_chem ≈ delta_L / S_L" />
              <EquationBlock title="Equivalence ratio" equation="phi = (F/A)_actual / (F/A)_stoich" />
            </div>
          </Container>
        </AnimatedSection>

        <AnimatedSection className="bg-white py-16">
          <Container>
            <SectionTitle eyebrow="Research Themes" title="Detailed theme pages" />
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {researchThemes.slice(0, 6).map((theme) => (
                <ResearchCard key={theme.slug} theme={theme} />
              ))}
            </div>
          </Container>
        </AnimatedSection>
      </main>
    </>
  );
}
