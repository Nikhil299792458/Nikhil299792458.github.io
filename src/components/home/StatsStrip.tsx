import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { stats } from "../../data/profile";
import Container from "../layout/Container";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const total = 38;
    const tick = () => {
      frame += 1;
      setCount(Math.round((value * frame) / total));
      if (frame < total) window.requestAnimationFrame(tick);
    };
    tick();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function StatsStrip() {
  return (
    <section className="bg-ink-950 text-white">
      <Container className="grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-lg border border-white/10 bg-white/8 p-5">
            <p className="font-serif text-4xl font-bold text-hydrogen-300">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-slate-300">{stat.label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
