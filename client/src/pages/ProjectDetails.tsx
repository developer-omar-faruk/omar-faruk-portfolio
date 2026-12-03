import { Link, useParams } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { PROJECTS, backendUrl, projectUrl } from "../data/projects";
import { Reveal } from "../components/ui/Reveal";
import { BigCta } from "../components/sections/BigCta";
import NotFound from "./NotFound";

/**
 * Project details page — real data only, from data/projects.ts.
 * No invented features, clients, or results. The visual is a demo
 * image, labelled as such.
 */
export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return <NotFound />;
  const project = PROJECTS[index];
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <>
      <article className="mx-auto max-w-7xl px-5 pb-24 pt-36 sm:px-6 sm:pt-44">
        <Reveal>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-neutral-300 hover:border-neutral-500 hover:text-white"
          >
            <FiArrowLeft aria-hidden="true" /> Back to Work
          </Link>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-pink">
            <span className="whitespace-nowrap">
              <span aria-hidden="true" className="mr-2 inline-block h-2 w-2 rounded-full bg-pink" />
              {project.category}
            </span>{" "}
            · {project.year}
          </p>
          <h1 className="mt-4 max-w-4xl text-5xl leading-[1.02] sm:text-7xl">{project.name}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-neutral-300">{project.what}</p>
        </Reveal>

        <Reveal className="mt-10">
          <img
            src={project.image}
            alt={`${project.name} — demo visual, not a client screenshot`}
            className="aspect-[16/7] w-full rounded-3xl border border-line object-cover"
          />
          <p className="mt-3 text-xs text-muted-2">
            Demo visual — a stand-in image made for this portfolio, not a client screenshot.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <h2 className="text-2xl sm:text-3xl">What was built.</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-300">{project.built}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={projectUrl(project)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-base font-semibold text-black hover:bg-neutral-200"
              >
                <FaGithub aria-hidden="true" /> View on GitHub <FiArrowRight aria-hidden="true" />
              </a>
              {project.repo === "ELYSIAN-RAIMENT" && (
                <a
                  href={backendUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-base font-semibold text-white hover:border-neutral-500"
                >
                  Backend repo <FiArrowRight aria-hidden="true" />
                </a>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-2">
            <div className="rounded-3xl border border-line bg-ink-2 p-7">
              <h2 className="text-xl">Tech stack</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s} className="rounded-full bg-ink-3 px-3 py-1.5 text-sm text-neutral-200">
                    {s}
                  </li>
                ))}
              </ul>
              <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Category</dt>
                  <dd className="font-semibold text-white">{project.category}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Year</dt>
                  <dd className="font-semibold text-white">{project.year}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Repo</dt>
                  <dd className="font-semibold text-white">{project.repo}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>

        <nav aria-label="More projects" className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
          <Link
            to={`/work/${prev.slug}`}
            className="group rounded-3xl border border-line bg-ink-2 p-6 transition-colors hover:border-neutral-500"
          >
            <span className="text-sm text-muted">← Previous project</span>
            <span className="mt-2 block text-xl font-bold text-white group-hover:text-pink">{prev.name}</span>
          </Link>
          <Link
            to={`/work/${next.slug}`}
            className="group rounded-3xl border border-line bg-ink-2 p-6 text-right transition-colors hover:border-neutral-500"
          >
            <span className="text-sm text-muted">Next project →</span>
            <span className="mt-2 block text-xl font-bold text-white group-hover:text-pink">{next.name}</span>
          </Link>
        </nav>
      </article>
      <BigCta />
    </>
  );
}
