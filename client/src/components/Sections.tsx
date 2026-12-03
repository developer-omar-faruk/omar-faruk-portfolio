import { motion } from "framer-motion";
import { FaBrain, FaCode, FaLaptopCode, FaPalette, FaPenNib, FaServer } from "react-icons/fa";
import { Reveal } from "./Reveal";

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-16 pt-32 sm:px-6 sm:pt-40">
      <motion.p
        {...fadeUp}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="text-sm font-semibold tracking-wide text-pink"
      >
        MD. Omar Faruk · Chandpur, Bangladesh
      </motion.p>
      {/* No clip/mask on the heading: opacity + small rise only, fully visible in <0.6s. */}
      <motion.h1
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
        className="mt-4 max-w-4xl text-5xl sm:text-7xl lg:text-8xl"
      >
        I build websites that work. Front end, API, database.
      </motion.h1>
      <motion.p
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
        className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
      >
        MERN stack developer — MongoDB, Express, React, Node.js. Two years building real sites:
        shops, a hospital site, a gaming store, agency sites. I also design logos and practise data
        structures and algorithms.
      </motion.p>
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
        className="mt-8 flex flex-wrap gap-3"
      >
        <motion.a
          href="#work"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="rounded-full bg-pink px-6 py-3 text-base font-semibold text-white hover:bg-pink-dark"
        >
          See my work
        </motion.a>
        <motion.a
          href="#contact"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="rounded-full border border-line px-6 py-3 text-base font-semibold text-white hover:border-neutral-500"
        >
          Hire me — I&rsquo;m looking for a job
        </motion.a>
      </motion.div>

      <motion.dl
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.32, ease: "easeOut" }}
        className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-4"
      >
        {[
          ["2 years", "building websites"],
          ["7", "projects featured here"],
          ["24", "public repos on GitHub"],
          ["CST", "Computer Science & Technology, graduated"],
        ].map(([value, label]) => (
          <div key={label} className="bg-ink-2 px-5 py-6">
            <dt className="sr-only">{label}</dt>
            <dd className="text-2xl font-bold text-white">{value}</dd>
            <dd className="mt-1 text-sm text-muted">{label}</dd>
          </div>
        ))}
      </motion.dl>
      <p className="mt-4 text-xs text-muted-2">
        Repo count checked on GitHub, December 2026. No inflated numbers here.
      </p>
    </section>
  );
}

const SERVICES = [
  {
    icon: FaCode,
    title: "MERN web apps",
    price: "From discussion — tell me the scope",
    body: "Full app, not just a landing page. React front end, Express + Node API, MongoDB database. Login, forms, admin pages, and a database that actually saves data.",
    points: ["Auth and user roles", "CRUD and dashboards", "Deployed, not just localhost"],
  },
  {
    icon: FaLaptopCode,
    title: "React front end",
    price: "Landing pages, shops, dashboards",
    body: "Fast, responsive sites in React + Tailwind. Search, filters, cart, forms — the parts users actually click.",
    points: ["Mobile-first, 390px up", "Search + filter that works", "Framer Motion, used sparingly"],
  },
  {
    icon: FaServer,
    title: "Backend & APIs",
    price: "REST APIs with Express + MongoDB",
    body: "Endpoints with validation, auth, and proper error handling. I test the API before I hand it over.",
    points: ["JWT auth, hashed passwords", "Input validation on the server", "Clear API docs in the README"],
  },
  {
    icon: FaPenNib,
    title: "Logo & graphics design",
    price: "Demo work shown below",
    body: "Logos and simple brand marks. I design in vector style so a logo stays sharp at any size, and I hand over the files you need.",
    points: ["Wordmark + icon", "Colour and spacing rules", "Files for web and print"],
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="border-t border-line bg-ink-2">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-pink">Services</p>
          <h2 id="services-heading" className="mt-3 max-w-2xl text-4xl sm:text-5xl">
            What I can build for you.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            No fixed price list yet — every job is different. Tell me what you need and I will give you a
            straight answer on time and cost before I start.
          </p>
        </Reveal>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <motion.li
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="h-full rounded-3xl border border-line bg-ink p-6 transition-colors hover:border-neutral-600"
              >
                <s.icon aria-hidden="true" className="text-2xl text-pink" />
                <h3 className="mt-4 text-2xl">{s.title}</h3>
                <p className="mt-1 text-sm font-semibold text-pink">{s.price}</p>
                <p className="mt-3 text-base leading-relaxed text-neutral-300">{s.body}</p>
                <ul className="mt-4 space-y-1.5">
                  {s.points.map((pt) => (
                    <li key={pt} className="text-sm text-muted">
                      — {pt}
                    </li>
                  ))}
                </ul>
              </motion.li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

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
    <section id="skills" aria-labelledby="skills-heading" className="mx-auto max-w-6xl px-5 py-20 sm:px-6">
      <Reveal>
        <p className="text-sm font-semibold tracking-wide text-pink">Skills</p>
        <h2 id="skills-heading" className="mt-3 text-4xl sm:text-5xl">The stack I actually use.</h2>
      </Reveal>
      <ul className="mt-10 grid gap-5 md:grid-cols-2">
        {SKILL_GROUPS.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.06}>
            <motion.li
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-full rounded-3xl border border-line bg-ink-2 p-6 transition-colors hover:border-neutral-600"
            >
              <g.icon aria-hidden="true" className="text-2xl text-pink" />
              <h3 className="mt-4 text-2xl">{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item} className="rounded-full bg-ink-3 px-3 py-1.5 text-sm text-neutral-200">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-muted">{g.note}</p>
            </motion.li>
          </Reveal>
        ))}
      </ul>
      <p className="mt-6 text-base text-muted">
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
    <section id="logos" aria-labelledby="logos-heading" className="border-t border-line bg-ink-2">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-pink">Logo design</p>
          <h2 id="logos-heading" className="mt-3 text-4xl sm:text-5xl">Demo logos.</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            These are demo designs made for this portfolio — not client work, and not copied from anyone.
            They show the style I work in: one idea, one colour, readable at small size.
          </p>
        </Reveal>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
    <section aria-labelledby="process-heading" className="mx-auto max-w-6xl px-5 py-20 sm:px-6">
      <Reveal>
        <p className="text-sm font-semibold tracking-wide text-pink">How I work</p>
        <h2 id="process-heading" className="mt-3 text-4xl sm:text-5xl">Four steps. No wasted weeks.</h2>
      </Reveal>
      <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.06}>
            <motion.li
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-full rounded-3xl border border-line bg-ink-2 p-6 transition-colors hover:border-neutral-600"
            >
              <p className="text-sm font-bold text-pink">{s.n}</p>
              <h3 className="mt-3 text-xl">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            </motion.li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-line bg-ink-2">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <p className="text-sm font-semibold tracking-wide text-pink">About</p>
            <h2 id="about-heading" className="mt-3 text-4xl sm:text-5xl">
              I&rsquo;m Omar Faruk, from Chandpur.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-300">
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
                <div className="rounded-2xl border border-line bg-ink px-5 py-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{term}</dt>
                  <dd className="mt-1 text-base font-semibold text-white">{value}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
