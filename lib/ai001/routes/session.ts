import { json, fail } from "../db.mjs";
import { assertGet, session } from "../auth.mjs";
export default async function handler(req:any,res:any){
 try{
  assertGet(req);
  const user=await session(req);
  if(!user)return json(res,200,{authenticated:false,privateAccountsConfigured:Boolean(process.env.AI001_DATABASE_URL&&process.env.AI001_AUTH_PEPPER)});
  return json(res,200,{authenticated:true,user:{id:user.id,role:user.role,displayName:user.display_name,csrf:user.csrf}});
 }catch(e){return fail(res,e)}
}
