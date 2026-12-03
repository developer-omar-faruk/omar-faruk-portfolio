import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaPenNib, FaServer } from "react-icons/fa";
import { Reveal } from "../ui/Reveal";
import { SectionHead } from "../ui/SectionHead";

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

/* Two lanes — AW Media's comparison-table pattern, Omar's two ways of
   working (full-time job + freelance, both already in his copy). */
const LANES = [
  {
    lane: "Lane 1",
    title: "Full-time role",
    rows: [
      ["What you get", "A junior / MERN developer on your team, every day"],
      ["How we start", "A short call or WhatsApp message, then your interview process"],
      ["Stack", "React, TypeScript, Node.js, Express, MongoDB"],
      ["Best for", "Teams that need a developer who ships and keeps learning"],
    ],
  },
  {
    lane: "Lane 2",
    title: "Freelance project",
    rows: [
      ["What you get", "A finished website, code on GitHub, README on how to run it"],
      ["How we start", "Tell me the scope — I show you a plan and a timeline first"],
      ["Stack", "React front end, Express + Node API, MongoDB when it needs a database"],
      ["Best for", "A shop, landing page, or small app you need built and tested"],
    ],
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="border-y border-line bg-ink-2">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-6">
        <SectionHead
          eyebrow="Services"
          title="What I can build for you."
          intro="No fixed price list yet — every job is different. Tell me what you need and I will give you a straight answer on time and cost before I start."
          id="services-heading"
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <motion.li
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="h-full rounded-3xl border border-line bg-ink p-7 transition-colors hover:border-neutral-600"
              >
                <s.icon aria-hidden="true" className="text-2xl text-pink" />
                <h3 className="mt-5 text-2xl">{s.title}</h3>
                <p className="mt-1 text-sm font-semibold text-pink">{s.price}</p>
                <p className="mt-3 text-base leading-relaxed text-neutral-300">{s.body}</p>
                <ul className="mt-5 space-y-1.5">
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

        <Reveal className="mt-20">
          <h3 className="text-2xl sm:text-3xl">Two ways to work with me.</h3>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
            I&rsquo;m looking for a full-time job, and I also take on freelance projects. Same code,
            same care — the only thing that changes is how we start.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {LANES.map((lane, i) => (
            <Reveal key={lane.title} delay={i * 0.06}>
              <div className="h-full rounded-3xl border border-line bg-ink p-7">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-pink">{lane.lane}</p>
                <h4 className="mt-2 text-2xl">{lane.title}</h4>
                <dl className="mt-5 divide-y divide-line">
                  {lane.rows.map(([term, value]) => (
                    <div key={term} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                      <dt className="text-sm font-semibold text-white">{term}</dt>
                      <dd className="text-sm leading-relaxed text-muted">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
