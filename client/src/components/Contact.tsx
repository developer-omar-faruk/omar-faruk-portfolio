export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="mx-auto max-w-6xl px-5 py-20 sm:px-6">
      <p className="text-sm font-semibold tracking-wide text-pink">Contact</p>
      <h2 id="contact-heading" className="mt-3 max-w-3xl text-4xl sm:text-6xl">
        Need a website built? Or a developer on your team?
      </h2>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        I&rsquo;m looking for a job. If you have a role, a freelance project, or just a question about
        my work, message me — I reply myself, usually within a day.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <a
          href="https://wa.me/8801624471890?text=Hi%20Omar%2C%20I%20saw%20your%20portfolio."
          target="_blank"
          rel="noreferrer"
          className="rounded-3xl border border-line bg-ink-2 p-6 hover:border-neutral-500"
        >
          <p className="text-sm font-semibold text-muted">WhatsApp — fastest</p>
          <p className="mt-2 text-xl font-bold text-white">+880 1624-471890</p>
          <p className="mt-2 text-sm text-muted">Tap to open a chat. Say what you need built.</p>
        </a>
        <a
          href="mailto:mdomarfaruk1045@gmail.com?subject=Work%20enquiry%20—%20Omar%20Faruk"
          className="rounded-3xl border border-line bg-ink-2 p-6 hover:border-neutral-500"
        >
          <p className="text-sm font-semibold text-muted">Email</p>
          <p className="mt-2 break-all text-xl font-bold text-white">mdomarfaruk1045@gmail.com</p>
          <p className="mt-2 text-sm text-muted">For job offers and project briefs.</p>
        </a>
        <a
          href="https://github.com/developer-omar-faruk"
          target="_blank"
          rel="noreferrer"
          className="rounded-3xl border border-line bg-ink-2 p-6 hover:border-neutral-500"
        >
          <p className="text-sm font-semibold text-muted">GitHub</p>
          <p className="mt-2 text-xl font-bold text-white">developer-omar-faruk</p>
          <p className="mt-2 text-sm text-muted">24 public repos. Read the code before you hire me.</p>
        </a>
      </div>

      <p className="mt-8 text-base text-muted">
        Also on{" "}
        <a
          href="https://www.linkedin.com/in/omar-faruk-dev"
          target="_blank"
          rel="noreferrer"
          className="text-white underline underline-offset-4"
        >
          LinkedIn
        </a>{" "}
        and{" "}
        <a
          href="https://leetcode.com/u/MD_Omar_Faruk/"
          target="_blank"
          rel="noreferrer"
          className="text-white underline underline-offset-4"
        >
          LeetCode
        </a>
        .
      </p>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© 2026 MD. Omar Faruk · Chandpur, Bangladesh</p>
        <p>
          Built with React, TypeScript and Tailwind CSS. Design inspired by{" "}
          <a
            href="https://awmedia.marketing/"
            target="_blank"
            rel="noreferrer"
            className="text-white underline underline-offset-4"
          >
            AW Media
          </a>
          , content is my own.
        </p>
        <a href="#top" className="text-white underline underline-offset-4">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
