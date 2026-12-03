import cors from "cors";
import express, { type Request, type Response } from "express";
import { z } from "zod";
import { answerChat } from "./chat.js";
import { PROJECTS } from "./data/projects.js";

const PORT = Number(process.env.PORT ?? 5000);
const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
  }),
);
app.use(express.json({ limit: "10kb" }));

app.get("/", (_req: Request, res: Response) => {
  res.json({
    name: "omar-faruk-portfolio-server",
    owner: "MD. Omar Faruk",
    endpoints: ["GET /api/health", "GET /api/projects", "POST /api/contact", "POST /api/chat"],
  });
});

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ ok: true, service: "omar-faruk-portfolio-server", time: new Date().toISOString() });
});

app.get("/api/projects", (_req: Request, res: Response) => {
  res.json({ count: PROJECTS.length, projects: PROJECTS });
});

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(100),
  email: z.string().trim().email("Enter a valid email address"),
  message: z.string().trim().min(10, "Message is too short").max(2000),
});

app.post("/api/contact", (req: Request, res: Response) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      error: "Invalid contact message",
      details: parsed.error.issues.map((i) => ({ field: i.path.join("."), message: i.message })),
    });
  }
  // No email is sent yet — there are no mail credentials wired in.
  // The message is logged so Omar can see it in the server logs.
  console.log("[contact]", parsed.data.name, parsed.data.email, parsed.data.message.slice(0, 200));
  return res.json({
    ok: true,
    message: "Received — thanks. Omar will reply from mdomarfaruk1045@gmail.com, usually within a day. For a faster reply, use WhatsApp +880 1624471890.",
  });
});

const chatSchema = z.object({
  message: z.string().trim().min(1, "Message is empty").max(500),
});

app.post("/api/chat", (req: Request, res: Response) => {
  const parsed = chatSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      error: "Invalid chat message",
      details: parsed.error.issues.map((i) => ({ field: i.path.join("."), message: i.message })),
    });
  }
  return res.json({ ok: true, ruleBased: true, answer: answerChat(parsed.data.message) });
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({ ok: false, error: "Not found" });
});

app.listen(PORT, () => {
  console.log(`omar-faruk-portfolio-server listening on http://localhost:${PORT}`);
});
