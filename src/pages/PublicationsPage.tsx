import { useMemo, useState } from "react";
import PublicationCard from "../components/cards/PublicationCard";
import Container from "../components/layout/Container";
import PageHeader from "../components/layout/PageHeader";
import SEO from "../components/SEO";
import FilterPills from "../components/ui/FilterPills";
import SearchBox from "../components/ui/SearchBox";
import { publications } from "../data/publications";

export default function PublicationsPage() {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("All");
  const [type, setType] = useState("All");
  const [topic, setTopic] = useState("All");

  const years = useMemo(() => ["All", ...Array.from(new Set(publications.map((item) => String(item.year))))], []);
  const types = ["All", "Journal", "Conference", "Preprint", "Under Review", "In Preparation"];
  const topics = ["All", "Hydrogen", "TVC", "CFD", "Diagnostics", "SRM"];

  const filtered = publications.filter((publication) => {
    const haystack = `${publication.title} ${publication.abstract} ${publication.keywords.join(" ")}`.toLowerCase();
    const matchesQuery = haystack.includes(query.toLowerCase());
    const matchesYear = year === "All" || String(publication.year) === year;
    const matchesType = type === "All" || publication.type === type;
    const matchesTopic = topic === "All" || publication.keywords.some((keyword) => keyword.toLowerCase().includes(topic.toLowerCase()));
    return matchesQuery && matchesYear && matchesType && matchesTopic;
  });

  return (
    <>
      <SEO
        title="Publications | Nikhil Verma"
        description="Searchable publications, manuscripts, preprints, conference papers, code links, and BibTeX entries."
      />
      <PageHeader
        eyebrow="Publications"
        title="Manuscripts, preprints, and technical outputs"
        description="A searchable and filterable publication list prepared for journal articles, conference papers, under-review manuscripts, and in-preparation work."
      />
      <main className="py-16">
        <Container>
          <div className="rounded-lg border border-line bg-white p-5 shadow-card">
            <div className="grid gap-5 lg:grid-cols-[1fr_2fr]">
              <SearchBox value={query} onChange={setQuery} placeholder="Search by title, keyword, or abstract..." label="Search publications" />
              <div className="grid gap-3">
                <FilterPills options={years} value={year} onChange={setYear} label="Filter by year" />
                <FilterPills options={types} value={type} onChange={setType} label="Filter by type" />
                <FilterPills options={topics} value={topic} onChange={setTopic} label="Filter by topic" />
              </div>
            </div>
          </div>
          <div className="mt-8 grid gap-6">
            {filtered.map((publication) => (
              <PublicationCard key={publication.id} publication={publication} />
            ))}
            {filtered.length === 0 ? (
              <p className="rounded-lg border border-line bg-white p-6 text-slate-700 shadow-card">No publications match the current filters.</p>
            ) : null}
          </div>
        </Container>
      </main>
    </>
  );
}
