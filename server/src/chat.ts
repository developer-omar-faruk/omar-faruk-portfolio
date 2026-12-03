// Rule-based answers — the same answers as client/src/components/Chatbot.tsx.
// This is not AI. It matches keywords and returns text from this site only.
export function answerChat(input: string): string {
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
