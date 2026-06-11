import { Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import Container from "../components/layout/Container";
import PageHeader from "../components/layout/PageHeader";
import SEO from "../components/SEO";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { profile, profileLinks } from "../data/profile";

const availableFor = [
  "Postdoctoral research opportunities",
  "Academic collaborations",
  "Combustion diagnostics projects",
  "CFD/LES collaborations",
  "Hydrogen combustion research",
  "Propulsion and energy research",
];

export default function ContactPage() {
  const github = profileLinks.find((link) => link.label === "GitHub");
  const linkedin = profileLinks.find((link) => link.label === "LinkedIn");

  return (
    <>
      <SEO
        title="Contact | Nikhil Verma"
        description="Contact Nikhil Verma for postdoctoral opportunities, academic collaboration, combustion diagnostics, CFD/LES, hydrogen combustion, and propulsion research."
      />
      <PageHeader
        eyebrow="Contact"
        title="Research collaboration and academic contact"
        description="Use this page for postdoctoral opportunities, faculty searches, combustion collaborations, diagnostics projects, CFD/LES validation, and propulsion research discussions."
      />
      <main className="py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <aside className="grid gap-5">
              <article className="rounded-lg border border-line bg-white p-6 shadow-card">
                <h2 className="font-serif text-2xl font-bold text-ink-950">Contact information</h2>
                <div className="mt-5 grid gap-4 text-sm text-slate-700">
                  <p className="flex gap-3"><Mail className="h-5 w-5 text-copper-600" aria-hidden="true" /> {profile.email}</p>
                  <p className="flex gap-3"><MapPin className="h-5 w-5 text-copper-600" aria-hidden="true" /> {profile.department}, {profile.institute}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Button href={github?.href} external variant="secondary" size="sm" icon={<Github className="h-4 w-4" aria-hidden="true" />}>GitHub</Button>
                  <Button href={linkedin?.href} external variant="secondary" size="sm" icon={<Linkedin className="h-4 w-4" aria-hidden="true" />}>LinkedIn</Button>
                  {profileLinks
                    .filter((link) => !["GitHub", "LinkedIn"].includes(link.label))
                    .map((link) => (
                      <Button key={link.label} href={link.href} external variant="secondary" size="sm">
                        {link.label}
                      </Button>
                    ))}
                </div>
              </article>
              <article className="rounded-lg border border-line bg-ink-950 p-6 text-white shadow-card">
                <h2 className="font-serif text-2xl font-bold">Available for</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {availableFor.map((item) => (
                    <Badge key={item} tone="cyan">{item}</Badge>
                  ))}
                </div>
              </article>
            </aside>
            <form
              className="rounded-lg border border-line bg-white p-6 shadow-card"
              onSubmit={(event) => event.preventDefault()}
              aria-label="Contact form placeholder"
            >
              <h2 className="font-serif text-2xl font-bold text-ink-950">Contact form</h2>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                Static UI placeholder for GitHub Pages. Connect this form to a preferred service if a backend is needed.
              </p>
              <div className="mt-6 grid gap-5">
                <label className="grid gap-2 text-sm font-semibold text-ink-950">
                  Name
                  <input className="rounded-md border border-line px-3 py-3 font-normal text-slate-800" placeholder="Your name" />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-ink-950">
                  Email
                  <input type="email" className="rounded-md border border-line px-3 py-3 font-normal text-slate-800" placeholder="you@example.com" />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-ink-950">
                  Collaboration interest
                  <select className="rounded-md border border-line px-3 py-3 font-normal text-slate-800">
                    <option>Hydrogen combustion research</option>
                    <option>Combustion diagnostics project</option>
                    <option>CFD/LES collaboration</option>
                    <option>Propulsion modelling</option>
                    <option>Postdoctoral opportunity</option>
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-semibold text-ink-950">
                  Message
                  <textarea className="min-h-36 rounded-md border border-line px-3 py-3 font-normal text-slate-800" placeholder="Briefly describe the opportunity or research topic." />
                </label>
                <Button type="submit" icon={<Send className="h-4 w-4" aria-hidden="true" />}>Submit Placeholder</Button>
              </div>
            </form>
          </div>
        </Container>
      </main>
    </>
  );
}
