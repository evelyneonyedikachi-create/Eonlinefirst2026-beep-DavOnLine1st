export default function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") return res.status(405).json({ error: "GET required" });
  res.status(200).json({ status: "online", aiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.AI_ACCESS_CODE), emailConfigured: Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM), studentRecords: "browser-local; no multi-learner backend" });
}
