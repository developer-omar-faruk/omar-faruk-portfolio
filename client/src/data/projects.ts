export type ProjectCategory =
  | "All"
  | "E-commerce"
  | "Agency"
  | "Gaming"
  | "Healthcare"
  | "Real Estate"
  | "Full-stack";

export interface Project {
  name: string;
  slug: string;
  repo: string;
  /** Demo visual for the card (self-made, labelled "Demo visual"). */
  image: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  stack: string[];
  what: string;
  built: string;
}

const gh = (repo: string) => `https://github.com/developer-omar-faruk/${repo}`;

export const PROJECTS: Project[] = [
  {
    name: "ELYSIAN-RAIMENT",
    slug: "elysian-raiment",
    image: "/assets/demo/work-elysian-raiment.jpg",
    repo: "ELYSIAN-RAIMENT",
    category: "Full-stack",
    year: "2026",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    what: "Fashion store, front end and back end in two repos. Newest work, updated November 2026.",
    built: "Product pages, cart flow and an API behind them — the closest thing here to a real shop.",
  },
  {
    name: "NEXUS-GameShop",
    slug: "nexus-gameshop",
    image: "/assets/demo/work-nexus-gameshop.jpg",
    repo: "NEXUS-GameShop",
    category: "Gaming",
    year: "2026",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    what: "Gaming store with a game catalogue, search and filters, and a wishlist.",
    built: "Multi-page navigation, live search, filtering by genre, wishlist that persists while you browse.",
  },
  {
    name: "MediCare-Hospital",
    slug: "medicare-hospital",
    image: "/assets/demo/work-medicare-hospital.jpg",
    repo: "MediCare-Hospital",
    category: "Healthcare",
    year: "2026",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    what: "Hospital landing site with appointment scheduling and a doctor directory.",
    built: "Service pages, doctor cards with specialities, and an appointment form flow.",
  },
  {
    name: "LAK-Gallery",
    slug: "lak-gallery",
    image: "/assets/demo/work-lak-gallery.jpg",
    repo: "LAK-Gallery",
    category: "E-commerce",
    year: "2026",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    what: "E-commerce site with a product catalogue, category filters and a cart.",
    built: "Category filtering, product cards, cart add/remove, and a checkout summary.",
  },
  {
    name: "TabTech",
    slug: "tabtech",
    image: "/assets/demo/work-tabtech.jpg",
    repo: "TabTech",
    category: "Agency",
    year: "2026",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    what: "Single-page site for a tech service agency.",
    built: "Service filtering, web and mobile app showcases, and a contact section.",
  },
  {
    name: "DigiService.io",
    slug: "digiservice-io",
    image: "/assets/demo/work-digiservice-io.jpg",
    repo: "DigiService.io",
    category: "Agency",
    year: "2026",
    stack: ["React", "Tailwind CSS"],
    what: "Digital service agency site.",
    built: "Services, work samples and pricing-style sections for a small agency.",
  },
  {
    name: "Real State Website",
    slug: "real-state-website",
    image: "/assets/demo/work-real-state-website.jpg",
    repo: "Real-State-Web",
    category: "Real Estate",
    year: "2026",
    stack: ["React", "Tailwind CSS"],
    what: "Property listing site, front end in React and Tailwind.",
    built: "Property cards, search by type and price, and detail views for each listing.",
  },
];

export const CATEGORIES: ProjectCategory[] = [
  "All",
  "E-commerce",
  "Full-stack",
  "Agency",
  "Gaming",
  "Healthcare",
  "Real Estate",
];

export function projectUrl(p: Project): string {
  return gh(p.repo);
}

export function backendUrl(): string {
  return gh("ELYSIAN-RAIMENT-backend");
}
