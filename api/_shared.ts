import { GoogleGenAI } from "@google/genai";
import crypto from "node:crypto";

type Request = { method?: string; headers: Record<string, string | string[] | undefined>; body?: any };
type Response = { status: (code: number) => Response; json: (body: any) => void; setHeader: (name: string, value: string) => void };

function sameSecret(a: string, b: string): boolean {
  const x = Buffer.from(a, "utf8"), y = Buffer.from(b, "utf8");
  return x.length >= 16 && x.length === y.length && crypto.timingSafeEqual(x, y);
}

export function prepare(req: Request, res: Response): boolean {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "POST") { res.status(405).json({ error: "POST required" }); return false; }
  const bytes = Buffer.byteLength(JSON.stringify(req.body || {}), "utf8");
  if (bytes > 16000) { res.status(413).json({ error: "Request exceeds learning-tool size limit." }); return false; }
  if (!process.env.GEMINI_API_KEY || !process.env.AI_ACCESS_CODE) {
    res.status(503).json({ error: "AI mentors are restricted to approved learners while private access and cost controls are being configured." }); return false;
  }
  const provided = String(req.headers["x-onlinefirst-access"] || "");
  if (!sameSecret(provided, process.env.AI_ACCESS_CODE)) {
    res.status(403).json({ error: "AI Studio access code is missing or incorrect." }); return false;
  }
  return true;
}

export function text(value: unknown, limit: number): string {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

export async function generate(prompt: string, options?: { json?: boolean; tokens?: number }): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
  const result = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || "gemini-3.6-flash",
    contents: prompt,
    config: {
      temperature: 0.3,
      maxOutputTokens: Math.min(1100, options?.tokens || 700),
      ...(options?.json ? { responseMimeType: "application/json" } : {})
    }
  });
  const response = result.text || "";
  if (!response.trim()) throw new Error("No usable AI response.");
  return response.trim();
}

export function failure(res: Response, error: unknown): void {
  // Avoid publishing provider stack traces, prompts, secrets, or user content.
  const reason = error instanceof Error ? error.message : "";
  res.status(502).json({ error: /404|not found|unsupported model/i.test(reason)
    ? "Configured Gemini model is unavailable for this project; contact the studio administrator."
    : "AI service is temporarily unavailable. No assessment or XP has been awarded." });
}
