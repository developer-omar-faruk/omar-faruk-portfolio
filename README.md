# Omar Faruk — Portfolio

Portfolio website for **MD. Omar Faruk**, MERN stack developer from Chandpur, Bangladesh.
Design inspired by [AW Media](https://awmedia.marketing/) — dark, big type, floating pill nav —
but only the sections a portfolio needs, and all content is Omar's own.

Repo: https://github.com/developer-omar-faruk/omar-faruk-portfolio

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

## Project structure

```text
client/                  — Vite + React 19 + TypeScript + Tailwind CSS v4
  index.html
  package.json
  vite.config.ts         — base './', so the build works on GitHub Pages
  src/
    App.tsx              — page assembly
    main.tsx             — entry point
    index.css            — Tailwind + theme (near-black, pink accent)
    data/projects.ts     — the 7 real projects, categories, GitHub links
    components/
      Nav.tsx            — floating pill nav, mobile menu
      Work.tsx           — search + filter + project cards
      Sections.tsx       — Hero, Services, Skills, Logos, Process, About
      Contact.tsx        — Contact + Footer
      Chatbot.tsx        — rule-based chatbot widget
  public/
    favicon.svg  robots.txt  sitemap.xml  llms.txt

server/                  — Express + TypeScript API, no database
  package.json
  src/
    index.ts             — /api/health, /api/projects, /api/contact, /api/chat
    chat.ts              — rule-based answers, same as the frontend chatbot
    data/projects.ts     — the same 7 real projects as the client
  README.md
```

## Run it locally

Two terminals, one for each folder.

Client — http://localhost:5173

```bash
cd client
npm install
npm run dev
```

Server — http://localhost:5000

```bash
cd server
npm install
npm run dev
```

## Build it

```bash
# client
cd client && npm run build && npm run preview

# server
cd server && npm run build && npm start
```

`client` build runs `tsc -b` (type check) then `vite build`. Output goes to `client/dist/`.
`server` build runs `tsc`, output goes to `server/dist/`.

## Server API

- `GET /api/health` — `{ ok: true, ... }`
- `GET /api/projects` — the 7 real projects
- `POST /api/contact` — `{ name, email, message }`, Zod-validated, 400 on bad input.
  Validated and logged only — no email is sent.
- `POST /api/chat` — `{ message }`, rule-based answer. Not AI.

## Tech

- Client: Vite + React 19 + TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`)
- Server: Express 5 + TypeScript, Zod, CORS (localhost:5173 only)
- SEO: meta tags, Open Graph, JSON-LD Person schema, `robots.txt`, `sitemap.xml`
- GEO / AI search: `client/public/llms.txt`

## Deploy

Client is a static single-page site. Deploy `client/dist/` to GitHub Pages or any
static host — `vite.config.ts` uses `base: './'` so it works under
`/omar-faruk-portfolio/` or on a custom domain. In the repo on GitHub:
**Settings → Pages → Build and deployment → Source: GitHub Actions**, and add a
Vite static-site workflow with `client/` as the working directory.

The server is optional for the live site (the frontend chatbot and project list
work without it) — deploy it separately to Render / Railway / a VPS if you want
the contact and chat APIs live.

## Contact

- WhatsApp: +880 1624471890
- Email: mdomarfaruk1045@gmail.com
- GitHub: https://github.com/developer-omar-faruk
- LinkedIn: https://www.linkedin.com/in/omar-faruk-dev
- LeetCode: https://leetcode.com/u/MD_Omar_Faruk/
