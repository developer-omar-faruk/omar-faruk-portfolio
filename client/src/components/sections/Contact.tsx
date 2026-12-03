import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { Reveal } from "../ui/Reveal";
import { SectionHead } from "../ui/SectionHead";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-6">
      <SectionHead
        eyebrow="Contact"
        title="Need a website built? Or a developer on your team?"
        intro="I’m looking for a job. If you have a role, a freelance project, or just a question about my work, message me — I reply myself, usually within a day."
        id="contact-heading"
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <Reveal>
          <motion.a
            href="https://wa.me/8801624471890?text=Hi%20Omar%2C%20I%20saw%20your%20portfolio."
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="block h-full rounded-3xl border border-line bg-ink-2 p-7 transition-colors hover:border-neutral-500"
          >
            <FaWhatsapp aria-hidden="true" className="text-2xl text-pink" />
            <p className="mt-5 text-sm font-semibold text-muted">WhatsApp — fastest</p>
            <p className="mt-2 text-xl font-bold text-white">+880 1624-471890</p>
            <p className="mt-2 text-sm text-muted">Tap to open a chat. Say what you need built.</p>
          </motion.a>
        </Reveal>
        <Reveal delay={0.06}>
          <motion.a
            href="mailto:mdomarfaruk1045@gmail.com?subject=Work%20enquiry%20—%20Omar%20Faruk"
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="block h-full rounded-3xl border border-line bg-ink-2 p-7 transition-colors hover:border-neutral-500"
          >
            <FaEnvelope aria-hidden="true" className="text-2xl text-pink" />
            <p className="mt-5 text-sm font-semibold text-muted">Email</p>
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
            className="block h-full rounded-3xl border border-line bg-ink-2 p-7 transition-colors hover:border-neutral-500"
          >
            <FaGithub aria-hidden="true" className="text-2xl text-pink" />
            <p className="mt-5 text-sm font-semibold text-muted">GitHub</p>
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
