import Container from "./Container";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="bg-ink-950 text-white">
      <Container className="py-16 sm:py-20">
        {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.24em] text-hydrogen-300">{eyebrow}</p> : null}
        <h1 className="mt-4 max-w-4xl font-serif text-4xl font-bold sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">{description}</p>
      </Container>
    </header>
  );
}
