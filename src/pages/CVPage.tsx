import { Download, Mail, Printer } from "lucide-react";
import { publications } from "../data/publications";
import { profile, profileLinks, researchAreas } from "../data/profile";
import { skillGroups } from "../data/skills";
import { teachingItems } from "../data/teaching";
import { timeline } from "../data/timeline";
import Container from "../components/layout/Container";
import PageHeader from "../components/layout/PageHeader";
import SEO from "../components/SEO";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";

function CVSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line pt-7 first:border-t-0 first:pt-0">
      <h2 className="font-serif text-2xl font-bold text-ink-950">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function CVPage() {
  const cvHref = `${import.meta.env.BASE_URL}Nikhil_Verma_CV.txt`;

  return (
    <>
      <SEO
        title="CV | Nikhil Verma"
        description="Academic CV for Nikhil Verma including research interests, education, publications, research experience, teaching, skills, and memberships."
      />
      <PageHeader
        eyebrow="Curriculum Vitae"
        title="Academic CV"
        description="A print-friendly academic CV page prepared for postdoctoral, faculty, collaboration, and R&D applications."
      />
      <main className="py-16">
        <Container className="max-w-5xl">
          <div className="no-print mb-8 flex flex-wrap gap-3">
            <Button href={cvHref} download icon={<Download className="h-4 w-4" aria-hidden="true" />}>Download CV</Button>
            <Button onClick={() => window.print()} variant="secondary" icon={<Printer className="h-4 w-4" aria-hidden="true" />}>Print CV</Button>
          </div>
          <article className="grid gap-8 rounded-lg border border-line bg-white p-7 shadow-card print:border-0 print:shadow-none">
            <header>
              <h1 className="font-serif text-4xl font-bold text-ink-950">{profile.name}</h1>
              <p className="mt-2 text-lg font-semibold text-copper-700">{profile.role}</p>
              <p className="mt-1 text-slate-700">{profile.department}, {profile.institute}</p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-700">
                <span>{profile.location}</span>
                <span>{profile.email}</span>
                {profileLinks.map((link) => (
                  <a key={link.label} href={link.href} className="font-semibold text-ink-900 underline-offset-4 hover:underline">
                    {link.label}
                  </a>
                ))}
              </div>
            </header>

            <CVSection title="Research Interests">
              <div className="flex flex-wrap gap-2">
                {researchAreas.map((area) => (
                  <Badge key={area} tone="cyan">{area}</Badge>
                ))}
              </div>
            </CVSection>

            <CVSection title="Education">
              <div className="grid gap-4">
                {timeline.map((entry) => (
                  <div key={entry.title} className="grid gap-2 md:grid-cols-[150px_1fr]">
                    <p className="font-semibold text-copper-700">{entry.year}</p>
                    <div>
                      <h3 className="font-semibold text-ink-950">{entry.title}</h3>
                      <p className="text-sm leading-6 text-slate-700">{entry.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CVSection>

            <CVSection title="Publications">
              <div className="grid gap-4">
                {publications.map((publication) => (
                  <div key={publication.id}>
                    <h3 className="font-semibold text-ink-950">{publication.title}</h3>
                    <p className="text-sm leading-6 text-slate-700">
                      {publication.authors}. {publication.venue}, {publication.year}. {publication.status}.
                    </p>
                  </div>
                ))}
              </div>
            </CVSection>

            <CVSection title="Research Experience">
              <p className="text-sm leading-7 text-slate-700">
                Doctoral research in hydrogen-enriched combustion, trapped vortex combustor stability, blowout dynamics, optical
                diagnostics, CFD/LES validation, and solid rocket motor modelling. Experience includes experimental facility operation,
                diagnostic integration, data reduction, signal processing, and computational automation.
              </p>
            </CVSection>

            <CVSection title="Teaching Experience">
              <div className="grid gap-3">
                {teachingItems.slice(0, 4).map((item) => (
                  <div key={item.title}>
                    <h3 className="font-semibold text-ink-950">{item.title}</h3>
                    <p className="text-sm leading-6 text-slate-700">{item.description}</p>
                  </div>
                ))}
              </div>
            </CVSection>

            <CVSection title="Technical Skills">
              <div className="grid gap-4 md:grid-cols-2">
                {skillGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="font-semibold text-ink-950">{group.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-700">{group.skills.join(", ")}</p>
                  </div>
                ))}
              </div>
            </CVSection>

            <CVSection title="Awards, Workshops, Memberships, and References">
              <div className="grid gap-3 text-sm leading-6 text-slate-700">
                <p>Awards and fellowships: placeholder for institute fellowships, travel grants, or research awards.</p>
                <p>Workshops: combustion diagnostics, CFD, chemical kinetics, propulsion, and uncertainty quantification.</p>
                <p>Professional memberships: placeholder for combustion, aerospace, and mechanical engineering societies.</p>
                <p>References available upon request.</p>
              </div>
            </CVSection>
          </article>
        </Container>
      </main>
    </>
  );
}
