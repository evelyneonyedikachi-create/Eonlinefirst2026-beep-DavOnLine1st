const recent = new Map<string, number>();
export function ready(req:any,res:any): boolean {
  res.setHeader("Cache-Control", "no-store");
  if(req.method!=="POST"){res.status(405).json({error:"POST required"});return false;}
  if(!process.env.RESEND_API_KEY || !process.env.CONTACT_FROM || process.env.CONTACT_ENABLED!=="true"){
    res.status(503).json({error:"Secure email delivery is not yet activated. No message has been sent."});return false;
  }
  const bytes=Buffer.byteLength(JSON.stringify(req.body||{}),"utf8");
  if(bytes>12000){res.status(413).json({error:"Message too large"});return false;}
  const key=String(req.headers["x-forwarded-for"]||req.headers["x-real-ip"]||"unknown").split(",")[0].slice(0,80);
  const now=Date.now();
  const previous=recent.get(key)||0;
  if(now-previous<60000){res.status(429).json({error:"Please retry after a minute."});return false;}
  recent.set(key,now);
  if(recent.size>1000)recent.clear();
  return true;
}
export function esc(s:unknown,max=1000):string{
 return String(s??"").slice(0,max).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]||c));
}
export function text(s:unknown,max=1000):string{return typeof s==="string"?s.trim().slice(0,max):""}
export async function send(subject:string,body:string,replyTo?:string):Promise<boolean>{
 const email={from:process.env.CONTACT_FROM,to:["onlinefirst2026@gmail.com"],subject,html:body,...(replyTo?{replyTo}:{})};
 const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+process.env.RESEND_API_KEY},body:JSON.stringify(email)});
 const info=await response.json().catch(()=>({}));
 return response.ok&&typeof info.id==="string";
}
