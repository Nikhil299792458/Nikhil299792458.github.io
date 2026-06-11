import { lazy, Suspense } from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";

const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ResearchOverviewPage = lazy(() => import("./pages/ResearchOverviewPage"));
const ResearchTopicPage = lazy(() => import("./pages/ResearchTopicPage"));
const PublicationsPage = lazy(() => import("./pages/PublicationsPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const ExperimentsPage = lazy(() => import("./pages/ExperimentsPage"));
const CodeDataPage = lazy(() => import("./pages/CodeDataPage"));
const TeachingPage = lazy(() => import("./pages/TeachingPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const CVPage = lazy(() => import("./pages/CVPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

export default function App() {
  return (
    <HashRouter>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <div className="flex-1">
          <Suspense
            fallback={
              <main className="grid min-h-[60vh] place-items-center bg-paper px-4 text-center">
                <p className="rounded-lg border border-line bg-white px-5 py-4 text-sm font-semibold text-ink-950 shadow-card">
                  Loading research portfolio...
                </p>
              </main>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/research" element={<ResearchOverviewPage />} />
              <Route path="/research/:slug" element={<ResearchTopicPage />} />
              <Route path="/publications" element={<PublicationsPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/experiments" element={<ExperimentsPage />} />
              <Route path="/code-data" element={<CodeDataPage />} />
              <Route path="/teaching" element={<TeachingPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/cv" element={<CVPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </div>
        <Footer />
      </div>
    </HashRouter>
  );
}
