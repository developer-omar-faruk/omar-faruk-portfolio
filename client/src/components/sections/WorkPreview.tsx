import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { PROJECTS } from "../../data/projects";
import { Reveal } from "../ui/Reveal";
import { SectionHead } from "../ui/SectionHead";
import { ProjectCard } from "../ui/ProjectCard";

/**
 * Work preview on the home page. AW Media leads with one full-width
 * case card, then a grid — same rhythm here, Omar's projects.
 */
export function WorkPreview() {
  const [featured, ...rest] = PROJECTS;
  return (
    <section id="work" aria-labelledby="work-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead
          eyebrow="Recent work"
          title="Sites I built. Code you can read."
          id="work-heading"
        />
        <Reveal delay={0.1}>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-white hover:border-neutral-500"
          >
            See all <FiArrowRight aria-hidden="true" />
          </Link>
        </Reveal>
      </div>

      <Reveal className="mt-12">
        <ProjectCard project={featured} featured />
      </Reveal>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.slice(0, 2).map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.06}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10 text-center">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-base font-semibold text-black hover:bg-neutral-200"
        >
          See all 7 projects <FiArrowRight aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  );
}
