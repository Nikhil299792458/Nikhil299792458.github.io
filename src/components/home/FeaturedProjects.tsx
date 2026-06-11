import { projects } from "../../data/projects";
import AnimatedSection from "../AnimatedSection";
import ProjectCard from "../cards/ProjectCard";
import Container from "../layout/Container";
import SectionTitle from "../layout/SectionTitle";

export default function FeaturedProjects() {
  const featured = projects.slice(0, 3);

  return (
    <AnimatedSection className="bg-white py-16">
      <Container>
        <SectionTitle
          eyebrow="Featured Projects"
          title="Experimental, diagnostic, and computational workflows"
          description="Selected technical projects illustrate the connection between laboratory measurements, signal processing, kinetics, and propulsion analysis."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </AnimatedSection>
  );
}
