# Server — omar-faruk-portfolio

Small Express + TypeScript API for MD. Omar Faruk's portfolio. No database,
no email sending — contact messages are validated and logged only.

## Endpoints

- `GET /` — service name and endpoint list
- `GET /api/health` — `{ ok: true, ... }`
- `GET /api/projects` — the same 7 real projects as `client/src/data/projects.ts`
- `POST /api/contact` — `{ name, email, message }`, validated with Zod.
  Returns 400 on bad input. On success returns a "received, Omar will reply"
  message. No email is sent.
- `POST /api/chat` — `{ message }`, rule-based answers matching the frontend
  chatbot. Returns `{ ok: true, ruleBased: true, answer }`. This is not AI.

## Run it

```bash
npm install
npm run dev     # tsx watch, http://localhost:5000
```

## Build it

```bash
npm run build   # tsc, output to dist/
npm start       # node dist/index.js
```

Port is 5000 by default, or `PORT` from the environment. CORS allows only
`http://localhost:5173` (the Vite dev server) — change that list before
deploying the client anywhere else.
