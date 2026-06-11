import { useState } from "react";
import { cx } from "../../utils/classNames";

type Tab = {
  id: string;
  label: string;
  content: React.ReactNode;
};

type TabsProps = {
  tabs: Tab[];
};

export default function Tabs({ tabs }: TabsProps) {
  const [active, setActive] = useState(tabs[0]?.id ?? "");

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b border-line" role="tablist" aria-label="Content tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            className={cx(
              "rounded-t-md px-4 py-2 text-sm font-semibold transition",
              active === tab.id ? "bg-ink-950 text-white" : "text-slate-700 hover:bg-white"
            )}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="rounded-b-lg rounded-tr-lg border border-t-0 border-line bg-white p-5 shadow-card">
        {tabs.find((tab) => tab.id === active)?.content}
      </div>
    </div>
  );
}
