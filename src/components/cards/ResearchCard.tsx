import { ArrowRight } from "lucide-react";
<<<<<<< HEAD
import { motion } from "framer-motion";
=======
import { motion, useReducedMotion } from "framer-motion";
>>>>>>> cbcf71b (Initial commit)
import { Link } from "react-router-dom";
import type { ResearchTheme } from "../../data/types";
import Badge from "../ui/Badge";

type ResearchCardProps = {
  theme: ResearchTheme;
};

export default function ResearchCard({ theme }: ResearchCardProps) {
  const Icon = theme.icon;
<<<<<<< HEAD

  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="flex h-full flex-col rounded-lg border border-line bg-white p-6 shadow-card"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="rounded-lg bg-ink-950 p-3 text-hydrogen-300">{Icon ? <Icon className="h-6 w-6" aria-hidden="true" /> : null}</div>
        <Badge tone="cyan">{theme.keywords[0]}</Badge>
      </div>
      <h3 className="mt-5 font-serif text-2xl font-bold text-ink-950">{theme.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-700">{theme.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {theme.methods.slice(0, 3).map((method) => (
          <Badge key={method}>{method}</Badge>
        ))}
      </div>
      <Link to={theme.route} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-copper-700 hover:text-copper-600">
        Detailed page
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
=======
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={reduceMotion ? {} : { y: -6 }}
      className="group flex h-full flex-col rounded-lg border border-line bg-white p-6 shadow-card hover:border-hydrogen-300/40 transition-all duration-moderate"
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="flex items-start justify-between gap-4"
        initial={reduceMotion ? {} : { opacity: 0 }}
        whileInView={reduceMotion ? {} : { opacity: 1 }}
        transition={{ delay: 0.05 }}
        viewport={{ once: true }}
      >
        <motion.div
          className="rounded-lg bg-gradient-to-br from-ink-900 to-ink-950 p-3 text-hydrogen-300 group-hover:from-hydrogen-600 group-hover:to-hydrogen-700 group-hover:text-white transition-all duration-moderate"
          whileHover={reduceMotion ? {} : { scale: 1.05 }}
        >
          {Icon ? <Icon className="h-6 w-6" aria-hidden="true" /> : null}
        </motion.div>
        <Badge tone="cyan">{theme.keywords[0]}</Badge>
      </motion.div>

      <motion.h3
        className="mt-5 font-serif text-2xl font-bold text-ink-950 group-hover:text-hydrogen-600 transition-colors duration-moderate"
        initial={reduceMotion ? {} : { opacity: 0, y: 4 }}
        whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        viewport={{ once: true }}
      >
        {theme.title}
      </motion.h3>

      <p className="mt-3 flex-1 text-sm leading-6 text-slate-700">{theme.summary}</p>

      <motion.div
        className="mt-5 flex flex-wrap gap-2"
        initial={reduceMotion ? {} : { opacity: 0 }}
        whileInView={reduceMotion ? {} : { opacity: 1 }}
        transition={{ delay: 0.1 }}
        viewport={{ once: true }}
      >
        {theme.methods.slice(0, 3).map((method) => (
          <Badge key={method}>{method}</Badge>
        ))}
      </motion.div>

      <motion.div
        initial={reduceMotion ? {} : { opacity: 0 }}
        whileInView={reduceMotion ? {} : { opacity: 1 }}
        transition={{ delay: 0.12 }}
        viewport={{ once: true }}
      >
        <Link
          to={theme.route}
          className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-hydrogen-600 hover:text-hydrogen-700 transition-all duration-moderate group/link"
        >
          Detailed page
          <motion.div whileHover={reduceMotion ? {} : { x: 4 }} transition={{ duration: 0.2 }}>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.div>
        </Link>
      </motion.div>
>>>>>>> cbcf71b (Initial commit)
    </motion.article>
  );
}
