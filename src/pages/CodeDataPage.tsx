import { repositories } from "../data/repositories";
import Container from "../components/layout/Container";
import PageHeader from "../components/layout/PageHeader";
import SEO from "../components/SEO";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";

export default function CodeDataPage() {
  return (
    <>
      <SEO
        title="Code and Data | Nikhil Verma"
        description="Repository cards for combustion analysis, PLIF processing, chemiluminescence, Cantera, CFD post-processing, SRM burnback, CEA, and uncertainty quantification."
      />
      <PageHeader
        eyebrow="Code and Data"
        title="Reusable computational tools and research data structures"
        description="Static repository cards provide editable metadata for algorithms, installation commands, examples, documentation, and licensing."
      />
      <main className="py-16">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            {repositories.map((repo) => (
              <article key={repo.name} className="rounded-lg border border-line bg-white p-6 shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-mono text-xl font-bold text-ink-950">{repo.name}</h2>
                  <Badge tone="cyan">{repo.language}</Badge>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-700">{repo.description}</p>
                <p className="mt-4 text-sm leading-6 text-slate-700">
                  <span className="font-semibold text-ink-950">Scientific purpose:</span> {repo.purpose}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {repo.algorithms.map((algorithm) => (
                    <Badge key={algorithm}>{algorithm}</Badge>
                  ))}
                </div>
                <div className="mt-5 grid gap-3">
                  <code className="rounded-md bg-ink-950 px-3 py-2 text-sm text-hydrogen-300">{repo.install}</code>
                  <code className="rounded-md bg-ink-950 px-3 py-2 text-sm text-hydrogen-300">{repo.example}</code>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button href={repo.github} external variant="secondary" size="sm">GitHub</Button>
                  <Button href={repo.docs} variant="secondary" size="sm">Documentation</Button>
                  <Badge>{repo.license}</Badge>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </main>
    </>
  );
}
