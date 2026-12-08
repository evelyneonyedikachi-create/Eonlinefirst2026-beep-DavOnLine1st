import { prepare, text, generate, failure } from "../_shared.js";
export default async function handler(req:any,res:any) {
 if(!(await prepare(req,res)))return;
 const code=text(req.body?.codeOrProject,8000), title=text(req.body?.sprintTitle,140), lang=text(req.body?.language,32);
 if(code.length<20)return res.status(400).json({error:"Paste a meaningful code sample or project description for review."});
 try{
   const raw=await generate(`You are a formative coding educator. The learner submits code, but you cannot run or verify it. Identify concrete evidence from the given input; never claim it works or is production-ready unless demonstrated. Do not reveal full rewrites. Provide specific guidance and one follow-up challenge. No fabricated grades. JSON ONLY with fields: score (integer 0–100 as INDICATIVE review score, based only on what is visible), coolFactor (short qualitative phrase without numeric hype), feedback (string referencing specific supplied code), optimizations (array of 3 short actionable suggestions), nextChallenge (string). Topic ${title}, language ${lang}. Student submission:\n${code}`,{json:true,tokens:850});
   const parsed=JSON.parse(raw);
   if(typeof parsed.feedback!=="string"||!Array.isArray(parsed.optimizations))throw new Error("Invalid review JSON");
   res.status(200).json({score:Number.isFinite(parsed.score)?Math.max(0,Math.min(100,Math.round(parsed.score))):0,coolFactor:text(parsed.coolFactor,80)||"Practice review",feedback:text(parsed.feedback,1100),optimizations:parsed.optimizations.slice(0,3).map((x:any)=>text(x,250)),nextChallenge:text(parsed.nextChallenge,450),isFallback:false,assessmentKind:"Indicative AI feedback, not verified execution or a formal grade"});
 }catch(e){failure(res,e)}
}
