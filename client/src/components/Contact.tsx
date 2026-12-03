import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FiArrowUp } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { Reveal } from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="mx-auto max-w-6xl px-5 py-20 sm:px-6">
      <Reveal>
        <p className="text-sm font-semibold tracking-wide text-pink">Contact</p>
        <h2 id="contact-heading" className="mt-3 max-w-3xl text-4xl sm:text-6xl">
          Need a website built? Or a developer on your team?
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          I&rsquo;m looking for a job. If you have a role, a freelance project, or just a question about
          my work, message me — I reply myself, usually within a day.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <Reveal>
          <motion.a
            href="https://wa.me/8801624471890?text=Hi%20Omar%2C%20I%20saw%20your%20portfolio."
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="block h-full rounded-3xl border border-line bg-ink-2 p-6 transition-colors hover:border-neutral-500"
          >
            <FaWhatsapp aria-hidden="true" className="text-2xl text-pink" />
            <p className="mt-4 text-sm font-semibold text-muted">WhatsApp — fastest</p>
            <p className="mt-2 text-xl font-bold text-white">+880 1624-471890</p>
            <p className="mt-2 text-sm text-muted">Tap to open a chat. Say what you need built.</p>
          </motion.a>
        </Reveal>
        <Reveal delay={0.06}>
          <motion.a
            href="mailto:mdomarfaruk1045@gmail.com?subject=Work%20enquiry%20—%20Omar%20Faruk"
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="block h-full rounded-3xl border border-line bg-ink-2 p-6 transition-colors hover:border-neutral-500"
          >
            <FaEnvelope aria-hidden="true" className="text-2xl text-pink" />
            <p className="mt-4 text-sm font-semibold text-muted">Email</p>
            <p className="mt-2 break-all text-xl font-bold text-white">mdomarfaruk1045@gmail.com</p>
            <p className="mt-2 text-sm text-muted">For job offers and project briefs.</p>
          </motion.a>
        </Reveal>
        <Reveal delay={0.12}>
          <motion.a
            href="https://github.com/developer-omar-faruk"
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="block h-full rounded-3xl border border-line bg-ink-2 p-6 transition-colors hover:border-neutral-500"
          >
            <FaGithub aria-hidden="true" className="text-2xl text-pink" />
            <p className="mt-4 text-sm font-semibold text-muted">GitHub</p>
            <p className="mt-2 text-xl font-bold text-white">developer-omar-faruk</p>
            <p className="mt-2 text-sm text-muted">24 public repos. Read the code before you hire me.</p>
          </motion.a>
        </Reveal>
      </div>

      <p className="mt-8 flex flex-wrap items-center gap-2 text-base text-muted">
        Also on{" "}
        <a
          href="https://www.linkedin.com/in/omar-faruk-dev"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-white underline underline-offset-4"
        >
          <FaLinkedin aria-hidden="true" /> LinkedIn
        </a>{" "}
        and{" "}
        <a
          href="https://leetcode.com/u/MD_Omar_Faruk/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-white underline underline-offset-4"
        >
          <SiLeetcode aria-hidden="true" /> LeetCode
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
          Built with React, TypeScript, Tailwind CSS and Framer Motion. Design inspired by{" "}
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
        <a href="#top" className="inline-flex items-center gap-1 text-white underline underline-offset-4">
          Back to top <FiArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
