import { Mail } from "lucide-react";
import { Link } from "react-router-dom";
<<<<<<< HEAD
=======
import { motion, useReducedMotion } from "framer-motion";
>>>>>>> cbcf71b (Initial commit)
import { profile, profileLinks } from "../../data/profile";
import Button from "../ui/Button";
import Container from "./Container";

const columns = [
  {
    title: "Research",
    links: [
      { label: "Research Overview", to: "/research" },
      { label: "Hydrogen Combustion", to: "/research/hydrogen-combustion" },
      { label: "TVC Stability", to: "/research/trapped-vortex-combustor" },
      { label: "CFD and LES", to: "/research/cfd-les" },
    ],
  },
  {
    title: "Publications",
    links: [
      { label: "Publication List", to: "/publications" },
      { label: "Research Notes", to: "/blog" },
      { label: "Code and Data", to: "/code-data" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Projects", to: "/projects" },
      { label: "Experimental Facilities", to: "/experiments" },
      { label: "Teaching", to: "/teaching" },
      { label: "Gallery", to: "/gallery" },
    ],
  },
];

export default function Footer() {
<<<<<<< HEAD
  return (
    <footer className="bg-ink-950 text-white">
      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="font-serif text-2xl font-bold">{profile.name}</p>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-hydrogen-300">
              Combustion | Propulsion | CFD
            </p>
            <p className="mt-4 max-w-lg text-sm leading-6 text-slate-300">
              Academic portfolio for hydrogen combustion, trapped vortex combustors, optical diagnostics, CFD/LES, and propulsion modelling.
            </p>
            <div className="mt-5">
              <Button href="#/contact" variant="primary" icon={<Mail className="h-4 w-4" aria-hidden="true" />}>
                Contact Me
              </Button>
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-hydrogen-300">{column.title}</h2>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <Link className="hover:text-white" to={link.to}>
=======
  const reduceMotion = useReducedMotion();

  return (
    <footer className="relative bg-ink-950 text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-hydrogen-400/5 to-transparent opacity-30" aria-hidden="true" />
      <Container className="relative py-16 sm:py-20">
        <motion.div
          className="grid gap-10 lg:grid-cols-[1.3fr_2fr]"
          initial={reduceMotion ? {} : { opacity: 0 }}
          whileInView={reduceMotion ? {} : { opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            initial={reduceMotion ? {} : { opacity: 0, y: 10 }}
            whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <p className="font-serif text-2xl font-bold text-white">{profile.name}</p>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-hydrogen-400">
              Combustion | Propulsion | CFD
            </p>
            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
              Academic portfolio for hydrogen combustion, trapped vortex combustors, optical diagnostics, CFD/LES, and propulsion modelling.
            </p>
            <motion.div
              className="mt-6"
              initial={reduceMotion ? {} : { opacity: 0 }}
              whileInView={reduceMotion ? {} : { opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Button href="#/contact" variant="primary" icon={<Mail className="h-4 w-4" aria-hidden="true" />}>
                Contact Me
              </Button>
            </motion.div>
          </motion.div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map((column, colIndex) => (
              <motion.div
                key={column.title}
                initial={reduceMotion ? {} : { opacity: 0, y: 10 }}
                whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + colIndex * 0.05, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h2 className="text-xs font-bold uppercase tracking-widest text-hydrogen-400">{column.title}</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="hover:text-hydrogen-300 transition-colors duration-moderate hover:translate-x-0.5 inline-block">
>>>>>>> cbcf71b (Initial commit)
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
<<<<<<< HEAD
              </div>
            ))}
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-hydrogen-300">Profiles</h2>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {profileLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noreferrer" className="hover:text-white">
=======
              </motion.div>
            ))}

            <motion.div
              initial={reduceMotion ? {} : { opacity: 0, y: 10 }}
              whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-xs font-bold uppercase tracking-widest text-hydrogen-400">Profiles</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                {profileLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-hydrogen-300 transition-colors duration-moderate hover:translate-x-0.5 inline-block"
                    >
>>>>>>> cbcf71b (Initial commit)
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
<<<<<<< HEAD
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-400">
          &copy; 2026 Nikhil Verma. Academic portfolio.
        </div>
=======
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="mt-12 pt-8 border-t border-hydrogen-500/20"
          initial={reduceMotion ? {} : { opacity: 0 }}
          whileInView={reduceMotion ? {} : { opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-medium text-slate-400">
            &copy; 2026 Nikhil Verma. Academic portfolio.
          </p>
        </motion.div>
>>>>>>> cbcf71b (Initial commit)
      </Container>
    </footer>
  );
}
