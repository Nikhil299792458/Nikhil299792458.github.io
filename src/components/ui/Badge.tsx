import type { PropsWithChildren } from "react";
import { cx } from "../../utils/classNames";

type BadgeProps = PropsWithChildren<{
  tone?: "navy" | "copper" | "cyan" | "neutral";
  className?: string;
}>;

const tones = {
  navy: "bg-ink-950 text-white",
  copper: "bg-copper-600 text-white",
  cyan: "bg-hydrogen-400/15 text-ink-900 ring-1 ring-hydrogen-500/30",
  neutral: "bg-stone-100 text-slate-700 ring-1 ring-line",
};

export default function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return <span className={cx("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", tones[tone], className)}>{children}</span>;
}
