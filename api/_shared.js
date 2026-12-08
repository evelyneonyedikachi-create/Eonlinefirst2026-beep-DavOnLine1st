import { GoogleGenAI } from "@google/genai";
import crypto from "node:crypto";
function sameSecret(a,b) {const x=Buffer.from(a,"utf8"),y=Buffer.from(b,"utf8");return x.length>=16&&x.length===y.length&&crypto.timingSafeEqual(x,y)}
export function prepare(req,res) {
  res.setHeader("Cache-Control","no-store");res.setHeader("X-Content-Type-Options","nosniff");
  if(req.method!=="POST"){res.status(405).json({error:"POST required"});return false}
  if(Buffer.byteLength(JSON.stringify(req.body||{}),"utf8")>16000){res.status(413).json({error:"Request too large."});return false}
  if(!process.env.GEMINI_API_KEY||!process.env.AI_ACCESS_CODE){res.status(503).json({error:"AI access is reserved for approved learners; contact the studio administrator."});return false}
  if(!sameSecret(String(req.headers["x-onlinefirst-access"]||""),process.env.AI_ACCESS_CODE)){res.status(403).json({error:"AI Studio access code is missing or incorrect."});return false}
  return true;
}
export function text(value,limit){return typeof value==="string"?value.trim().slice(0,limit):""}
export async function generate(prompt,options={}){
  const ai=new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY});
  const result=await ai.models.generateContent({model:process.env.GEMINI_MODEL||"gemini-3.6-flash",contents:prompt,config:{temperature:0.3,maxOutputTokens:Math.min(1100,options.tokens||700),...(options.json?{responseMimeType:"application/json"}:{})}});
  if(!result.text?.trim())throw Error("No usable AI response");return result.text.trim();
}
export function failure(res,error){
 const m=error instanceof Error?error.message:"";
 res.status(502).json({error:/404|not found|unsupported model/i.test(m)?"Gemini model unavailable; contact the administrator.":"AI service unavailable; no assessment or XP has been awarded."});
}
