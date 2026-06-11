import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import PageHeader from "../components/layout/PageHeader";
import SEO from "../components/SEO";

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page Not Found | Nikhil Verma" description="The requested page could not be found." />
      <PageHeader eyebrow="404" title="Page not found" description="The requested route is not available in this academic portfolio." />
      <main className="py-16">
        <Container>
          <Link to="/" className="inline-flex rounded-md bg-ink-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink-800">
            Return home
          </Link>
        </Container>
      </main>
    </>
  );
}
