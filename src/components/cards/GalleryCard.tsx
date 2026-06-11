import type { GalleryItem } from "../../data/types";
import PlaceholderVisual from "../PlaceholderVisual";
import Badge from "../ui/Badge";

type GalleryCardProps = {
  item: GalleryItem;
};

export default function GalleryCard({ item }: GalleryCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border border-line bg-white shadow-card">
      <PlaceholderVisual label={item.label} caption={item.caption} className="rounded-none border-0 shadow-none" />
      <div className="p-5">
        <Badge tone="cyan">{item.category}</Badge>
        <h2 className="mt-3 font-serif text-xl font-bold text-ink-950">{item.title}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-700">{item.caption}</p>
      </div>
    </article>
  );
}
