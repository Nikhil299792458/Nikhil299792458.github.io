import { CalendarDays } from "lucide-react";
import { newsItems } from "../../data/news";
import AnimatedSection from "../AnimatedSection";
import Container from "../layout/Container";
import SectionTitle from "../layout/SectionTitle";

export default function NewsAnnouncements() {
  return (
    <AnimatedSection className="py-16">
      <Container>
        <SectionTitle
          eyebrow="News and Updates"
          title="Research activity and academic milestones"
          description="Editable announcements for manuscripts, diagnostics, code releases, experimental campaigns, and research presentations."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {newsItems.map((item) => (
            <article key={item.title} className="rounded-lg border border-line bg-white p-6 shadow-card">
              <div className="flex items-center gap-2 text-sm font-semibold text-copper-700">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                {item.date}
              </div>
              <h3 className="mt-3 font-serif text-xl font-bold text-ink-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">{item.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  );
}
