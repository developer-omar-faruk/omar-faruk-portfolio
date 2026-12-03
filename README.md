# Omar Faruk — Portfolio

Portfolio website for **MD. Omar Faruk**, MERN stack developer from Chandpur, Bangladesh.
Design inspired by [AW Media](https://awmedia.marketing/) — dark, big type, floating pill nav —
but only the sections a portfolio needs, and all content is Omar's own.

## What's on the site

- Hero — who Omar is, what he builds, 2 years experience
- Work — 7 real projects with working search + category filter, each linking to its GitHub repo
- Services — MERN apps, React front end, backend & APIs, logo design
- Skills — front end, back end, DSA, design & tools, with LeetCode / GitHub links
- Logo Design — 4 demo logos, clearly labelled as demos (not client work)
- Process — 4 steps, from first message to code on GitHub
- About — CST graduate, Chandpur, looking for a full-time job
- Contact / Hire Me — WhatsApp, email, GitHub, LinkedIn, LeetCode
- Chatbot — rule-based, offline. Answers about services, projects, experience and
  hiring from this site only. It does not pretend to be AI and it does not send messages.

No testimonials, clients, salaries or LeetCode solved counts are claimed anywhere —
none were invented for this site.

## Tech

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- No backend, no database — a static single-page site
- SEO: meta tags, Open Graph, JSON-LD Person schema, `robots.txt`, `sitemap.xml`
- GEO / AI search: `public/llms.txt`

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build it

```bash
npm run build
npm run preview
```

`npm run build` runs `tsc -b` (type check) then `vite build`. Output goes to `dist/`.

## Deploy to GitHub Pages (after the repo exists)

The repo `developer-omar-faruk/omar-faruk-portfolio` does not exist yet — it could not
be created from this workspace (GitHub API returned 403 for `create_repository`).
Create it on github.com first, then push this code:

```bash
git init
git add .
git commit -m "Portfolio: AW Media-style site, work filter, chatbot"
git branch -M main
git remote add origin https://github.com/developer-omar-faruk/omar-faruk-portfolio.git
git push -u origin main
```

Then in the repo on GitHub: **Settings → Pages → Build and deployment → Source:
GitHub Actions**, and add a Vite static-site workflow, or deploy the `dist/` folder
with any static host. `vite.config.ts` uses `base: './'` so the built site works
under `/omar-faruk-portfolio/` or on a custom domain.

## Project structure

```
src/
  App.tsx                 — page assembly
  main.tsx                — entry point
  index.css               — Tailwind + theme (near-black, pink accent)
  data/projects.ts        — the 7 real projects, categories, GitHub links
  components/
    Nav.tsx               — floating pill nav, mobile menu
    Work.tsx              — search + filter + project cards
    Sections.tsx          — Hero, Services, Skills, Logos, Process, About
    Contact.tsx           — Contact + Footer
    Chatbot.tsx           — rule-based chatbot widget
public/
  favicon.svg  robots.txt  sitemap.xml  llms.txt
```

## Contact

- WhatsApp: +880 1624471890
- Email: mdomarfaruk1045@gmail.com
- GitHub: https://github.com/developer-omar-faruk
- LinkedIn: https://www.linkedin.com/in/omar-faruk-dev
- LeetCode: https://leetcode.com/u/MD_Omar_Faruk/
