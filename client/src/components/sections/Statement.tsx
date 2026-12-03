import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { Reveal } from "../ui/Reveal";

/**
 * Big statement section — AW Media's statement layout from the
 * screenshot: huge headline on the left, supporting copy on the right.
 * Wording is Omar's own.
 */
export function Statement() {
  return (
    <section aria-labelledby="statement-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
        <Reveal className="lg:col-span-3">
          <h2 id="statement-heading" className="text-4xl leading-[1.02] sm:text-6xl">
            Real projects. Real code. No mockups pretending to be clients.
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-2">
          <p className="text-lg leading-relaxed text-muted">
            Every project on this site links to its real GitHub repo. Open it, read the code, and judge
            the work for yourself — that is the whole point of this portfolio.
          </p>
          <Link
            to="/work"
            className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-white underline underline-offset-4 hover:text-pink"
          >
            See all 7 projects <FiArrowRight aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
