import { getSql, json, fail } from "../../lib/ai001/db.mjs";
import { assertPost, authThrottle, issueSession, requirePepper, audit } from "../../lib/ai001/auth.mjs";
import { hashToken,hashPassword,isCredentialHandle,isAlias } from "../../lib/ai001/core.mjs";
export default async function handler(req:any,res:any){
 try{
   assertPost(req); await authThrottle(req,"redeem",5);
   const token=req.body?.invite,handle=String(req.body?.handle||"").trim().toLowerCase(),display=String(req.body?.displayName||"").trim(),password=req.body?.password;
   if(!/^[a-zA-Z0-9_-]{35,70}$/.test(String(token||""))||!isCredentialHandle(handle)||!isAlias(display)) return json(res,400,{error:"Enter a valid invitation, private handle and screen name."});
   const password_hash=hashPassword(password,requirePepper());
   const sql=getSql();
   const rows=await sql`WITH claimed AS (
      UPDATE ai001_invites i SET used_at=now()
      WHERE i.token_hash=${hashToken(token)} AND i.used_at IS NULL AND i.expires_at>now()
        AND i.guardian_approval_recorded=true
        AND NOT EXISTS (SELECT 1 FROM ai001_users WHERE handle=${handle})
      RETURNING i.org_id,i.role,i.inviter_id,i.guardian_approval_recorded
   ), created AS (
     INSERT INTO ai001_users(org_id,handle,display_name,role,password_hash,guardian_approval_recorded)
     SELECT org_id,${handle},${display},role,${password_hash},guardian_approval_recorded FROM claimed
     ON CONFLICT(handle) DO NOTHING
     RETURNING id,org_id,role,handle,display_name
   ), related AS (
     INSERT INTO ai001_educator_learners(org_id,educator_id,learner_id)
     SELECT c.org_id,i.inviter_id,c.id FROM created c JOIN claimed i ON i.org_id=c.org_id
     JOIN ai001_users u ON u.id=i.inviter_id AND u.org_id=c.org_id
     WHERE c.role='learner' AND u.role='educator'
     ON CONFLICT DO NOTHING
     RETURNING learner_id
   )
   SELECT id,org_id,role,handle,display_name FROM created LIMIT 1`;
   if(!rows.length)return json(res,409,{error:"Invite expired, already used, or chosen handle unavailable. No account created."});
   const user=rows[0];
   const session=await issueSession(req,res,user);
   await audit("account_redeemed",user);
   return json(res,201,{authenticated:true,user:session});
 }catch(e){return fail(res,e)}
}
