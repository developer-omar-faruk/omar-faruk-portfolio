import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiPlus } from "react-icons/fi";
import { Reveal } from "../ui/Reveal";
import { SectionHead } from "../ui/SectionHead";

/**
 * FAQ accordion — AW Media's "Everything you need to know" pattern.
 * Every answer comes from Omar's own copy or the chatbot's answers:
 * no fixed prices, plan before code, GitHub handover, replies himself.
 */
const FAQS = [
  {
    q: "How much does a website cost?",
    a: "Omar doesn't publish fixed prices — every job is different. Tell him the scope on WhatsApp or email and he'll give you a straight answer on time and cost before starting.",
  },
  {
    q: "How long does a website take to build?",
    a: "It depends on the scope. The process is always the same: tell him what you need, he shows you a plan with a straight timeline, you approve it before he writes code — no surprises halfway through.",
  },
  {
    q: "Do I get the code?",
    a: "Yes. Finished code is pushed to GitHub, with a README on how to run it. You own it — he doesn't lock it away.",
  },
  {
    q: "Can you update the website yourself after handover?",
    a: "The code comes with a README on how to run it, and every project is a standard React + Node setup. For changes after handover, message him — he replies himself, usually within a day.",
  },
  {
    q: "What kind of work are you looking for?",
    a: "A full-time job as a junior / MERN developer, and freelance projects — shops, landing pages, and small apps. He is based in Chandpur, Bangladesh, and works remotely.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section aria-labelledby="faq-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionHead
            eyebrow="Questions"
            title="Everything you need to know."
            id="faq-heading"
          />
        </div>
        <div className="lg:col-span-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <div className="border-t border-line last:border-b">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-lg font-semibold text-white sm:text-xl">{f.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-white"
                    >
                      <FiPlus aria-hidden="true" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 text-base leading-relaxed text-muted">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
