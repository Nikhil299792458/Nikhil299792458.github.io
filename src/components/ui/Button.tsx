import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
<<<<<<< HEAD
=======
import { motion } from "framer-motion";
>>>>>>> cbcf71b (Initial commit)
import { cx } from "../../utils/classNames";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: "primary" | "secondary" | "ghost" | "dark";
  size?: "sm" | "md";
  icon?: ReactNode;
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  download?: boolean | string;
};

const variants = {
<<<<<<< HEAD
  primary: "bg-copper-600 text-white hover:bg-copper-700",
  secondary: "border border-ink-900/15 bg-white text-ink-950 hover:border-copper-500 hover:text-copper-700",
  ghost: "text-ink-950 hover:bg-ink-950/5",
  dark: "bg-ink-950 text-white hover:bg-ink-800",
=======
  primary: "bg-hydrogen-400 text-white hover:bg-hydrogen-500 shadow-elevation-1 hover:shadow-elevation-2",
  secondary: "border border-hydrogen-400 text-hydrogen-600 hover:bg-hydrogen-400 hover:text-white hover:shadow-elevation-1",
  ghost: "text-ink-950 hover:bg-ink-950/5",
  dark: "bg-ink-950 text-white hover:bg-ink-800 shadow-elevation-1 hover:shadow-elevation-2",
>>>>>>> cbcf71b (Initial commit)
};

const sizes = {
  sm: "px-3 py-2 text-sm",
  md: "px-4 py-2.5 text-sm",
};

export default function Button({
  children,
  href,
  external,
  variant = "primary",
  size = "md",
  icon,
  className,
  ariaLabel,
  onClick,
  type = "button",
  download,
}: ButtonProps) {
  const classes = cx(
<<<<<<< HEAD
    "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition focus-visible:outline-hydrogen-400",
=======
    "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-all duration-moderate ease-smooth focus-visible:outline-hydrogen-400",
>>>>>>> cbcf71b (Initial commit)
    sizes[size],
    variants[variant],
    className
  );

  if (href) {
    return (
<<<<<<< HEAD
      <a
=======
      <motion.a
>>>>>>> cbcf71b (Initial commit)
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        aria-label={ariaLabel}
        download={download}
<<<<<<< HEAD
=======
        whileHover={{ y: -2 }}
        whileTap={{ y: 0 }}
        transition={{ duration: 0.2 }}
>>>>>>> cbcf71b (Initial commit)
      >
        {icon}
        <span>{children}</span>
        {external ? <ArrowUpRight className="h-4 w-4" aria-hidden="true" /> : null}
<<<<<<< HEAD
      </a>
=======
      </motion.a>
>>>>>>> cbcf71b (Initial commit)
    );
  }

  return (
<<<<<<< HEAD
    <button type={type} className={classes} onClick={onClick} aria-label={ariaLabel}>
      {icon}
      <span>{children}</span>
    </button>
=======
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0 }}
      transition={{ duration: 0.2 }}
    >
      {icon}
      <span>{children}</span>
    </motion.button>
>>>>>>> cbcf71b (Initial commit)
  );
}
