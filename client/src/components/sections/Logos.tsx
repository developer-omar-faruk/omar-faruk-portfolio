import { motion } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { SectionHead } from "../ui/SectionHead";

const DEMO_LOGOS = [
  {
    name: "Chandpur Coffee Co.",
    tag: "Wordmark demo",
    mark: (
      <span className="flex h-24 items-center justify-center rounded-2xl bg-white text-2xl font-extrabold tracking-tight text-black">
        Chandpur<span className="text-pink">.</span>
      </span>
    ),
  },
  {
    name: "NEXUS — block mark",
    tag: "Icon demo",
    mark: (
      <span className="flex h-24 items-center justify-center gap-1 rounded-2xl bg-ink-3">
        <span className="h-8 w-8 rounded-md bg-pink" aria-hidden="true" />
        <span className="h-8 w-8 rounded-md border-2 border-white" aria-hidden="true" />
        <span className="h-8 w-8 rounded-md bg-white" aria-hidden="true" />
      </span>
    ),
  },
  {
    name: "MediCare — cross mark",
    tag: "Icon demo",
    mark: (
      <span className="flex h-24 items-center justify-center rounded-2xl bg-white">
        <svg width="48" height="48" viewBox="0 0 48 48" role="img" aria-label="Demo cross logo">
          <rect x="18" y="6" width="12" height="36" rx="2" fill="#ff2e63" />
          <rect x="6" y="18" width="36" height="12" rx="2" fill="#0a0a0a" />
        </svg>
      </span>
    ),
  },
  {
    name: "LAK — monogram",
    tag: "Monogram demo",
    mark: (
      <span className="flex h-24 items-center justify-center rounded-2xl border border-line bg-ink-3 text-4xl font-extrabold tracking-tight text-white">
        L<span className="text-pink">A</span>K
      </span>
    ),
  },
];

export function Logos() {
  return (
    <section id="logos" aria-labelledby="logos-heading" className="border-y border-line bg-ink-2">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-6">
        <SectionHead
          eyebrow="Logo design"
          title="Demo logos."
          intro="These are demo designs made for this portfolio — not client work, and not copied from anyone. They show the style I work in: one idea, one colour, readable at small size."
          id="logos-heading"
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DEMO_LOGOS.map((logo, i) => (
            <Reveal key={logo.name} delay={i * 0.06}>
              <motion.li
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="h-full rounded-3xl border border-line bg-ink p-4 transition-colors hover:border-neutral-600"
              >
                {logo.mark}
                <p className="mt-4 font-semibold text-white">{logo.name}</p>
                <p className="text-sm text-muted">{logo.tag} — demo, not a client logo</p>
              </motion.li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
