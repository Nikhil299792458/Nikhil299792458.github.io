import { useState } from "react";
import ProjectCard from "../components/cards/ProjectCard";
import Container from "../components/layout/Container";
import PageHeader from "../components/layout/PageHeader";
import SEO from "../components/SEO";
import FilterPills from "../components/ui/FilterPills";
import SearchBox from "../components/ui/SearchBox";
import { projects } from "../data/projects";

export default function ProjectsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", "Experiment", "CFD", "Code", "Propulsion", "Diagnostics", "Systems"];

  const filtered = projects.filter((project) => {
    const haystack = `${project.title} ${project.summary} ${project.tools.join(" ")} ${project.methods.join(" ")}`.toLowerCase();
    return (category === "All" || project.category === category) && haystack.includes(query.toLowerCase());
  });

  return (
    <>
      <SEO title="Projects | Nikhil Verma" description="Research project portfolio for experiments, CFD, code, propulsion, diagnostics, and laboratory systems." />
      <PageHeader
        eyebrow="Projects"
        title="Research projects and technical systems"
        description="Project cards include scientific objectives, methods, tools, input data, output data, key results, repository links, and related publication placeholders."
      />
      <main className="py-16">
        <Container>
          <div className="rounded-lg border border-line bg-white p-5 shadow-card">
            <div className="grid gap-5 lg:grid-cols-[1fr_2fr]">
              <SearchBox value={query} onChange={setQuery} placeholder="Search projects, tools, or methods..." label="Search projects" />
              <FilterPills options={categories} value={category} onChange={setCategory} label="Filter projects by category" />
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </Container>
      </main>
    </>
  );
}
