import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiArrowRight, FiSearch } from "react-icons/fi";
import { CATEGORIES, PROJECTS, backendUrl, projectUrl, type ProjectCategory } from "../data/projects";
import { Reveal } from "./Reveal";

export default function Work() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProjectCategory>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const inCategory = category === "All" || p.category === category;
      const inQuery =
        q === "" ||
        p.name.toLowerCase().includes(q) ||
        p.what.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return inCategory && inQuery;
    });
  }, [query, category]);

  return (
    <section id="work" aria-labelledby="work-heading" className="mx-auto max-w-6xl px-5 py-20 sm:px-6">
      <Reveal>
        <p className="text-sm font-semibold tracking-wide text-pink">Work</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
          <h2 id="work-heading" className="max-w-xl text-4xl sm:text-5xl">
            Real projects. Real code. No mockups pretending to be clients.
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-muted">
            Every project below is on my GitHub. Open the repo, read the code, and judge the work for yourself.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative w-full max-w-md">
          <span className="sr-only">Search projects</span>
          <FiSearch aria-hidden="true" className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-muted-2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects — try “cart”, “hospital”, “React”"
            className="w-full rounded-full border border-line bg-ink-2 py-3 pl-12 pr-5 text-base text-white placeholder:text-muted-2"
          />
        </label>
        <p className="text-sm text-muted" aria-live="polite">
          {filtered.length} of {PROJECTS.length} projects
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter projects by type">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
            className={
              category === c
                ? "rounded-full bg-white px-4 py-2 text-sm font-semibold text-black"
                : "rounded-full border border-line bg-transparent px-4 py-2 text-sm text-neutral-300 hover:border-neutral-500 hover:text-white"
            }
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-line bg-ink-2 p-8">
          <p className="text-xl font-semibold">Nothing matches “{query}”.</p>
          <p className="mt-2 text-muted">Try a shorter word, or clear the filter above.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-5 rounded-full bg-pink px-5 py-2.5 text-sm font-semibold text-white"
          >
            Show all projects
          </button>
        </div>
      ) : (
        <motion.ul layout className="mt-8 grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.li
                layout
                key={p.repo}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                whileHover={{ y: -4 }}
                className="flex flex-col rounded-3xl border border-line bg-ink-2 p-6 transition-colors hover:border-neutral-600"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-pink">
                      {p.category} · {p.year}
                    </p>
                    <h3 className="mt-2 text-2xl">{p.name}</h3>
                  </div>
                  <span className="shrink-0 rounded-full border border-line px-3 py-1 text-xs text-muted">
                    {p.stack[0]}
                  </span>
                </div>
                <p className="mt-3 text-base leading-relaxed text-neutral-300">{p.what}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.built}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-full bg-ink-3 px-3 py-1 text-xs text-neutral-300">
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
                  <a
                    href={projectUrl(p)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-neutral-200"
                  >
                    <FaGithub aria-hidden="true" /> View on GitHub
                    <FiArrowRight aria-hidden="true" />
                  </a>
                  {p.repo === "ELYSIAN-RAIMENT" && (
                    <a
                      href={backendUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-white hover:border-neutral-500"
                    >
                      Backend repo <FiArrowRight aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}

      <p className="mt-8 text-sm text-muted">
        More code on GitHub — 24 public repositories, including JavaScript practice, DOM work and earlier
        portfolio versions.{" "}
        <a
          href="https://github.com/developer-omar-faruk?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-white underline underline-offset-4"
        >
          See all repositories <FiArrowRight aria-hidden="true" />
        </a>
      </p>
    </section>
  );
}
