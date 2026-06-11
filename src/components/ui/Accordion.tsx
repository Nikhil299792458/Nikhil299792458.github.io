import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cx } from "../../utils/classNames";

type AccordionItem = {
  title: string;
  content: string;
};

type AccordionProps = {
  items: AccordionItem[];
};

export default function Accordion({ items }: AccordionProps) {
  const [open, setOpen] = useState(0);

  return (
    <div className="divide-y divide-line rounded-lg border border-line bg-white shadow-card">
      {items.map((item, index) => (
        <div key={item.title}>
          <button
            type="button"
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-ink-950"
            onClick={() => setOpen(open === index ? -1 : index)}
            aria-expanded={open === index}
          >
            {item.title}
            <ChevronDown className={cx("h-5 w-5 transition", open === index && "rotate-180")} aria-hidden="true" />
          </button>
          {open === index ? <p className="px-5 pb-5 text-sm leading-6 text-slate-700">{item.content}</p> : null}
        </div>
      ))}
    </div>
  );
}
