import { profile } from "../../data/profile";
import AnimatedSection from "../AnimatedSection";
import Container from "../layout/Container";
import PlaceholderVisual from "../PlaceholderVisual";
import Button from "../ui/Button";

export default function ResearchMessage() {
  return (
    <AnimatedSection className="bg-ink-950 py-16 text-white">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <PlaceholderVisual
            label="Research Portrait Placeholder"
            caption="Academic portrait panel for laboratory, combustor, or formal profile imagery."
            variant="cyan"
          />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-hydrogen-300">Research Statement</p>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Connecting flame physics to combustor operability</h2>
            <p className="mt-5 text-lg leading-8 text-slate-200">{profile.researchStatement}</p>
            <p className="mt-4 text-base leading-7 text-slate-300">
              The work emphasizes experimentally grounded interpretation: non-dimensional stability maps, synchronized diagnostics,
              optical-flame topology, pressure spectra, and computational validation are treated as complementary views of the same
              reacting-flow system.
            </p>
            <div className="mt-7">
              <Button href="#/about" variant="primary">
                Read Academic Biography
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </AnimatedSection>
  );
}
