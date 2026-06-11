import { Check, Copy, ExternalLink, FileText } from "lucide-react";
import { useState } from "react";
<<<<<<< HEAD
=======
import { motion, useReducedMotion } from "framer-motion";
>>>>>>> cbcf71b (Initial commit)
import type { Publication } from "../../data/types";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

type PublicationCardProps = {
  publication: Publication;
};

export default function PublicationCard({ publication }: PublicationCardProps) {
  const [copied, setCopied] = useState(false);
<<<<<<< HEAD
=======
  const reduceMotion = useReducedMotion();
>>>>>>> cbcf71b (Initial commit)

  const copyBibtex = async () => {
    await navigator.clipboard?.writeText(publication.bibtex);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
<<<<<<< HEAD
    <article className="rounded-lg border border-line bg-white p-6 shadow-card">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={publication.status === "Under Review" ? "copper" : "cyan"}>{publication.status}</Badge>
        <Badge>{publication.year}</Badge>
        <Badge>{publication.type}</Badge>
      </div>
      <h2 className="mt-4 font-serif text-2xl font-bold text-ink-950">{publication.title}</h2>
      <p className="mt-2 text-sm font-semibold text-slate-700">{publication.authors}</p>
      <p className="mt-1 text-sm text-copper-700">{publication.venue}</p>
      <p className="mt-4 text-sm leading-6 text-slate-700">{publication.abstract}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {publication.keywords.map((keyword) => (
          <Badge key={keyword}>{keyword}</Badge>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
=======
    <motion.article
      className="group rounded-lg border border-line bg-white p-6 shadow-card hover:border-hydrogen-300/40 hover:shadow-elevation-3 transition-all duration-moderate"
      whileHover={reduceMotion ? {} : { y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="flex flex-wrap items-center gap-2"
        initial={reduceMotion ? {} : { opacity: 0 }}
        whileInView={reduceMotion ? {} : { opacity: 1 }}
        transition={{ delay: 0.05 }}
        viewport={{ once: true }}
      >
        <Badge tone={publication.status === "Under Review" ? "copper" : "cyan"}>{publication.status}</Badge>
        <Badge>{publication.year}</Badge>
        <Badge>{publication.type}</Badge>
      </motion.div>

      <motion.h2
        className="mt-4 font-serif text-2xl font-bold text-ink-950 group-hover:text-hydrogen-600 transition-colors duration-moderate"
        initial={reduceMotion ? {} : { opacity: 0, y: 4 }}
        whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        viewport={{ once: true }}
      >
        {publication.title}
      </motion.h2>

      <motion.p
        className="mt-2 text-sm font-semibold text-slate-700"
        initial={reduceMotion ? {} : { opacity: 0 }}
        whileInView={reduceMotion ? {} : { opacity: 1 }}
        transition={{ delay: 0.1 }}
        viewport={{ once: true }}
      >
        {publication.authors}
      </motion.p>

      <motion.p
        className="mt-1 text-sm text-hydrogen-600 font-medium"
        initial={reduceMotion ? {} : { opacity: 0 }}
        whileInView={reduceMotion ? {} : { opacity: 1 }}
        transition={{ delay: 0.12 }}
        viewport={{ once: true }}
      >
        {publication.venue}
      </motion.p>

      <p className="mt-4 text-sm leading-6 text-slate-700">{publication.abstract}</p>

      <motion.div
        className="mt-4 flex flex-wrap gap-2"
        initial={reduceMotion ? {} : { opacity: 0 }}
        whileInView={reduceMotion ? {} : { opacity: 1 }}
        transition={{ delay: 0.14 }}
        viewport={{ once: true }}
      >
        {publication.keywords.map((keyword) => (
          <Badge key={keyword}>{keyword}</Badge>
        ))}
      </motion.div>

      <motion.div
        className="mt-5 flex flex-wrap gap-2"
        initial={reduceMotion ? {} : { opacity: 0 }}
        whileInView={reduceMotion ? {} : { opacity: 1 }}
        transition={{ delay: 0.16 }}
        viewport={{ once: true }}
      >
>>>>>>> cbcf71b (Initial commit)
        {publication.doi ? (
          <Button href={publication.doi} external variant="secondary" size="sm" icon={<ExternalLink className="h-4 w-4" aria-hidden="true" />}>
            DOI
          </Button>
        ) : null}
        {publication.pdf ? (
          <Button href={publication.pdf} variant="secondary" size="sm" icon={<FileText className="h-4 w-4" aria-hidden="true" />}>
            PDF
          </Button>
        ) : null}
        {publication.code ? (
          <Button href={publication.code} variant="secondary" size="sm">
            Code/Data
          </Button>
        ) : null}
        <Button
          onClick={copyBibtex}
          variant="dark"
          size="sm"
          icon={copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
        >
          {copied ? "Copied" : "BibTeX"}
        </Button>
<<<<<<< HEAD
      </div>
    </article>
=======
      </motion.div>
    </motion.article>
>>>>>>> cbcf71b (Initial commit)
  );
}
