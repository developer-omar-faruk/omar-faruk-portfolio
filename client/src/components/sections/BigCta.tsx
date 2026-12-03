import { FiArrowRight } from "react-icons/fi";
import { Reveal } from "../ui/Reveal";

/* Big closing CTA — AW Media's closing-call pattern, Omar's own words. */
export function BigCta() {
  return (
    <section aria-labelledby="cta-heading" className="border-t border-line bg-ink-2">
      <div className="mx-auto max-w-7xl px-5 py-24 text-center sm:px-6">
        <Reveal>
          <h2 id="cta-heading" className="mx-auto max-w-4xl text-4xl leading-[1.02] sm:text-6xl">
            Ready to hire a developer who <span className="text-pink">ships?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
            If you have a role, a freelance project, or just a question about my work, message me —
            I reply myself, usually within a day.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/8801624471890?text=Hi%20Omar%2C%20I%20saw%20your%20portfolio."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-black hover:bg-neutral-200"
            >
              WhatsApp me <FiArrowRight aria-hidden="true" />
            </a>
            <a
              href="mailto:mdomarfaruk1045@gmail.com?subject=Work%20enquiry%20—%20Omar%20Faruk"
              className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-base font-semibold text-white hover:border-neutral-500"
            >
              Email me
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
