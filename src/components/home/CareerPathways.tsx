import { Cpu, Flame, Microscope, Plane, Rocket, Wind } from "lucide-react";
import AnimatedSection from "../AnimatedSection";
import Container from "../layout/Container";
import SectionTitle from "../layout/SectionTitle";

const pathways = [
  { title: "Hydrogen Energy", icon: Flame, text: "Low-carbon fuel blending, operability, emissions, and energy-conversion stability." },
  { title: "Gas Turbine Combustors", icon: Wind, text: "Flameholding, lean operation, thermoacoustic signatures, and combustor durability." },
  { title: "Propulsion Systems", icon: Rocket, text: "Rocket motors, internal ballistics, performance modelling, and uncertainty quantification." },
  { title: "Computational Combustion", icon: Cpu, text: "CFD/LES, finite-rate chemistry, flamelet modelling, and validation workflows." },
  { title: "Experimental Diagnostics", icon: Microscope, text: "OH PLIF, OH* chemiluminescence, pressure spectra, and emissions characterization." },
  { title: "Aerospace R&D", icon: Plane, text: "Research translation for laboratory combustors, propulsion hardware, and advanced testing." },
];

export default function CareerPathways() {
  return (
    <AnimatedSection className="py-16">
      <Container>
        <SectionTitle
          eyebrow="Research Pathways"
          title="Applications across energy, aerospace, and R&D"
          description="The portfolio is structured to support postdoctoral applications, faculty searches, industrial R&D collaboration, and technical publication review."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pathways.map((pathway) => {
            const Icon = pathway.icon;
            return (
              <article key={pathway.title} className="rounded-lg border border-line bg-white p-6 shadow-card">
                <Icon className="h-7 w-7 text-copper-600" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-xl font-bold text-ink-950">{pathway.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-700">{pathway.text}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </AnimatedSection>
  );
}
