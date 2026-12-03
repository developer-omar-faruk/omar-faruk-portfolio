import { motion } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { CountUp } from "../ui/CountUp";
import { SectionHead } from "../ui/SectionHead";

/* AW Media's centred stats band ("450+ websites built. UK-wide."),
   with Omar's real numbers. */
const STATS = [
  { value: <CountUp to={7} />, label: "Projects featured", note: "Each one on GitHub, with the code to read." },
  { value: <CountUp to={24} />, label: "Public repos", note: "Checked on GitHub, December 2026." },
  { value: <CountUp to={2} />, label: "Years building", note: "Two years building real websites." },
  { value: "CST", label: "Graduated", note: "Computer Science & Technology." },
];

export function Stats() {
  return (
    <section aria-labelledby="stats-heading" className="border-y border-line bg-ink-2">
      <div className="mx-auto max-w-7xl px-5 py-24 text-center sm:px-6">
        <SectionHead
          align="center"
          eyebrow="By the numbers"
          title="7 projects built. Code on GitHub."
          intro="Shops, a hospital site, a gaming store, agency sites. Fully built when the project demands it — tested before handover, every time."
          id="stats-heading"
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="h-full rounded-3xl border border-line bg-ink p-7 text-left transition-colors hover:border-neutral-600"
              >
                <p className="text-4xl font-extrabold text-white sm:text-5xl">{s.value}</p>
                <p className="mt-2 text-base font-semibold text-white">{s.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.note}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
