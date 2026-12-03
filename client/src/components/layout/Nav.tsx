import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

/* AW Media pattern: a floating pill nav that stays on scroll and firms
   up (solid background + shadow) once you scroll. Their "Book a Call"
   button is a white pill — Omar's "Hire me" matches it. */
const ROUTE_LINKS = [
  { label: "Work", to: "/work" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const HASH_LINKS = [
  { label: "Skills", href: "/#skills" },
  { label: "Logos", href: "/#logos" },
];

function linkClass({ isActive }: { isActive: boolean }) {
  return `rounded-full px-3.5 py-2 text-sm transition ${
    isActive ? "bg-ink-3 text-white" : "text-neutral-300 hover:bg-ink-3 hover:text-white"
  }`;
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Main navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border bg-ink/90 backdrop-blur transition-all duration-200 ${
          scrolled ? "border-neutral-600 py-1.5 shadow-xl shadow-black/50" : "border-line py-2"
        } pl-5 pr-2`}
      >
        <Link to="/" className="flex items-baseline gap-2 text-white">
          <span className="text-lg font-bold tracking-tight">
            Omar Faruk<span className="text-pink">.</span>
          </span>
          <span className="hidden text-xs text-muted sm:inline">MERN Developer</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {ROUTE_LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} className={linkClass}>
                {l.label}
              </NavLink>
            </li>
          ))}
          {HASH_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-3.5 py-2 text-sm text-neutral-300 transition hover:bg-ink-3 hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-neutral-200 sm:inline-block"
          >
            Hire me
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-white transition hover:border-neutral-500 lg:hidden"
          >
            {open ? <FiX aria-hidden="true" className="text-lg" /> : <FiMenu aria-hidden="true" className="text-lg" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-7xl rounded-3xl border border-line bg-ink-2 p-3 lg:hidden"
          >
            <ul className="flex flex-col">
              <li>
                <Link to="/" onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-base text-white hover:bg-ink-3">
                  Home
                </Link>
              </li>
              {ROUTE_LINKS.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-base text-white hover:bg-ink-3">
                    {l.label}
                  </NavLink>
                </li>
              ))}
              {HASH_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-base text-white hover:bg-ink-3">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="mt-2 block rounded-2xl bg-white px-4 py-3 text-center text-base font-semibold text-black"
                >
                  Hire me
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
