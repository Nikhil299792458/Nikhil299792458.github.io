import { Download } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import SkillCard from "../components/cards/SkillCard";
import Container from "../components/layout/Container";
import PageHeader from "../components/layout/PageHeader";
import SectionTitle from "../components/layout/SectionTitle";
import SEO from "../components/SEO";
import Button from "../components/ui/Button";
import { profile } from "../data/profile";
import { skillGroups } from "../data/skills";
import { timeline } from "../data/timeline";

export default function AboutPage() {
  const cvHref = `${import.meta.env.BASE_URL}Nikhil_Verma_CV.txt`;

  return (
    <>
      <SEO
        title="About | Nikhil Verma"
        description="Academic biography, research motivation, thesis focus, and technical identity of Nikhil Verma."
      />
      <PageHeader
        eyebrow="About"
        title="Academic biography and research philosophy"
        description="A doctoral research profile centered on hydrogen-enriched combustion, trapped vortex combustors, diagnostics, and propulsion modelling."
      />
      <main>
        <AnimatedSection className="py-16">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-lg border border-line bg-white p-7 shadow-card">
                <SectionTitle eyebrow="Biography" title="Research profile" />
                <p className="mt-5 text-base leading-8 text-slate-700">{profile.biography}</p>
                <p className="mt-4 text-base leading-8 text-slate-700">{profile.motivation}</p>
                <div className="mt-7">
                  <Button href={cvHref} download icon={<Download className="h-4 w-4" aria-hidden="true" />}>
                    Downloadable CV
                  </Button>
                </div>
              </div>
              <div className="grid gap-5">
                <article className="rounded-lg border border-line bg-ink-950 p-6 text-white shadow-card">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-hydrogen-300">Current Thesis Focus</p>
                  <p className="mt-4 text-base leading-7 text-slate-200">{profile.thesisFocus}</p>
                </article>
                <article className="rounded-lg border border-line bg-white p-6 shadow-card">
                  <h2 className="font-serif text-2xl font-bold text-ink-950">Career interests</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-700">
                    Postdoctoral research, faculty-track opportunities, combustion diagnostics, hydrogen-energy R&D, aerospace propulsion,
                    and computational reacting-flow validation.
                  </p>
                </article>
                <article className="rounded-lg border border-line bg-white p-6 shadow-card">
                  <h2 className="font-serif text-2xl font-bold text-ink-950">Research philosophy</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-700">
                    The research approach treats experiments, simulations, and theory as mutually constraining instruments. Stability
                    limits are interpreted through flow residence time, chemical time scale, scalar dissipation, flame topology, and
                    uncertainty-aware diagnostics.
                  </p>
                </article>
              </div>
            </div>
          </Container>
        </AnimatedSection>

        <AnimatedSection className="bg-white py-16">
          <Container>
            <SectionTitle
              eyebrow="Education Timeline"
              title="Doctoral development and research milestones"
              description="Timeline entries are intentionally editable and can be expanded with exact years, advisors, awards, and publication milestones."
            />
            <div className="mt-10 grid gap-5">
              {timeline.map((entry) => (
                <article key={entry.title} className="grid gap-4 rounded-lg border border-line bg-paper p-5 shadow-card md:grid-cols-[180px_1fr]">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-copper-700">{entry.year}</p>
                  </div>
                  <div>
                    <h2 className="font-serif text-xl font-bold text-ink-950">{entry.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-700">{entry.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </AnimatedSection>

        <AnimatedSection className="py-16">
          <Container>
            <SectionTitle
              eyebrow="Technical Identity"
              title="Research capabilities"
              description="The technical profile spans laboratory testing, optical diagnostics, computational combustion, signal processing, and propulsion modelling."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {skillGroups.map((group) => (
                <SkillCard key={group.title} title={group.title} skills={group.skills} />
              ))}
            </div>
          </Container>
        </AnimatedSection>
      </main>
    </>
  );
}
