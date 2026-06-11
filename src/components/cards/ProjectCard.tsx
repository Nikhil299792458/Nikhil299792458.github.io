import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
<<<<<<< HEAD
=======
import { motion, useReducedMotion } from "framer-motion";
>>>>>>> cbcf71b (Initial commit)
import type { Project } from "../../data/types";
import PlaceholderVisual from "../PlaceholderVisual";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import Modal from "../ui/Modal";

type ProjectCardProps = {
  project: Project;
};

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-semibold text-ink-950">{title}</h3>
      <ul className="mt-2 space-y-1 text-sm leading-6 text-slate-700">
        {items.map((item) => (
          <li key={item}>- {item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [open, setOpen] = useState(false);
<<<<<<< HEAD

  return (
    <>
      <article className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white shadow-card">
        <PlaceholderVisual label={project.figureLabel} className="rounded-none border-0 shadow-none" />
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between gap-3">
            <Badge tone="cyan">{project.category}</Badge>
          </div>
          <h2 className="mt-4 font-serif text-2xl font-bold text-ink-950">{project.title}</h2>
          <p className="mt-3 flex-1 text-sm leading-6 text-slate-700">{project.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tools.slice(0, 3).map((tool) => (
              <Badge key={tool}>{tool}</Badge>
            ))}
          </div>
          <div className="mt-6">
            <Button onClick={() => setOpen(true)} variant="dark" icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}>
              View Details
            </Button>
          </div>
        </div>
      </article>
=======
  const reduceMotion = useReducedMotion();

  return (
    <>
      <motion.article
        className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white shadow-card hover:border-hydrogen-300/30 transition-colors duration-moderate"
        whileHover={reduceMotion ? {} : { y: -6 }}
        transition={{ duration: 0.3 }}
      >
        <div className="relative overflow-hidden">
          <PlaceholderVisual label={project.figureLabel} className="rounded-none border-0 shadow-none" />
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-hydrogen-400/10 to-transparent opacity-0 group-hover:opacity-100"
            transition={{ duration: 0.4 }}
            aria-hidden="true"
          />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <motion.div
            className="flex items-center justify-between gap-3"
            initial={reduceMotion ? {} : { opacity: 0 }}
            whileInView={reduceMotion ? {} : { opacity: 1 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Badge tone="cyan">{project.category}</Badge>
          </motion.div>

          <h2 className="mt-4 font-serif text-2xl font-bold text-ink-950 group-hover:text-hydrogen-600 transition-colors duration-moderate">
            {project.title}
          </h2>

          <p className="mt-3 flex-1 text-sm leading-6 text-slate-700">{project.summary}</p>

          <motion.div
            className="mt-5 flex flex-wrap gap-2"
            initial={reduceMotion ? {} : { opacity: 0, y: 4 }}
            whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            viewport={{ once: true }}
          >
            {project.tools.slice(0, 3).map((tool) => (
              <Badge key={tool}>{tool}</Badge>
            ))}
          </motion.div>

          <motion.div
            className="mt-6"
            initial={reduceMotion ? {} : { opacity: 0 }}
            whileInView={reduceMotion ? {} : { opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Button
              onClick={() => setOpen(true)}
              variant="dark"
              icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            >
              View Details
            </Button>
          </motion.div>
        </div>
      </motion.article>

>>>>>>> cbcf71b (Initial commit)
      <Modal open={open} title={project.title} onClose={() => setOpen(false)}>
        <div className="grid gap-6">
          <PlaceholderVisual label={project.figureLabel} />
          <p className="text-sm leading-6 text-slate-700">{project.objective}</p>
          <div className="grid gap-5 sm:grid-cols-2">
            <DetailList title="Methods" items={project.methods} />
            <DetailList title="Tools" items={project.tools} />
            <DetailList title="Input data" items={project.inputData} />
            <DetailList title="Output data" items={project.outputData} />
          </div>
          <DetailList title="Key results" items={project.keyResults} />
          {project.relatedPublication ? (
<<<<<<< HEAD
            <p className="rounded-md bg-white p-4 text-sm text-slate-700">
=======
            <p className="rounded-md bg-gradient-to-r from-hydrogen-400/10 to-copper-400/10 p-4 text-sm text-slate-700 border border-hydrogen-300/20">
>>>>>>> cbcf71b (Initial commit)
              <span className="font-semibold text-ink-950">Related publication:</span> {project.relatedPublication}
            </p>
          ) : null}
          {project.repository ? (
            <Button href={project.repository} external variant="secondary">
              Repository
            </Button>
          ) : null}
        </div>
      </Modal>
    </>
  );
}
