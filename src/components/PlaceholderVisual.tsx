import { cx } from "../utils/classNames";

type PlaceholderVisualProps = {
  label: string;
  caption?: string;
  className?: string;
  variant?: "flame" | "cyan" | "dark" | "neutral";
};

const variants = {
  flame:
    "from-ink-950 via-ink-800 to-copper-700 before:bg-copper-500/30 after:bg-hydrogen-400/25",
  cyan:
    "from-ink-950 via-ink-800 to-hydrogen-500 before:bg-hydrogen-300/30 after:bg-copper-500/20",
  dark:
    "from-ink-950 via-ink-900 to-ink-700 before:bg-white/10 after:bg-hydrogen-400/20",
  neutral:
    "from-stone-200 via-paper to-stone-100 before:bg-copper-500/20 after:bg-hydrogen-400/20",
};

export default function PlaceholderVisual({
  label,
  caption,
  className,
  variant = "flame",
}: PlaceholderVisualProps) {
  return (
    <figure
      className={cx(
        "relative overflow-hidden rounded-lg border border-white/15 bg-gradient-to-br p-5 shadow-card",
        "before:absolute before:left-[-8%] before:top-[-18%] before:h-40 before:w-40 before:rounded-full before:blur-2xl",
        "after:absolute after:bottom-[-20%] after:right-[-8%] after:h-48 after:w-48 after:rounded-full after:blur-3xl",
        variants[variant],
        className
      )}
      role="img"
      aria-label={caption ?? label}
    >
      <div className="absolute inset-0 bg-scientific-grid bg-[length:28px_28px] opacity-30" />
      <div className="relative flex min-h-56 flex-col justify-end">
        <div className="mb-5 h-20 w-full rounded-md border border-white/20 bg-white/10">
          <div className="h-full w-2/3 rounded-md bg-gradient-to-r from-hydrogen-300/35 via-white/10 to-copper-500/35" />
        </div>
        <figcaption className={cx("relative max-w-sm text-sm font-semibold", variant === "neutral" ? "text-ink-900" : "text-white")}>
          {label}
          {caption ? <span className="mt-2 block font-normal opacity-85">{caption}</span> : null}
        </figcaption>
      </div>
    </figure>
  );
}
