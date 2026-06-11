type EquationBlockProps = {
  title?: string;
  equation: string;
  description?: string;
};

export default function EquationBlock({ title, equation, description }: EquationBlockProps) {
  return (
    <div className="rounded-lg border border-line bg-white p-5 shadow-card">
      {title ? <p className="text-sm font-semibold uppercase tracking-[0.2em] text-copper-700">{title}</p> : null}
      <p className="mt-3 overflow-x-auto rounded-md bg-ink-950 px-4 py-3 font-mono text-sm text-hydrogen-300">
        {equation}
      </p>
      {description ? <p className="mt-3 text-sm leading-6 text-slate-700">{description}</p> : null}
    </div>
  );
}
