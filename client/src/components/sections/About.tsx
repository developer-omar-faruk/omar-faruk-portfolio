import { Reveal } from "../ui/Reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-6">
      <div className="grid gap-12 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-pink">
            <span className="whitespace-nowrap">
              <span aria-hidden="true" className="mr-2 inline-block h-2 w-2 rounded-full bg-pink" />
              About
            </span>
          </p>
          <h2 id="about-heading" className="mt-4 text-4xl leading-[1.02] sm:text-6xl">
            I&rsquo;m Omar Faruk, from Chandpur.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300">
            I graduated in Computer Science and Technology (CST). For the last two years I have been
            building websites — mostly React front ends, and now full MERN apps with a real back end.
            I am looking for a job where I can do this every day and keep getting better at it.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Outside code, I design logos and practise data structures and algorithms on LeetCode.
            If you hire me, you get the code, the design eye, and someone who checks their work
            before calling it done.
          </p>
        </Reveal>
        <dl className="space-y-4 lg:col-span-2">
          {[
            ["Based in", "Chandpur, Bangladesh"],
            ["Experience", "2 years building websites"],
            ["Education", "CST — Computer Science and Technology, graduated"],
            ["Looking for", "A full-time job — junior / MERN developer"],
            ["Languages", "Bengali, English"],
          ].map(([term, value], i) => (
            <Reveal key={term} delay={i * 0.05}>
              <div className="rounded-2xl border border-line bg-ink-2 px-5 py-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{term}</dt>
                <dd className="mt-1 text-base font-semibold text-white">{value}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
