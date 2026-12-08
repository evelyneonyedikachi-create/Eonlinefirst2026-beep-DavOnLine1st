// AI Studio AI gateway: fail closed until invite-only learner sessions and durable quotas work.
import { GoogleGenAI } from "@google/genai";
import { chargeAi } from "../lib/ai001/auth.mjs";
import { json, fail } from "../lib/ai001/db.mjs";

export async function prepare(req,res) {
  res.setHeader("Cache-Control","no-store, private");
  res.setHeader("X-Content-Type-Options","nosniff");
  if(req.method!=="POST"){json(res,405,{error:"POST required"});return false;}
  const bytes=Buffer.byteLength(JSON.stringify(req.body||{}),"utf8");
  if(bytes>16000){json(res,413,{error:"Request exceeds learning-tool size limit"});return false;}
  if(!process.env.GEMINI_API_KEY){json(res,503,{error:"AI model is not configured; no assessment or XP was awarded"});return false;}
  if(process.env.AI001_ACCOUNTS_ACTIVE!=="true"){
    json(res,503,{error:"Private learner AI access is not activated. Offline learning assets remain available."});
    return false;
  }
  try{
    await chargeAi(req,res); // Enforces session, CSRF, tenant membership and durable user + global daily request caps.
    return true;
  }catch(error){fail(res,error);return false;}
}
export function text(value,limit){return typeof value==="string"?value.trim().slice(0,limit):"";}
export async function generate(prompt,options={}){
  const ai=new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY});
  const result=await ai.models.generateContent({
    model:process.env.GEMINI_MODEL||"gemini-3.8-flash",
    contents:prompt,
    config:{
      temperature:0.25,
      maxOutputTokens:Math.min(900,options.tokens||650),
      ...(options.json?{responseMimeType:"application/json"}:{})
    }
  });
  if(!result.text?.trim())throw Error("No usable response");
  return result.text.trim();
}
export function failure(res,error){
 const m=error instanceof Error?error.message:"";
 json(res,502,{error:/404|not found|unsupported model/i.test(m)?"Configured AI model is unavailable. The admin must verify the model identifier.":"AI service unavailable. No assessment or XP has been awarded."});
}
