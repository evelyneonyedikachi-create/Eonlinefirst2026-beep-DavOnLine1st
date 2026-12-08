import { getSql, json } from "./db.mjs";
import { hashToken, equalSecret, csrfForSession, SESSION_MAX_AGE_SECONDS, makeToken } from "./core.mjs";

export const COOKIE="__Host-ai001_session";
export function cookie(req) {
  const part=String(req.headers.cookie||"").split(";").map(s=>s.trim()).find(s=>s.startsWith(COOKIE+"="));
  return part?decodeURIComponent(part.slice(COOKIE.length+1)):"";
}
export function secureOrigin(req) {
  const origin=String(req.headers.origin||"");
  const host=String(req.headers.host||"");
  try {return origin && host && new URL(origin).host===host && new URL(origin).protocol==="https:";} catch {return false;}
}
export function assertPost(req) {
 if(req.method!=="POST")throw Object.assign(Error("POST required"),{status:405});
 if(!secureOrigin(req))throw Object.assign(Error("Origin mismatch"),{status:403});
 const size=Buffer.byteLength(JSON.stringify(req.body||{}),"utf8");
 if(size>190000)throw Object.assign(Error("Body too large"),{status:413});
}
export function assertGet(req) {
 if(req.method!=="GET")throw Object.assign(Error("GET required"),{status:405});
}
export async function session(req) {
 const token=cookie(req);
 if(token.length<35 || token.length>120)return null;
 const sql=getSql();
 const rows=await sql`SELECT u.id,u.org_id,u.role,u.handle,u.display_name,u.active
 FROM ai001_sessions s JOIN ai001_users u ON u.id=s.user_id AND u.org_id=s.org_id
 WHERE s.token_hash=${hashToken(token)} AND s.expires_at>now() AND s.revoked_at IS NULL AND u.active=true
 LIMIT 1`;
 return rows[0] ? {...rows[0], csrf: csrfForSession(token,requirePepper())}: null;
}
export function requirePepper() {
 const v=process.env.AI001_AUTH_PEPPER;
 if(!v || v.length<32)throw Object.assign(Error("Auth pepper not configured"),{status:503});
 return v;
}
export async function requireUser(req, {roles=[],write=false}={}) {
 if(write) assertPost(req); else assertGet(req);
 const user=await session(req);
 if(!user)throw Object.assign(Error("Session missing"),{status:401});
 if(roles?.length && !roles.includes(user.role))throw Object.assign(Error("Forbidden"),{status:403});
 if(write && !equalSecret(String(req.headers["x-ai001-csrf"]||""),user.csrf))throw Object.assign(Error("CSRF failure"),{status:403});
 return user;
}
export async function issueSession(req,res,user) {
 const sql=getSql(), token=makeToken();
 await sql`INSERT INTO ai001_sessions (user_id,org_id,token_hash,expires_at)
 VALUES (${user.id},${user.org_id},${hashToken(token)},now()+ interval '12 hours')`;
 res.setHeader("Set-Cookie", COOKIE+"="+encodeURIComponent(token)+"; Path=/; Max-Age="+SESSION_MAX_AGE_SECONDS+"; HttpOnly; Secure; SameSite=Strict");
 return {id:user.id,role:user.role,displayName:user.display_name,csrf:csrfForSession(token,requirePepper())};
}
export function clearCookie(res) {
 res.setHeader("Set-Cookie",COOKIE+"=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict");
}
export async function authThrottle(req,namespace="login",max=8) {
 const pepper=requirePepper(), sql=getSql();
 const network=String(req.headers["x-forwarded-for"]||req.headers["x-real-ip"]||"unknown").split(",")[0].slice(0,100);
 const bucket=hashToken(namespace+":"+pepper+":"+network).slice(0,64);
 const rows=await sql`INSERT INTO ai001_rate_limit(bucket,window_start,attempts)
 VALUES(${bucket}, date_trunc('hour',now()),1)
 ON CONFLICT(bucket,window_start) DO UPDATE SET attempts=ai001_rate_limit.attempts+1
 WHERE ai001_rate_limit.attempts < ${max}
 RETURNING attempts`;
 if(!rows.length)throw Object.assign(Error("Rate limited"),{status:429});
}
export async function audit(event,user) {
 // Auditing must not delay teaching actions; no student text or request payload stored here.
 try {const sql=getSql();await sql`INSERT INTO ai001_audit(org_id,user_id,event) VALUES(${user?.org_id||null},${user?.id||null},${event})`;}catch{}
}
export async function chargeAi(req,res) {
 const user=await requireUser(req,{roles:["learner","educator","admin"],write:true});
 const sql=getSql();
 const learnerLimit=Math.min(25,Math.max(1,Number(process.env.AI001_PER_USER_DAILY_AI_LIMIT||6)));
 const globalLimit=Math.min(300,Math.max(1,Number(process.env.AI001_GLOBAL_DAILY_AI_LIMIT||35)));
 const global=await sql`INSERT INTO ai001_global_usage(day,requests) VALUES(CURRENT_DATE,1)
 ON CONFLICT(day) DO UPDATE SET requests=ai001_global_usage.requests+1
 WHERE ai001_global_usage.requests<${globalLimit} RETURNING requests`;
 if(!global.length)throw Object.assign(Error("Daily studio AI budget reached"),{status:429});
 const perUser=await sql`INSERT INTO ai001_usage_daily(org_id,user_id,day,requests)
 VALUES(${user.org_id},${user.id},CURRENT_DATE,1)
 ON CONFLICT(user_id,day) DO UPDATE SET requests=ai001_usage_daily.requests+1
 WHERE ai001_usage_daily.requests<${learnerLimit} RETURNING requests`;
 if(!perUser.length)throw Object.assign(Error("Daily learner AI limit reached"),{status:429});
 return user;
}
