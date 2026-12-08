import { getSql, json, fail } from "../../lib/ai001/db.mjs";
import { requireUser, audit } from "../../lib/ai001/auth.mjs";
import { makeToken, hashToken } from "../../lib/ai001/core.mjs";
export default async function handler(req:any,res:any){
 try{
  const actor=await requireUser(req,{roles:["admin","educator"],write:true});
  const role=String(req.body?.role||"learner");
  if(!["learner","educator"].includes(role) || (role==="educator"&&actor.role!=="admin")) return json(res,403,{error:"Role cannot be invited by this account."});
  if(req.body?.guardianApprovalRecorded!==true) return json(res,400,{error:"Documented guardian/appropriate institutional approval is required before inviting a teen."});
  const sql=getSql(),token=makeToken();
  await sql`INSERT INTO ai001_invites(org_id,inviter_id,role,token_hash,guardian_approval_recorded,expires_at)
  VALUES(${actor.org_id},${actor.id},${role},${hashToken(token)},true,now()+interval '48 hours')`;
  await audit("invite_issued",actor);
  return json(res,201,{invite:token,expiresInHours:48,message:"Share privately. This code is shown once and is not stored in readable form."});
 }catch(e){return fail(res,e)}
}
