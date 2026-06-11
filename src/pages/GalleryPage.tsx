import { useMemo, useState } from "react";
import GalleryCard from "../components/cards/GalleryCard";
import Container from "../components/layout/Container";
import PageHeader from "../components/layout/PageHeader";
import SEO from "../components/SEO";
import FilterPills from "../components/ui/FilterPills";
import { galleryItems } from "../data/gallery";

export default function GalleryPage() {
  const [category, setCategory] = useState("All");
  const categories = useMemo(() => ["All", ...Array.from(new Set(galleryItems.map((item) => item.category)))], []);
  const filtered = category === "All" ? galleryItems : galleryItems.filter((item) => item.category === category);

  return (
    <>
      <SEO title="Gallery | Nikhil Verma" description="Scientific gallery with experimental setup, flame images, OH PLIF, chemiluminescence, CFD, CAD, conference, and instrumentation placeholders." />
      <PageHeader
        eyebrow="Gallery"
        title="Scientific media and research visuals"
        description="Placeholder panels for experimental setup, flame images, OH PLIF, chemiluminescence, CFD visualizations, CAD models, conferences, and lab instrumentation."
      />
      <main className="py-16">
        <Container>
          <FilterPills options={categories} value={category} onChange={setCategory} label="Filter gallery by category" />
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((item) => (
              <GalleryCard key={item.id} item={item} />
            ))}
          </div>
        </Container>
      </main>
    </>
  );
}
