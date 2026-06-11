import { researchThemes } from "../../data/researchThemes";
import AnimatedSection from "../AnimatedSection";
import ResearchCard from "../cards/ResearchCard";
import Container from "../layout/Container";
import SectionTitle from "../layout/SectionTitle";

const highlightSlugs = [
  "hydrogen-combustion",
  "trapped-vortex-combustor",
  "lean-blowout",
  "optical-diagnostics",
  "cfd-les",
  "srm-modelling",
];

export default function ResearchHighlights() {
  const highlights = researchThemes.filter((theme) => highlightSlugs.includes(theme.slug));

  return (
    <AnimatedSection className="py-16">
      <Container>
        <SectionTitle
          eyebrow="Research Highlights"
          title="Combustion stability, diagnostics, and propulsion modelling"
          description="The research programme links experimental combustor operation, optical diagnostics, non-dimensional scaling, and computational modelling for advanced reacting-flow systems."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {highlights.map((theme) => (
            <ResearchCard key={theme.slug} theme={theme} />
          ))}
        </div>
      </Container>
    </AnimatedSection>
  );
}
