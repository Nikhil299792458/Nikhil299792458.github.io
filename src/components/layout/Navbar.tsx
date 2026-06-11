import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
<<<<<<< HEAD
=======
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
>>>>>>> cbcf71b (Initial commit)
import { cx } from "../../utils/classNames";

const dropdowns = [
  {
    label: "Research",
    items: [
      { label: "Overview", to: "/research" },
      { label: "Hydrogen Combustion", to: "/research/hydrogen-combustion" },
      { label: "Trapped Vortex Combustor", to: "/research/trapped-vortex-combustor" },
      { label: "Lean Blowout", to: "/research/lean-blowout" },
      { label: "Optical Diagnostics", to: "/research/optical-diagnostics" },
      { label: "CFD and LES", to: "/research/cfd-les" },
      { label: "SRM Modelling", to: "/research/srm-modelling" },
    ],
  },
  {
    label: "Projects",
    items: [
      { label: "Project Portfolio", to: "/projects" },
      { label: "Experimental Facilities", to: "/experiments" },
      { label: "Code and Data", to: "/code-data" },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "Publications", to: "/publications" },
      { label: "Teaching", to: "/teaching" },
      { label: "Research Notes", to: "/blog" },
      { label: "Gallery", to: "/gallery" },
      { label: "CV", to: "/cv" },
    ],
  },
];

const topLinks = [
  { label: "About", to: "/about" },
  { label: "Publications", to: "/publications" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
<<<<<<< HEAD
  const location = useLocation();
=======
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);
  const location = useLocation();
  const reduceMotion = useReducedMotion();
>>>>>>> cbcf71b (Initial commit)

  const isSectionActive = (items: Array<{ to: string }>) =>
    items.some((item) => location.pathname === item.to || location.pathname.startsWith(`${item.to}/`));

<<<<<<< HEAD
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/95 text-white shadow-lg backdrop-blur no-print">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8" aria-label="Primary navigation">
        <Link to="/" className="min-w-0 rounded-sm">
          <span className="block font-serif text-xl font-bold leading-tight">Nikhil Verma</span>
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-hydrogen-300">
=======
  const dropdownVariants = {
    hidden: { opacity: 0, y: -8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
    exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hydrogen-500/10 bg-ink-950/95 text-white shadow-elevation-1 backdrop-blur no-print">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8" aria-label="Primary navigation">
        <Link to="/" className="min-w-0 rounded-sm transition-colors hover:text-hydrogen-300">
          <span className="block font-serif text-xl font-bold leading-tight">Nikhil Verma</span>
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-hydrogen-400">
>>>>>>> cbcf71b (Initial commit)
            Combustion | Propulsion | CFD
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {dropdowns.map((menu) => (
            <div key={menu.label} className="relative" onMouseLeave={() => setOpenMenu(null)}>
<<<<<<< HEAD
              <button
                type="button"
                className={cx(
                  "flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold transition hover:bg-white/10",
=======
              <motion.button
                type="button"
                className={cx(
                  "flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold transition-all duration-moderate hover:bg-white/10",
>>>>>>> cbcf71b (Initial commit)
                  isSectionActive(menu.items) && "text-hydrogen-300"
                )}
                aria-expanded={openMenu === menu.label}
                aria-haspopup="true"
                onClick={() => setOpenMenu(openMenu === menu.label ? null : menu.label)}
                onFocus={() => setOpenMenu(menu.label)}
                onMouseEnter={() => setOpenMenu(menu.label)}
<<<<<<< HEAD
              >
                {menu.label}
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>
              {openMenu === menu.label ? (
                <div className="absolute left-0 top-full mt-2 w-72 rounded-lg border border-line bg-white p-2 text-ink-950 shadow-academic">
                  {menu.items.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        cx(
                          "block rounded-md px-3 py-2 text-sm font-semibold hover:bg-paper",
                          isActive && "bg-hydrogen-400/12 text-copper-700"
                        )
                      }
                      onClick={() => setOpenMenu(null)}
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              ) : null}
=======
                animate={openMenu === menu.label ? { backgroundColor: "rgba(255,255,255,0.08)" } : {}}
                transition={{ duration: 0.2 }}
              >
                {menu.label}
                <motion.div
                  animate={openMenu === menu.label ? { rotate: 180 } : { rotate: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {openMenu === menu.label ? (
                  <motion.div
                    className="absolute left-0 top-full mt-1 w-72 rounded-lg border border-hydrogen-500/20 bg-gradient-to-br from-ink-800/98 to-ink-900/98 p-2 text-white shadow-elevation-2 backdrop-blur-md"
                    variants={dropdownVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    {menu.items.map((item, index) => (
                      <motion.div
                        key={item.to}
                        initial={reduceMotion ? {} : { opacity: 0, x: -4 }}
                        animate={reduceMotion ? {} : { opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03 }}
                      >
                        <NavLink
                          to={item.to}
                          className={({ isActive }) =>
                            cx(
                              "block rounded-md px-3 py-2.5 text-sm font-semibold transition-all duration-moderate hover:bg-hydrogen-400/15 hover:text-hydrogen-300",
                              isActive && "bg-hydrogen-400/20 text-hydrogen-300"
                            )
                          }
                          onClick={() => setOpenMenu(null)}
                        >
                          {item.label}
                        </NavLink>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : null}
              </AnimatePresence>
>>>>>>> cbcf71b (Initial commit)
            </div>
          ))}
          {topLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
<<<<<<< HEAD
                cx("rounded-md px-3 py-2 text-sm font-semibold transition hover:bg-white/10", isActive && "text-hydrogen-300")
=======
                cx("rounded-md px-3 py-2 text-sm font-semibold transition-all duration-moderate hover:bg-white/10", isActive && "text-hydrogen-300")
>>>>>>> cbcf71b (Initial commit)
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

<<<<<<< HEAD
        <button
=======
        <motion.button
>>>>>>> cbcf71b (Initial commit)
          type="button"
          className="rounded-md p-2 text-white hover:bg-white/10 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
<<<<<<< HEAD
        >
          {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </nav>

      {mobileOpen ? (
        <div className="border-t border-white/10 px-4 pb-5 lg:hidden">
          {dropdowns.map((menu) => (
            <div key={menu.label} className="mt-4">
              <p className="px-2 text-xs font-semibold uppercase tracking-[0.2em] text-hydrogen-300">{menu.label}</p>
              <div className="mt-2 grid gap-1">
                {menu.items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cx("rounded-md px-2 py-2 text-sm font-semibold hover:bg-white/10", isActive && "bg-white/10 text-hydrogen-300")
                    }
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
          <div className="mt-4 grid gap-1">
            {topLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cx("rounded-md px-2 py-2 text-sm font-semibold hover:bg-white/10", isActive && "bg-white/10 text-hydrogen-300")
                }
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      ) : null}
=======
          whileTap={{ scale: 0.95 }}
        >
          <AnimatePresence mode="wait">
            {mobileOpen ? (
              <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                <X className="h-6 w-6" aria-hidden="true" />
              </motion.div>
            ) : (
              <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                <Menu className="h-6 w-6" aria-hidden="true" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="border-t border-hydrogen-500/10 px-4 pb-5 lg:hidden bg-gradient-to-b from-ink-900/50 to-ink-950"
            initial={reduceMotion ? {} : { opacity: 0, height: 0 }}
            animate={reduceMotion ? {} : { opacity: 1, height: "auto" }}
            exit={reduceMotion ? {} : { opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {dropdowns.map((menu) => (
              <motion.div
                key={menu.label}
                initial={reduceMotion ? {} : { opacity: 0 }}
                animate={reduceMotion ? {} : { opacity: 1 }}
                transition={{ delay: 0.05 }}
              >
                <button
                  type="button"
                  className="mt-4 w-full rounded-md px-2 py-2 text-left text-xs font-semibold uppercase tracking-[0.2em] text-hydrogen-400 hover:bg-white/5 transition-colors"
                  onClick={() => setExpandedMobileMenu(expandedMobileMenu === menu.label ? null : menu.label)}
                  aria-expanded={expandedMobileMenu === menu.label}
                >
                  <span className="flex items-center justify-between">
                    {menu.label}
                    <motion.div
                      animate={expandedMobileMenu === menu.label ? { rotate: 180 } : { rotate: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </motion.div>
                  </span>
                </button>

                <AnimatePresence>
                  {expandedMobileMenu === menu.label && (
                    <motion.div
                      className="mt-2 grid gap-1"
                      initial={reduceMotion ? {} : { opacity: 0, height: 0 }}
                      animate={reduceMotion ? {} : { opacity: 1, height: "auto" }}
                      exit={reduceMotion ? {} : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {menu.items.map((item) => (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          className={({ isActive }) =>
                            cx(
                              "rounded-md px-2 py-2 text-sm font-semibold hover:bg-white/10 transition-colors",
                              isActive && "bg-hydrogen-400/20 text-hydrogen-300"
                            )
                          }
                          onClick={() => {
                            setMobileOpen(false);
                            setExpandedMobileMenu(null);
                          }}
                        >
                          {item.label}
                        </NavLink>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
            <motion.div
              className="mt-4 grid gap-1"
              initial={reduceMotion ? {} : { opacity: 0 }}
              animate={reduceMotion ? {} : { opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {topLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    cx("rounded-md px-2 py-2 text-sm font-semibold hover:bg-white/10 transition-colors", isActive && "bg-hydrogen-400/20 text-hydrogen-300")
                  }
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
>>>>>>> cbcf71b (Initial commit)
    </header>
  );
}
