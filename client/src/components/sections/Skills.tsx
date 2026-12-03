import { motion } from "framer-motion";
import { FaBrain, FaLaptopCode, FaPalette, FaServer } from "react-icons/fa";
import { Reveal } from "../ui/Reveal";
import { SectionHead } from "../ui/SectionHead";

const SKILL_GROUPS = [
  {
    icon: FaLaptopCode,
    title: "Front end",
    items: ["React", "JavaScript", "TypeScript", "Tailwind CSS", "Framer Motion", "HTML", "CSS"],
    note: "Most of my GitHub work lives here — shops, agency sites, dashboards.",
  },
  {
    icon: FaServer,
    title: "Back end",
    items: ["Node.js", "Express.js", "MongoDB", "Mongoose", "REST APIs", "JWT auth"],
    note: "ELYSIAN-RAIMENT is the clearest example: separate front-end and back-end repos.",
  },
  {
    icon: FaBrain,
    title: "Data structures & algorithms",
    items: ["Arrays & strings", "Linked lists", "Stacks & queues", "Trees", "Sorting & searching", "Hash maps"],
    note: "Practising on LeetCode — profile linked below. I study DSA because job interviews test it.",
  },
  {
    icon: FaPalette,
    title: "Design & tools",
    items: ["Logo design", "Graphics design", "Git & GitHub", "VS Code", "Vite", "Figma (basics)"],
    note: "Design work is demo work for now — see the logo section. No client logos claimed.",
  },
];

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-6">
      <SectionHead eyebrow="Skills" title="The stack I actually use." id="skills-heading" />
      <ul className="mt-12 grid gap-6 md:grid-cols-2">
        {SKILL_GROUPS.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.06}>
            <motion.li
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-full rounded-3xl border border-line bg-ink-2 p-7 transition-colors hover:border-neutral-600"
            >
              <g.icon aria-hidden="true" className="text-2xl text-pink" />
              <h3 className="mt-5 text-2xl">{g.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item} className="rounded-full bg-ink-3 px-3 py-1.5 text-sm text-neutral-200">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-muted">{g.note}</p>
            </motion.li>
          </Reveal>
        ))}
      </ul>
      <p className="mt-8 text-base text-muted">
        LeetCode:{" "}
        <a
          href="https://leetcode.com/u/MD_Omar_Faruk/"
          target="_blank"
          rel="noreferrer"
          className="text-white underline underline-offset-4"
        >
          leetcode.com/u/MD_Omar_Faruk
        </a>{" "}
        · GitHub:{" "}
        <a
          href="https://github.com/developer-omar-faruk"
          target="_blank"
          rel="noreferrer"
          className="text-white underline underline-offset-4"
        >
          github.com/developer-omar-faruk
        </a>
      </p>
    </section>
  );
}
