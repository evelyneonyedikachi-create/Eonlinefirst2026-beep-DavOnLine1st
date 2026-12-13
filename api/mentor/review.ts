import { prepare, text, generate, failure } from "../../lib/ai001/ai-transport.js";
import { rubric } from "../../lib/ai001/core.mjs";
export default async function handler(req:any,res:any) {
 if(!(await prepare(req,res)))return;
 const code=text(req.body?.codeOrProject,8000), title=text(req.body?.sprintTitle,140), lang=text(req.body?.language,32);
 if(code.length<20)return res.status(400).json({error:"Paste a meaningful code sample or project description for review."});
 const signals=rubric({code});
 try{
   const raw=await generate(`You are a formative coding educator. The learner submits code, but you cannot run, browse, test, or verify it. Identify SPECIFIC evidence from submitted text, never claim it works or is production-ready. Never invent passing tests, links or official marks. Provide guided correction (hint before full solution), concrete feedback and one independent follow-up challenge. No grades, scores, ranks, or false praise. JSON ONLY with fields coolFactor (short qualitative phrase), feedback (specific fact-based observations and uncertainties), optimizations (array of 3 actionable hints), nextChallenge (short practice task). Topic ${title}, language ${lang}. Student submission:\n${code}`,{json:true,tokens:800});
   const parsed=JSON.parse(raw);
   if(typeof parsed.feedback!=="string"||!Array.isArray(parsed.optimizations))throw Error("Invalid review JSON");
   res.status(200).json({score:null,coolFactor:text(parsed.coolFactor,80)||"Learning review",feedback:text(parsed.feedback,1100),optimizations:parsed.optimizations.slice(0,3).map((x:any)=>text(x,250)),nextChallenge:text(parsed.nextChallenge,450),isFallback:false,evidence:signals,assessmentKind:"Formative, evidence-linked AI guidance only. The code has not been executed or graded; educator verification is required."});
 }catch(e){failure(res,e)}
}
