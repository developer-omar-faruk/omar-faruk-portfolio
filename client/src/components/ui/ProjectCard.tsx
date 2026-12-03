import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { projectUrl, type Project } from "../../data/projects";

/**
 * AW Media's case-card pattern: a big image-led visual, then title,
 * story and tags. AW Media uses real project screenshots; Omar has
 * none, so the visual is a self-made demo image — labelled
 * "Demo visual" on the image itself and in the caption below.
 */
export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <motion.article
      layout
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ink-2 transition-colors hover:border-neutral-600"
    >
      <Link to={`/work/${project.slug}`} aria-label={`${project.name} — view details`} className="group relative block">
        <img
          src={project.image}
          alt={`${project.name} — demo visual, not a client screenshot`}
          loading="lazy"
          className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
            featured ? "aspect-[16/7]" : "aspect-[8/5]"
          }`}
        />
        <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          {project.category} · {project.year}
        </span>
        <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <FiArrowRight aria-hidden="true" />
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl">
          <Link to={`/work/${project.slug}`} className="hover:text-pink">
            {project.name}
          </Link>
        </h3>
        <p className="mt-3 text-base leading-relaxed text-neutral-300">{project.what}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.built}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.stack.map((s) => (
            <li key={s} className="rounded-full bg-ink-3 px-3 py-1 text-xs text-neutral-300">
              {s}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-muted-2">Demo visual above — a stand-in image, not a client screenshot.</p>
        <div className="mt-5 flex flex-wrap gap-3 border-t border-line pt-5">
          <Link
            to={`/work/${project.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-neutral-200"
          >
            View details <FiArrowRight aria-hidden="true" />
          </Link>
          <a
            href={projectUrl(project)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-white hover:border-neutral-500"
          >
            <FaGithub aria-hidden="true" /> GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}
