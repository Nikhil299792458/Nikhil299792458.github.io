import Container from "../components/layout/Container";
import PageHeader from "../components/layout/PageHeader";
import SEO from "../components/SEO";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { teachingItems } from "../data/teaching";

export default function TeachingPage() {
  return (
    <>
      <SEO
        title="Teaching and Mentoring | Nikhil Verma"
        description="Teaching assistantship, lab demonstrations, student mentoring, tutorials, lecture notes, and workshop material."
      />
      <PageHeader
        eyebrow="Teaching and Mentoring"
        title="Combustion, fluids, computation, and diagnostics education"
        description="Teaching resources and mentoring activities for combustion, thermodynamics, fluid mechanics, CFD, chemical kinetics, Python, diagnostics, and signal processing."
      />
      <main className="py-16">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {teachingItems.map((item) => (
              <article key={item.title} className="rounded-lg border border-line bg-white p-6 shadow-card">
                <Badge tone="cyan">{item.type}</Badge>
                <h2 className="mt-4 font-serif text-2xl font-bold text-ink-950">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-700">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.topics.map((topic) => (
                    <Badge key={topic}>{topic}</Badge>
                  ))}
                </div>
                <div className="mt-5">
                  <Button href="#" variant="secondary" size="sm">Resource Placeholder</Button>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </main>
    </>
  );
}
