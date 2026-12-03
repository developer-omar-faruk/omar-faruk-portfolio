export interface Project {
  name: string;
  repo: string;
  url: string;
  category: string;
  year: string;
  stack: string[];
  what: string;
  built: string;
}

// Same 7 real projects as client/src/data/projects.ts.
// Keep the two files in sync — if a project changes on the site,
// change it here too. Nothing here is invented.
const gh = (repo: string) => `https://github.com/developer-omar-faruk/${repo}`;

export const PROJECTS: Project[] = [
  {
    name: "ELYSIAN-RAIMENT",
    repo: "ELYSIAN-RAIMENT",
    url: gh("ELYSIAN-RAIMENT"),
    category: "Full-stack",
    year: "2026",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    what: "Fashion store, front end and back end in two repos. Newest work, updated November 2026.",
    built: "Product pages, cart flow and an API behind them — the closest thing here to a real shop.",
  },
  {
    name: "NEXUS-GameShop",
    repo: "NEXUS-GameShop",
    url: gh("NEXUS-GameShop"),
    category: "Gaming",
    year: "2026",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    what: "Gaming store with a game catalogue, search and filters, and a wishlist.",
    built: "Multi-page navigation, live search, filtering by genre, wishlist that persists while you browse.",
  },
  {
    name: "MediCare-Hospital",
    repo: "MediCare-Hospital",
    url: gh("MediCare-Hospital"),
    category: "Healthcare",
    year: "2026",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    what: "Hospital landing site with appointment scheduling and a doctor directory.",
    built: "Service pages, doctor cards with specialities, and an appointment form flow.",
  },
  {
    name: "LAK-Gallery",
    repo: "LAK-Gallery",
    url: gh("LAK-Gallery"),
    category: "E-commerce",
    year: "2026",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    what: "E-commerce site with a product catalogue, category filters and a cart.",
    built: "Category filtering, product cards, cart add/remove, and a checkout summary.",
  },
  {
    name: "TabTech",
    repo: "TabTech",
    url: gh("TabTech"),
    category: "Agency",
    year: "2026",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    what: "Single-page site for a tech service agency.",
    built: "Service filtering, web and mobile app showcases, and a contact section.",
  },
  {
    name: "DigiService.io",
    repo: "DigiService.io",
    url: gh("DigiService.io"),
    category: "Agency",
    year: "2026",
    stack: ["React", "Tailwind CSS"],
    what: "Digital service agency site.",
    built: "Services, work samples and pricing-style sections for a small agency.",
  },
  {
    name: "Real State Website",
    repo: "Real-State-Web",
    url: gh("Real-State-Web"),
    category: "Real Estate",
    year: "2026",
    stack: ["React", "Tailwind CSS"],
    what: "Property listing site, front end in React and Tailwind.",
    built: "Property cards, search by type and price, and detail views for each listing.",
  },
];
