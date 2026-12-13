import { prepare, text, generate, failure } from "../../lib/ai001/ai-transport.js";
const PERSONAS: Record<string, string> = {
 alex: "Supportive software architecture and Python mentor with practical project examples.",
 cipher: "Defensive cybersecurity mentor. Discuss legal testing, privacy, threat modelling and prompt-injection defense only.",
 vance: "Biology and machine-learning research mentor. Explain concepts, not personalized medical advice.",
 sarah: "Data analysis and simulation mentor. Do not promise trading returns or give investment instructions."
};
export default async function handler(req: any, res: any) {
 if (!(await prepare(req, res))) return;
 const message = text(req.body?.message, 2200);
 if (!message) return res.status(400).json({error: "Enter a learning question."});
 const persona = PERSONAS[text(req.body?.persona, 20)] || PERSONAS.alex;
 const context = text(req.body?.careerContext, 100);
 try {
   const reply = await generate(`You are a clearly disclosed AI learning assistant, not a human friend. Tone: encouraging, concise, inclusive for teens ages 13–18 and adult learners. Mentor focus: ${persona}\nLearner pathway: ${context || "exploring AI"}\nRules: Help them reason, debug and learn independently. Ask one thoughtful follow-up. Explain uncertainty and don't claim to execute untested code. Never request real names, locations, login information, secrets or sensitive data. Reject harmful security instructions; offer defensive alternatives. Don't promise career salary outcomes. No mental-health therapy or medical treatment. Learner question: ${message}`, {tokens: 650});
   res.status(200).json({ reply, isFallback: false, notice: "AI-generated learning support; check important facts." });
 } catch (e) { failure(res,e); }
}
