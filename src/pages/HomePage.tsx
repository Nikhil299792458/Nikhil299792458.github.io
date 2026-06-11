import { Mail } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import PublicationCard from "../components/cards/PublicationCard";
import CareerPathways from "../components/home/CareerPathways";
import FeaturedProjects from "../components/home/FeaturedProjects";
import Hero from "../components/home/Hero";
import NewsAnnouncements from "../components/home/NewsAnnouncements";
import ResearchHighlights from "../components/home/ResearchHighlights";
import ResearchMessage from "../components/home/ResearchMessage";
import StatsStrip from "../components/home/StatsStrip";
import Container from "../components/layout/Container";
import SectionTitle from "../components/layout/SectionTitle";
import SEO from "../components/SEO";
import Button from "../components/ui/Button";
import { profile, profileLinks, researchAreas } from "../data/profile";
import { publications } from "../data/publications";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: profile.institute,
    },
    jobTitle: profile.role,
    knowsAbout: researchAreas,
    sameAs: profileLinks.map((link) => link.href),
  };

  return (
    <>
      <SEO
        title="Nikhil Verma | Combustion and Propulsion Research"
        description={profile.tagline}
        jsonLd={jsonLd}
      />
      <Hero />
      <StatsStrip />
      <ResearchHighlights />
      <ResearchMessage />
      <NewsAnnouncements />
      <CareerPathways />
      <FeaturedProjects />
      <AnimatedSection className="py-16">
        <Container>
          <SectionTitle
            eyebrow="Featured Publications"
            title="Manuscripts, preprints, and conference outputs"
            description="Placeholder entries are structured for direct replacement with complete metadata, DOI links, PDFs, code archives, and BibTeX."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {publications.slice(0, 3).map((publication) => (
              <PublicationCard key={publication.id} publication={publication} />
            ))}
          </div>
        </Container>
      </AnimatedSection>
      <section className="bg-white py-16">
        <Container>
          <div className="rounded-lg bg-ink-950 p-8 text-white shadow-academic sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-hydrogen-300">Collaboration</p>
            <h2 className="mt-3 font-serif text-3xl font-bold">Interested in combustion, propulsion, or reacting-flow collaboration?</h2>
            <p className="mt-4 max-w-3xl text-slate-200">
              I welcome discussions on hydrogen combustion, diagnostic development, CFD/LES validation, combustor stability, and propulsion modelling.
            </p>
            <div className="mt-7">
              <Button href="#/contact" icon={<Mail className="h-4 w-4" aria-hidden="true" />}>
                Contact Me
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
