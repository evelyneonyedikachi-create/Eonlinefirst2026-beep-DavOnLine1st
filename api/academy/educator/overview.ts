import { getSql, json, fail } from "../../../lib/ai001/db.mjs";
import { requireUser } from "../../../lib/ai001/auth.mjs";
import { educatorSummary } from "../../../lib/ai001/core.mjs";
export default async function handler(req:any,res:any){
 try{
  const user=await requireUser(req,{roles:["admin","educator"]});
  const sql=getSql();
  const rows=await sql`SELECT u.id,u.display_name,u.handle,p.payload,p.version,p.updated_at
  FROM ai001_users u LEFT JOIN ai001_progress p ON p.learner_id=u.id AND p.org_id=u.org_id
  WHERE u.org_id=${user.org_id} AND u.role='learner' AND u.active=true
  AND (${user.role}='admin' OR EXISTS (
    SELECT 1 FROM ai001_educator_learners a WHERE a.org_id=u.org_id
    AND a.educator_id=${user.id} AND a.learner_id=u.id
  )) ORDER BY u.created_at DESC LIMIT 100`;
  return json(res,200,{learners:rows.map(x=>({id:x.id,alias:x.display_name,handle:x.handle,version:x.version||0,updatedAt:x.updated_at||null,summary:educatorSummary(x.payload)})),scope:user.role==="admin"?"same organisation":"assigned learners only"});
 }catch(e){return fail(res,e)}
}
