import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { BlogPost } from "../../data/types";
import Badge from "../ui/Badge";

type BlogCardProps = {
  post: BlogPost;
};

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="rounded-lg border border-line bg-white p-6 shadow-card">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="cyan">{post.readingTime}</Badge>
        <Badge>{new Date(post.date).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}</Badge>
      </div>
      <h2 className="mt-4 font-serif text-2xl font-bold text-ink-950">{post.title}</h2>
      <p className="mt-3 text-sm leading-6 text-slate-700">{post.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
      <Link to={`/blog/${post.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-copper-700 hover:text-copper-600">
        Read note
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
