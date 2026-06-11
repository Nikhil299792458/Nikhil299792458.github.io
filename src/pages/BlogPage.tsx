import { useMemo, useState } from "react";
import BlogCard from "../components/cards/BlogCard";
import Container from "../components/layout/Container";
import PageHeader from "../components/layout/PageHeader";
import SEO from "../components/SEO";
import FilterPills from "../components/ui/FilterPills";
import SearchBox from "../components/ui/SearchBox";
import { blogPosts } from "../data/blogPosts";

export default function BlogPage() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All");
  const topics = useMemo(() => ["All", ...Array.from(new Set(blogPosts.flatMap((post) => post.tags)))], []);

  const filtered = blogPosts.filter((post) => {
    const haystack = `${post.title} ${post.summary} ${post.tags.join(" ")}`.toLowerCase();
    return (topic === "All" || post.tags.includes(topic)) && haystack.includes(query.toLowerCase());
  });

  return (
    <>
      <SEO title="Research Notes | Nikhil Verma" description="Technical blog and research notes on combustion, diagnostics, CFD, signal processing, and propulsion modelling." />
      <PageHeader
        eyebrow="Research Notes"
        title="Technical blog and combustion research notes"
        description="Short academic articles intended for research communication, tutorials, and technical documentation."
      />
      <main className="py-16">
        <Container>
          <div className="rounded-lg border border-line bg-white p-5 shadow-card">
            <div className="grid gap-5 lg:grid-cols-[1fr_2fr]">
              <SearchBox value={query} onChange={setQuery} placeholder="Search notes..." label="Search blog posts" />
              <FilterPills options={topics} value={topic} onChange={setTopic} label="Filter notes by topic" />
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filtered.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </main>
    </>
  );
}
