// AI-001: Hobby-compatible routing of unchanged, source-preserved academy handlers.
// The six public endpoint paths remain unchanged via vercel.json rewrites.
import login from "../../lib/ai001/routes/login.js";
import redeem from "../../lib/ai001/routes/redeem.js";
import invites from "../../lib/ai001/routes/invites.js";
import session from "../../lib/ai001/routes/session.js";
import logout from "../../lib/ai001/routes/logout.js";
import progress from "../../lib/ai001/routes/progress.js";

const routes:Record<string,(req:any,res:any)=>Promise<any>>={login,redeem,invites,session,logout,progress};
export default async function handler(req:any,res:any) {
  res.setHeader("Cache-Control","no-store, private");
  const raw=typeof req.query?.op==="string"?req.query.op:
    new URL(String(req.url||""),"https://internal.invalid").searchParams.get("op");
  const action=String(raw||"");
  if(!Object.prototype.hasOwnProperty.call(routes,action))
    return res.status(404).json({error:"Unknown private account endpoint"});
  return routes[action](req,res);
}
