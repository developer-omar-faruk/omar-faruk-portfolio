import { motion } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { SectionHead } from "../ui/SectionHead";

/* AW Media's numbered "why choose us" pattern, reasons from Omar's copy. */
const REASONS = [
  {
    n: "01",
    title: "Real code, not mockups.",
    body: "Every project here links to its real GitHub repo. Open it, read the code, and judge the work for yourself.",
  },
  {
    n: "02",
    title: "Tested before handover.",
    body: "I code, run it, fix the bugs, and check it on phone and PC before I call it done.",
  },
  {
    n: "03",
    title: "You get the code.",
    body: "Finished code pushed to GitHub, with a README on how to run it. You own it — I don't lock it away.",
  },
  {
    n: "04",
    title: "You talk to me, not a sales team.",
    body: "Message me on WhatsApp or email — I reply myself, usually within a day.",
  },
];

export function WhyHire() {
  return (
    <section aria-labelledby="why-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-6">
      <SectionHead eyebrow="Why hire me" title="Four reasons to say yes." id="why-heading" />
      <ol className="mt-12 grid gap-6 md:grid-cols-2">
        {REASONS.map((r, i) => (
          <Reveal key={r.n} delay={i * 0.06}>
            <motion.li
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-full rounded-3xl border border-line bg-ink-2 p-7 transition-colors hover:border-neutral-600"
            >
              <p className="text-sm font-bold text-pink">{r.n}</p>
              <h3 className="mt-3 text-2xl">{r.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted">{r.body}</p>
            </motion.li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
