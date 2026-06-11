import AnimatedSection from "../components/AnimatedSection";
import PlaceholderVisual from "../components/PlaceholderVisual";
import Container from "../components/layout/Container";
import PageHeader from "../components/layout/PageHeader";
import SectionTitle from "../components/layout/SectionTitle";
import SEO from "../components/SEO";
import Badge from "../components/ui/Badge";
import { experimentalWorkflow, experimentSubsystems } from "../data/experiments";

export default function ExperimentsPage() {
  return (
    <>
      <SEO
        title="Experimental Facilities | Nikhil Verma"
        description="Academic facility description for trapped vortex combustor testing, fuel and air supply, diagnostics, calibration, and experimental workflow."
      />
      <PageHeader
        eyebrow="Experimental Facilities"
        title="Trapped vortex combustor facility and diagnostic infrastructure"
        description="A structured facility page for combustion experiments, optical access, flow control, safety, calibration, and uncertainty-aware operating matrix design."
      />
      <main>
        <AnimatedSection className="py-16">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
              <div>
                <SectionTitle eyebrow="Facility Description" title="Combustion testing and diagnostic integration" />
                <p className="mt-5 text-base leading-8 text-slate-700">
                  The facility is organized around a cavity-stabilized combustor with controlled methane, hydrogen, and air delivery.
                  It supports operating-condition sweeps across equivalence ratio, momentum flux ratio, and fuel blend while maintaining
                  optical access for OH PLIF, OH* chemiluminescence, pressure sensing, emissions, and thermal measurements.
                </p>
                <p className="mt-4 text-base leading-8 text-slate-700">
                  Experimental matrix design emphasizes repeatability, calibrated flow rates, safe hydrogen operation, diagnostic synchronization,
                  and traceable metadata for publication-quality stability maps.
                </p>
              </div>
              <PlaceholderVisual label="Trapped Vortex Combustor Facility Placeholder" caption="Experimental setup, optical access, and diagnostic alignment." />
            </div>
          </Container>
        </AnimatedSection>
        <AnimatedSection className="bg-white py-16">
          <Container>
            <SectionTitle eyebrow="Subsystems" title="Facility subsystem table" />
            <div className="mt-10 overflow-x-auto rounded-lg border border-line shadow-card">
              <table className="min-w-full divide-y divide-line bg-white text-sm">
                <thead className="bg-ink-950 text-white">
                  <tr>
                    {["Subsystem", "Components", "Purpose", "Notes"].map((header) => (
                      <th key={header} scope="col" className="px-4 py-3 text-left font-semibold">{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {experimentSubsystems.map((item) => (
                    <tr key={item.subsystem}>
                      <td className="px-4 py-3 font-semibold text-ink-950">{item.subsystem}</td>
                      <td className="px-4 py-3 text-slate-700">{item.components}</td>
                      <td className="px-4 py-3 text-slate-700">{item.purpose}</td>
                      <td className="px-4 py-3 text-slate-700">{item.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Container>
        </AnimatedSection>
        <AnimatedSection className="py-16">
          <Container>
            <SectionTitle eyebrow="Workflow" title="Experimental campaign workflow" />
            <div className="mt-8 flex flex-wrap gap-3">
              {experimentalWorkflow.map((step) => (
                <Badge key={step} tone="cyan">{step}</Badge>
              ))}
            </div>
          </Container>
        </AnimatedSection>
      </main>
    </>
  );
}
