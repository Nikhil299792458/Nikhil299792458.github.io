import { Link, useParams } from "react-router-dom";
import Container from "../components/layout/Container";
import PageHeader from "../components/layout/PageHeader";
import SEO from "../components/SEO";
import Badge from "../components/ui/Badge";
import { blogPosts } from "../data/blogPosts";

export default function BlogPostPage() {
  const { slug = "" } = useParams();
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <>
        <SEO title="Research Note Not Found | Nikhil Verma" description="The requested research note could not be found." />
        <PageHeader eyebrow="Research Notes" title="Research note not found" description="Return to the blog index to choose an available article." />
      </>
    );
  }

  return (
    <>
      <SEO title={`${post.title} | Nikhil Verma`} description={post.summary} />
      <PageHeader eyebrow="Research Note" title={post.title} description={post.summary} />
      <main className="py-16">
        <Container className="max-w-4xl">
          <div className="mb-8 flex flex-wrap gap-2">
            <Badge tone="cyan">{post.readingTime}</Badge>
            <Badge>{new Date(post.date).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</Badge>
            {post.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
          <article className="rounded-lg border border-line bg-white p-7 shadow-card">
            {post.sections.map((section) => (
              <section key={section.heading} className="mt-8 first:mt-0">
                <h2 className="font-serif text-2xl font-bold text-ink-950">{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-base leading-8 text-slate-700">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </article>
          <Link to="/blog" className="mt-8 inline-flex rounded-md bg-ink-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink-800">
            Back to research notes
          </Link>
        </Container>
      </main>
    </>
  );
}
