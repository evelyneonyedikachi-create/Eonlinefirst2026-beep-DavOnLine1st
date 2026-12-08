import { getSql, json, fail } from "../../lib/ai001/db.mjs";
import { assertPost, authThrottle, issueSession, requirePepper, audit } from "../../lib/ai001/auth.mjs";
import { verifyPassword, isCredentialHandle } from "../../lib/ai001/core.mjs";
export default async function handler(req:any,res:any){
 try{
   assertPost(req); await authThrottle(req,"login");
   const handle=String(req.body?.handle||"").toLowerCase().trim(),password=req.body?.password;
   if(!isCredentialHandle(handle)||typeof password!=="string"||password.length>128) return json(res,401,{error:"Invalid credentials."});
   const sql=getSql();
   const users=await sql`SELECT id,org_id,role,handle,display_name,password_hash,active FROM ai001_users WHERE handle=${handle} LIMIT 1`;
   const user=users[0];
   if(!user?.active||!verifyPassword(password,user.password_hash,requirePepper()))return json(res,401,{error:"Invalid credentials."});
   const session=await issueSession(req,res,user);
   await audit("sign_in",user);
   return json(res,200,{authenticated:true,user:session});
 }catch(e){return fail(res,e)}
}
