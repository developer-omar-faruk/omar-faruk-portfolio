import { Reveal } from "../ui/Reveal";
import { SectionHead } from "../ui/SectionHead";

/* AW Media's "How we work" pattern: giant step numbers in rows. */
const STEPS = [
  {
    n: "01",
    title: "Tell me what you need",
    body: "A short call or WhatsApp message. What is the site for, who uses it, and what must it do? I ask questions before I quote.",
  },
  {
    n: "02",
    title: "I show you the plan",
    body: "Pages, features, and a straight timeline. You approve it before I write code — no surprises halfway through.",
  },
  {
    n: "03",
    title: "I build and test it",
    body: "I code, run it, fix the bugs, and check it on phone and PC. You see progress as I go, part by part.",
  },
  {
    n: "04",
    title: "You get the code",
    body: "Finished code pushed to GitHub, with a README on how to run it. You own it — I don't lock it away.",
  },
];

export function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-6">
      <SectionHead
        eyebrow="How I work"
        title="Four steps. No wasted weeks."
        id="process-heading"
      />
      <ol className="mt-12">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.05}>
            <li className="grid gap-2 border-t border-line py-8 sm:grid-cols-[8rem_1fr_2fr] sm:items-baseline sm:gap-6">
              <span className="text-5xl font-extrabold leading-none text-pink sm:text-6xl">{s.n}</span>
              <h3 className="text-2xl sm:text-3xl">{s.title}</h3>
              <p className="max-w-xl text-base leading-relaxed text-muted">{s.body}</p>
            </li>
          </Reveal>
        ))}
        <li aria-hidden="true" className="border-t border-line" />
      </ol>
    </section>
  );
}
