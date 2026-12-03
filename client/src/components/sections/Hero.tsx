import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { PROJECTS } from "../../data/projects";
import { fadeUp } from "../../lib/motion";
import { CountUp } from "../ui/CountUp";
import { Marquee } from "../ui/Marquee";

/**
 * Hero — AW Media's hero pattern from the screenshot: centred eyebrow,
 * giant centred headline, short centred subcopy, two centred buttons
 * (white pill primary + dark outline secondary), then a featured-build
 * card and a scrolling strip. The background is a self-made demo video
 * (assets/demo/hero-bg.mp4, 67 KB, 8 s loop) — no stock, no AW Media
 * assets. Desktop only, never on reduced-motion or data-saver, poster
 * image fallback on mobile or if the video fails. Dark overlays keep
 * the text readable; subtle parallax on scroll.
 */
function useHeroVideo() {
  const [failed, setFailed] = useState(false);
  // Decided during render, not in an effect: video only on desktop,
  // never on reduced-motion or data-saver.
  const [showVideo] = useState(() => {
    if (typeof window === "undefined") return false;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    return !isMobile && !reducedMotion && !saveData;
  });
  return { showVideo: showVideo && !failed, onVideoError: () => setFailed(true) };
}

const STACK_STRIP = [
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "MongoDB",
  "Tailwind CSS",
  "Framer Motion",
  "REST APIs",
  "Git & GitHub",
  "Vite",
];

export function Hero() {
  const { showVideo, onVideoError } = useHeroVideo();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const featured = PROJECTS[0];

  return (
    <section id="top" ref={ref} className="relative overflow-hidden">
      <motion.div aria-hidden="true" style={{ y: mediaY, scale: mediaScale }} className="absolute inset-0">
        {showVideo ? (
          <video
            className="h-full w-full object-cover opacity-70"
            muted
            loop
            autoPlay
            playsInline
            preload="metadata"
            poster="/assets/demo/hero-poster.jpg"
            onError={onVideoError}
          >
            <source src="/assets/demo/hero-bg.mp4" type="video/mp4" />
          </video>
        ) : (
          <img src="/assets/demo/hero-poster.jpg" alt="" className="h-full w-full object-cover opacity-70" />
        )}
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-black/60" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-36 text-center sm:px-6 sm:pt-44">
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="text-sm font-semibold uppercase tracking-[0.18em] text-pink"
        >
          <span className="whitespace-nowrap">
            <span aria-hidden="true" className="mr-2 inline-block h-2 w-2 rounded-full bg-pink" />
            MERN
          </span>{" "}
          Stack Developer · Chandpur, Bangladesh
        </motion.p>
        {/* No clip/mask on the heading: opacity + small rise only, fully visible in <0.6s. */}
        <motion.h1
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
          className="mx-auto mt-5 max-w-5xl text-[clamp(2.9rem,8.5vw,7rem)] leading-[0.98]"
        >
          I build websites
          <br />
          that <span className="text-pink">work.</span>
        </motion.h1>
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300 sm:text-xl"
        >
          MERN stack developer — MongoDB, Express, React, Node.js. Two years building real sites:
          shops, a hospital site, a gaming store, agency sites. I also design logos and practise data
          structures and algorithms.
        </motion.p>
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
          className="mt-9 flex flex-wrap justify-center gap-3"
        >
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-black hover:bg-neutral-200"
            >
              See my work <FiArrowRight aria-hidden="true" />
            </Link>
          </motion.div>
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/40 px-7 py-3.5 text-base font-semibold text-white backdrop-blur hover:border-white"
            >
              Hire me — I&rsquo;m looking for a job
            </Link>
          </motion.div>
        </motion.div>

        {/* Stats band — AW Media's stat-row pattern, Omar's real numbers. */}
        <motion.dl
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.32, ease: "easeOut" }}
          className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line text-left sm:grid-cols-4"
        >
          {[
            { value: <CountUp to={2} />, label: "years building websites" },
            { value: <CountUp to={7} />, label: "projects featured here" },
            { value: <CountUp to={24} />, label: "public repos on GitHub" },
            { value: "CST", label: "Computer Science & Technology, graduated" },
          ].map((s) => (
            <div key={s.label} className="bg-ink-2/90 px-5 py-6 backdrop-blur">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-bold text-white sm:text-4xl">{s.value}</dd>
              <dd className="mt-1 text-sm text-muted">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
        <p className="mt-4 text-xs text-muted-2">
          Repo count checked on GitHub, December 2026. No inflated numbers here.
        </p>

        {/* Featured build — AW Media's "Recent Build" card pattern. */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
          className="mx-auto mt-14 max-w-5xl text-left"
        >
          <p className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-pink">
            Recent build · Newest work
          </p>
          <Link
            to={`/work/${featured.slug}`}
            className="group mt-5 block overflow-hidden rounded-3xl border border-line bg-ink-2/90 backdrop-blur transition-colors hover:border-neutral-500"
          >
            <span className="relative block">
              <img
                src={featured.image}
                alt={`${featured.name} — demo visual, not a client screenshot`}
                className="aspect-[16/7] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition group-hover:gap-3">
                View the build <FiArrowRight aria-hidden="true" />
              </span>
            </span>
            <span className="block p-6 sm:p-8">
              <span className="block text-2xl font-bold text-white sm:text-3xl">{featured.name}</span>
              <span className="mt-2 block text-base leading-relaxed text-muted">{featured.what}</span>
              <span className="mt-1 block text-xs text-muted-2">Demo visual above — a stand-in image, not a client screenshot.</span>
              <span className="mt-4 flex flex-wrap gap-2">
                {featured.stack.map((s) => (
                  <span key={s} className="rounded-full bg-ink-3 px-3 py-1 text-xs text-neutral-300">
                    {s}
                  </span>
                ))}
              </span>
            </span>
          </Link>
        </motion.div>
      </div>

      <div className="relative">
        <Marquee items={STACK_STRIP} label="The stack Omar builds with" />
      </div>
    </section>
  );
}
