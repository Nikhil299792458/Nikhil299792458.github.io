import { Download, Github, GraduationCap, Mail, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { profile, profileLinks } from "../../data/profile";
import { researchThemes } from "../../data/researchThemes";
import Button from "../ui/Button";
import Container from "../layout/Container";

const identitySlugs = ["hydrogen-combustion", "trapped-vortex-combustor", "optical-diagnostics", "cfd-les"];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const identityThemes = researchThemes.filter((theme) => identitySlugs.includes(theme.slug));
  const scholar = profileLinks.find((link) => link.label === "Google Scholar");
  const github = profileLinks.find((link) => link.label === "GitHub");
  const orcid = profileLinks.find((link) => link.label === "ORCID");
  const cvHref = `${import.meta.env.BASE_URL}Nikhil_Verma_CV.txt`;

<<<<<<< HEAD
=======
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: reduceMotion ? {} : { opacity: 0, y: 20 },
    visible: reduceMotion ? {} : { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

>>>>>>> cbcf71b (Initial commit)
  return (
    <section className="relative overflow-hidden bg-flame-band text-white">
      <div className="absolute inset-0 bg-scientific-grid bg-[length:36px_36px] opacity-30" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-paper to-transparent" aria-hidden="true" />
<<<<<<< HEAD
      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-hydrogen-300">{profile.department}</p>
            <h1 className="mt-5 font-serif text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">{profile.name}</h1>
            <p className="mt-4 text-xl font-semibold text-slate-100">{profile.headline}</p>
            <p className="mt-2 text-base text-hydrogen-200">{profile.institute}</p>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">{profile.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
=======

      {/* Floating accent badges */}
      <motion.div
        className="absolute -left-20 top-20 h-40 w-40 rounded-full bg-hydrogen-400/20 blur-3xl"
        animate={reduceMotion ? {} : { y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute -right-32 top-1/2 h-52 w-52 rounded-full bg-copper-400/20 blur-3xl"
        animate={reduceMotion ? {} : { y: [0, -40, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        aria-hidden="true"
      />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.p
              className="eyebrow"
              variants={itemVariants}
            >
              {profile.department}
            </motion.p>

            <motion.h1
              className="heading-hero mt-5 text-white"
              variants={itemVariants}
            >
              {profile.name}
            </motion.h1>

            <motion.p
              className="mt-4 text-xl font-semibold text-hydrogen-200"
              variants={itemVariants}
            >
              {profile.headline}
            </motion.p>

            <motion.p
              className="mt-2 text-base text-hydrogen-300"
              variants={itemVariants}
            >
              {profile.institute}
            </motion.p>

            <motion.p
              className="mt-6 max-w-3xl text-lg leading-8 text-slate-200"
              variants={itemVariants}
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              variants={itemVariants}
            >
>>>>>>> cbcf71b (Initial commit)
              <Button href={cvHref} download icon={<Download className="h-4 w-4" aria-hidden="true" />}>
                Download CV
              </Button>
              <Button href={scholar?.href} external variant="secondary" icon={<GraduationCap className="h-4 w-4" aria-hidden="true" />}>
<<<<<<< HEAD
                Google Scholar
=======
                Scholar
>>>>>>> cbcf71b (Initial commit)
              </Button>
              <Button href={github?.href} external variant="secondary" icon={<Github className="h-4 w-4" aria-hidden="true" />}>
                GitHub
              </Button>
              <Button href={orcid?.href} external variant="secondary" icon={<ShieldCheck className="h-4 w-4" aria-hidden="true" />}>
                ORCID
              </Button>
              <Button href="#/contact" variant="secondary" icon={<Mail className="h-4 w-4" aria-hidden="true" />}>
                Contact
              </Button>
<<<<<<< HEAD
            </div>
          </motion.div>

          <motion.div
            className="rounded-lg border border-white/15 bg-white/10 p-5 shadow-academic backdrop-blur"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.55 }}
          >
            <div className="rounded-md border border-white/15 bg-ink-950/55 p-4">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-hydrogen-300">Research Identity</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {identityThemes.map((theme) => {
                  const Icon = theme.icon;
                  return (
                    <a
                      key={theme.slug}
                      href={`#${theme.route}`}
                      className="rounded-md border border-white/10 bg-white/8 p-4 transition hover:bg-white/14"
                    >
                      {Icon ? <Icon className="h-6 w-6 text-hydrogen-300" aria-hidden="true" /> : null}
                      <span className="mt-3 block font-semibold">{theme.shortTitle}</span>
                    </a>
=======
            </motion.div>
          </motion.div>

          <motion.div
            className="rounded-hero border border-white/20 bg-white/12 p-6 shadow-elevation-2 backdrop-blur-lg"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="rounded-lg border border-white/15 bg-ink-950/60 p-5 backdrop-blur-sm">
              <p className="eyebrow">Research Identity</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {identityThemes.map((theme, index) => {
                  const Icon = theme.icon;
                  return (
                    <motion.a
                      key={theme.slug}
                      href={`#${theme.route}`}
                      className="group rounded-lg border border-white/15 bg-white/8 p-4 transition-all duration-moderate hover:border-hydrogen-400 hover:bg-hydrogen-400/15 hover:shadow-glow"
                      whileHover={reduceMotion ? {} : { y: -4 }}
                      initial={reduceMotion ? {} : { opacity: 0, y: 10 }}
                      animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.08, duration: 0.5 }}
                    >
                      {Icon ? (
                        <Icon className="h-6 w-6 text-hydrogen-300 transition-colors duration-moderate group-hover:text-hydrogen-200" aria-hidden="true" />
                      ) : null}
                      <span className="mt-3 block font-semibold text-sm leading-tight group-hover:text-hydrogen-200 transition-colors duration-moderate">
                        {theme.shortTitle}
                      </span>
                    </motion.a>
>>>>>>> cbcf71b (Initial commit)
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
