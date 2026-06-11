import { cx } from "../../utils/classNames";

type FilterPillsProps = {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  label: string;
};

export default function FilterPills({ options, value, onChange, label }: FilterPillsProps) {
  return (
    <div aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={cx(
            "rounded-full px-3 py-1.5 text-sm font-semibold transition",
            value === option
              ? "bg-ink-950 text-white"
              : "border border-line bg-white text-slate-700 hover:border-copper-500 hover:text-copper-700"
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
