import { Link } from "react-router-dom";
import { FiArrowUp } from "react-icons/fi";

/* AW Media-style footer: giant wordmark, link columns, bottom bar. */
export function Footer() {
  return (
    <footer className="border-t border-line bg-ink-2">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-6">
        <p aria-hidden="true" className="select-none text-[clamp(3rem,11vw,9rem)] font-extrabold leading-none tracking-tight text-white/10">
          Omar Faruk<span className="text-pink/40">.</span>
        </p>
        <div className="mt-12 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-pink">Navigate</p>
            <ul className="mt-4 space-y-2 text-base text-muted">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/work" className="hover:text-white">Work</Link></li>
              <li><Link to="/services" className="hover:text-white">Services</Link></li>
              <li><Link to="/about" className="hover:text-white">About</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-pink">Contact</p>
            <ul className="mt-4 space-y-2 text-base text-muted">
              <li><a href="https://wa.me/8801624471890" target="_blank" rel="noreferrer" className="hover:text-white">WhatsApp — +880 1624-471890</a></li>
              <li><a href="mailto:mdomarfaruk1045@gmail.com" className="hover:text-white">mdomarfaruk1045@gmail.com</a></li>
              <li>Chandpur, Bangladesh</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-pink">Profiles</p>
            <ul className="mt-4 space-y-2 text-base text-muted">
              <li><a href="https://github.com/developer-omar-faruk" target="_blank" rel="noreferrer" className="hover:text-white">GitHub — developer-omar-faruk</a></li>
              <li><a href="https://www.linkedin.com/in/omar-faruk-dev" target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn — omar-faruk-dev</a></li>
              <li><a href="https://leetcode.com/u/MD_Omar_Faruk/" target="_blank" rel="noreferrer" className="hover:text-white">LeetCode — MD_Omar_Faruk</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 MD. Omar Faruk · Chandpur, Bangladesh</p>
          <p>
            Built with React, TypeScript, Tailwind CSS and Framer Motion. Design inspired by{" "}
            <a href="https://awmedia.marketing/" target="_blank" rel="noreferrer" className="text-white underline underline-offset-4">
              AW Media
            </a>
            , content is my own.
          </p>
          <Link to="/#top" className="inline-flex items-center gap-1 text-white underline underline-offset-4">
            Back to top <FiArrowUp aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
