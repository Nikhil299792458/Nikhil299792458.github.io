<<<<<<< HEAD
=======
import { motion, useReducedMotion } from "framer-motion";

>>>>>>> cbcf71b (Initial commit)
type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionTitle({ eyebrow, title, description, align = "left" }: SectionTitleProps) {
<<<<<<< HEAD
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-copper-600">{eyebrow}</p>
      ) : null}
      <h2 className="mt-3 font-serif text-3xl font-bold text-ink-950 sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-slate-700">{description}</p> : null}
    </div>
=======
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: reduceMotion ? {} : { opacity: 0, y: 10 },
    visible: reduceMotion ? {} : {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      {eyebrow ? (
        <motion.p className="eyebrow" variants={itemVariants}>
          {eyebrow}
        </motion.p>
      ) : null}
      <motion.div className="relative" variants={itemVariants}>
        <h2 className="heading-section text-ink-950">{title}</h2>
        <motion.div
          className={`absolute bottom-0 h-1 bg-gradient-to-r from-hydrogen-400 to-copper-500 rounded-full ${align === "center" ? "left-1/2 -translate-x-1/2" : "left-0"}`}
          initial={reduceMotion ? {} : { width: 0 }}
          whileInView={reduceMotion ? {} : { width: "60px" }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          aria-hidden="true"
        />
      </motion.div>
      {description ? (
        <motion.p className="mt-6 text-lg leading-8 text-slate-700" variants={itemVariants}>
          {description}
        </motion.p>
      ) : null}
    </motion.div>
>>>>>>> cbcf71b (Initial commit)
  );
}
