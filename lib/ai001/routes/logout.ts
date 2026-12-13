import { getSql, json, fail } from "../db.mjs";
import { requireUser, cookie, clearCookie, audit } from "../auth.mjs";
import { hashToken } from "../core.mjs";
export default async function handler(req:any,res:any){
 try{
  const user=await requireUser(req,{write:true});
  const sql=getSql();
  await sql`UPDATE ai001_sessions SET revoked_at=now() WHERE token_hash=${hashToken(cookie(req))} AND user_id=${user.id} AND org_id=${user.org_id}`;
  clearCookie(res); await audit("sign_out",user);
  return json(res,200,{authenticated:false});
 }catch(e){return fail(res,e)}
}
