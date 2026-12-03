import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiSearch } from "react-icons/fi";
import { CATEGORIES, PROJECTS, type ProjectCategory } from "../../data/projects";
import { SectionHead } from "../ui/SectionHead";
import { ProjectCard } from "../ui/ProjectCard";

/** Full work listing with search + category filter. */
export function WorkList() {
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
    <section id="work" aria-labelledby="work-heading" className="mx-auto max-w-7xl px-5 py-24 pt-36 sm:px-6 sm:pt-44">
      <SectionHead
        eyebrow="Work"
        title="Real projects. Real code."
        intro="Every project below is on my GitHub. Open the repo, read the code, and judge the work for yourself. Click any project for the full details. Card visuals are demo images — stand-ins, not client screenshots."
        id="work-heading"
      />

      <div className="mt-12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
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
        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                layout
                key={p.repo}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <p className="mt-10 text-sm text-muted">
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
