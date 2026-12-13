import { prepare, text, generate, failure } from "../../lib/ai001/ai-transport.js";
export default async function handler(req:any,res:any) {
 if(!(await prepare(req,res)))return;
 try {
  const result=JSON.parse(await generate(`Create a safe, beginner-accessible, ten-minute coding or AI learning micro-challenge for a teen. Focus: ${text(req.body?.careerId,120)||"AI programming"}; level ${text(req.body?.userLevel,60)||"beginner"}. Do not involve real financial trading, harmful cybersecurity exploits or medical diagnosis. Return JSON: {"title":"...","objective":"...","hint":"..."}. The student must complete the challenge to earn XP.`,{json:true,tokens:450}));
  if(!result.title||!result.objective)throw new Error("Invalid challenge");
  res.status(200).json({title:text(result.title,120),objective:text(result.objective,450),hint:text(result.hint,250),xpReward:150,isFallback:false});
 }catch(e){failure(res,e)}
}
