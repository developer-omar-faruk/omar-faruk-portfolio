import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaComments } from "react-icons/fa";
import { FiSend, FiX } from "react-icons/fi";

interface Msg {
  from: "bot" | "user";
  text: string;
}

const FIRST: Msg = {
  from: "bot",
  text: "Hi, I'm Omar's site assistant — a small rule-based helper, not an AI chat. Ask me about his services, projects, experience, or how to hire him. Try: “What can Omar build?”",
};

const QUICK = ["What can Omar build?", "Show me his projects", "How much experience?", "How do I hire him?"];

function answer(input: string): string {
  const q = input.toLowerCase();
  if (/(price|cost|how much|charge|rate|salary)/.test(q))
    return "Omar doesn't publish fixed prices — every job is different. Tell him the scope on WhatsApp (+880 1624-471890) or email (mdomarfaruk1045@gmail.com) and he'll give you a straight answer on time and cost before starting.";
  if (/(project|work|portfolio|github|repo)/.test(q))
    return "7 projects are featured on this page: ELYSIAN-RAIMENT (full-stack fashion store, newest), NEXUS-GameShop, MediCare-Hospital, LAK-Gallery, TabTech, DigiService.io and Real State Website. Each one links to its real GitHub repo — use the search and filters in the Work section.";
  if (/(experience|years|job|work history|career)/.test(q))
    return "2 years building websites. He graduated in Computer Science and Technology (CST) and is looking for a full-time job as a junior / MERN developer.";
  if (/(hire|contact|whatsapp|email|reach|talk)/.test(q))
    return "Fastest is WhatsApp: +880 1624-471890. Email: mdomarfaruk1045@gmail.com. He's in Chandpur, Bangladesh. The Contact section has direct links.";
  if (/(service|build|website|mern|react|logo|design)/.test(q))
    return "Omar builds MERN web apps (React front end, Express + Node API, MongoDB), React front ends, back-end APIs, and logo / graphics design. See the Services section for what each one includes.";
  if (/(dsa|leetcode|algorithm|data structure)/.test(q))
    return "He practises data structures and algorithms — arrays, linked lists, stacks, queues, trees, sorting and searching. His LeetCode profile is leetcode.com/u/MD_Omar_Faruk — I don't have a solved count to quote, the profile itself is the source.";
  if (/(where|location|based|bangladesh|chandpur)/.test(q))
    return "Omar is based in Chandpur, Bangladesh, and works remotely.";
  if (/(hi|hello|hey|salam|assalam)/.test(q))
    return "Hello! Ask me about Omar's services, projects, experience, or how to hire him — or use the quick questions below.";
  return "I can only answer about Omar's services, projects, experience, DSA, and how to contact him. For anything else, message him directly on WhatsApp (+880 1624-471890) or email mdomarfaruk1045@gmail.com.";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([FIRST]);
  const [value, setValue] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const next: Msg[] = [...msgs, { from: "user", text: clean }, { from: "bot", text: answer(clean) }];
    setMsgs(next);
    setValue("");
    requestAnimationFrame(() => endRef.current?.scrollIntoView({ behavior: "smooth" }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(value);
  };

  return (
    <>
      {/* Single floating control. Small, bottom-right, and it never sits over
          the contact cards: the page has bottom padding for it. */}
      <motion.button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close chat" : "Open chat — ask about Omar"}
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="fixed bottom-4 right-4 z-50 flex h-12 items-center gap-2 rounded-full bg-pink px-4 text-sm font-semibold text-white shadow-lg hover:bg-pink-dark"
      >
        {open ? <FiX aria-hidden="true" /> : <FaComments aria-hidden="true" />}
        {open ? "Close chat" : "Ask about Omar"}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.section
            aria-label="Chat about Omar Faruk"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-20 right-4 z-50 flex h-[26rem] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-line bg-ink-2 shadow-2xl"
          >
          <header className="border-b border-line px-5 py-4">
            <p className="font-bold text-white">Ask about Omar</p>
            <p className="text-xs text-muted">
              Rule-based helper — answers from this site only. It doesn&rsquo;t send messages for you.
            </p>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {msgs.map((m, i) => (
              <p
                key={i}
                className={
                  m.from === "bot"
                    ? "max-w-[90%] rounded-2xl rounded-bl-sm bg-ink-3 px-4 py-2.5 text-sm leading-relaxed text-neutral-200"
                    : "ml-auto max-w-[90%] rounded-2xl rounded-br-sm bg-pink px-4 py-2.5 text-sm leading-relaxed text-white"
                }
              >
                {m.text}
              </p>
            ))}
            <div ref={endRef} />
          </div>

          <div className="flex flex-wrap gap-2 border-t border-line px-4 pt-3">
            {QUICK.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                className="rounded-full border border-line px-3 py-1.5 text-xs text-neutral-300 hover:border-neutral-500 hover:text-white"
              >
                {q}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="flex gap-2 p-3">
            <label className="sr-only" htmlFor="chat-input">
              Type your question
            </label>
            <input
              id="chat-input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Type a question…"
              autoComplete="off"
              className="min-w-0 flex-1 rounded-full border border-line bg-ink px-4 py-2.5 text-sm text-white placeholder:text-muted-2"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="flex shrink-0 items-center gap-2 rounded-full bg-pink px-4 py-2.5 text-sm font-semibold text-white"
            >
              <FiSend aria-hidden="true" /> Send
            </button>
          </form>

          <p className="border-t border-line px-4 py-2 text-center text-xs text-muted">
            Want to hire him?{" "}
            <a
              href="https://wa.me/8801624471890"
              target="_blank"
              rel="noreferrer"
              className="text-white underline underline-offset-4"
            >
              WhatsApp
            </a>{" "}
            ·{" "}
            <a href="mailto:mdomarfaruk1045@gmail.com" className="text-white underline underline-offset-4">
              Email
            </a>
          </p>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
