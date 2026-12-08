import { getSql, json, fail } from "../../lib/ai001/db.mjs";
import { requireUser, audit } from "../../lib/ai001/auth.mjs";
import { safeProgress } from "../../lib/ai001/core.mjs";
export default async function handler(req:any,res:any){
 try{
  const reading=req.method==="GET";
  const user=await requireUser(req,{roles:["learner"],write:!reading});
  const sql=getSql();
  if(reading){
   const rows=await sql`SELECT version, payload, updated_at FROM ai001_progress
     WHERE learner_id=${user.id} AND org_id=${user.org_id} LIMIT 1`;
   return json(res,200,{found:rows.length>0,version:rows[0]?.version||0,progress:rows[0]?.payload||null,updatedAt:rows[0]?.updated_at||null});
  }
  const baseVersion=Number(req.body?.baseVersion);
  if(!Number.isSafeInteger(baseVersion)||baseVersion<0||baseVersion>1000000||req.body?.backupConfirmed!==true){
    return json(res,400,{error:"Export your current device backup before enabling sync, and include the recorded server version."});
  }
  let payload;
  try {payload=safeProgress(req.body?.progress)} catch {return json(res,422,{error:"Progress structure is invalid. No stored version was changed."})}
  const rows=await sql`INSERT INTO ai001_progress (learner_id,org_id,payload,version)
     SELECT ${user.id},${user.org_id},${JSON.stringify(payload)}::jsonb,1
     WHERE ${baseVersion}=0
     ON CONFLICT (learner_id) DO UPDATE SET
       payload=EXCLUDED.payload,version=ai001_progress.version+1,updated_at=now()
       WHERE ai001_progress.org_id=${user.org_id} AND ai001_progress.version=${baseVersion}
     RETURNING version,updated_at`;
  if(!rows.length)return json(res,409,{error:"A newer server version exists. Your browser draft has not been overwritten.",conflict:true});
  await audit("progress_saved",user);
  return json(res,200,{saved:true,version:rows[0].version,updatedAt:rows[0].updated_at});
 }catch(e){return fail(res,e)}
}
