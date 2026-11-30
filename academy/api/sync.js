import crypto from 'node:crypto';
const MAX_BODY_BYTES=350000;
function eq(a,b){
 const x=Buffer.from(String(a||''),'utf8'),y=Buffer.from(String(b||''),'utf8');
 return x.length>0&&x.length===y.length&&crypto.timingSafeEqual(x,y);
}
function cleanReport(state,updatedAt,revision){
 const data=state&&typeof state==='object'?state:{};
 const completed=data.completed&&typeof data.completed==='object'?data.completed:{};
 const master=data.mastery&&typeof data.mastery==='object'?data.mastery:{};
 const source=data.vocabSources&&typeof data.vocabSources==='object'?data.vocabSources:{};
 const count={};
 Object.values(source).forEach(item=>Object.entries(item?.counts||{}).forEach(([word,num])=>{
  if(/^[\p{L}äöüß-]{1,35}$/u.test(word))count[word]=(count[word]||0)+(Number(num)||0);
 }));
 const progress=Object.fromEntries(Object.entries(completed).slice(0,600).filter(([key])=>/^\d+:(g[123]|w1)$/.test(key)).map(([key,v])=>[key,{date:String(v?.date||'').slice(0,30),status:String(v?.status||'').slice(0,100)}]));
 return {
  updatedAt,revision,completed:progress,
  writingAttempts:Array.isArray(data.attempts)?data.attempts.length:0,
  textReports:Array.isArray(data.reports)?data.reports.length:0,
  oralReports:Array.isArray(data.oralReports)?data.oralReports.length:0,
  oralTopicsPractised:Object.keys(data.oralDone||{}).length,
  strengths:Object.entries(master).filter(([_,v])=>v?.passes>=2&&v?.missed===0).slice(0,15).map(([rule,v])=>({rule:Number(rule),passes:Number(v.passes)||0})),
  weaknesses:Object.entries(master).filter(([_,v])=>v?.missed>0).slice(0,15).map(([rule,v])=>({rule:Number(rule),missed:Number(v.missed)||0})),
  vocabularyGoals:Array.isArray(data.vocabGoals)?data.vocabGoals.slice(0,3).map(x=>String(x).slice(0,60)):[],
  repeatedVocabulary:Object.entries(count).filter(([_,v])=>v>=2).sort((a,b)=>b[1]-a[1]).slice(0,12).map(([word,count])=>({word,count})),
  vocabularySources:Object.keys(source).length
 };
}
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='POST')return res.status(405).json({error:'POST erforderlich.'});
 const url=process.env.SHEETS_WEBAPP_URL,secret=process.env.SHEETS_SYNC_SECRET;
 if(!url||!secret||secret.length<24||!process.env.STUDENT_SYNC_CODE||process.env.STUDENT_SYNC_CODE.length<12||!process.env.PARENT_VIEW_CODE||process.env.PARENT_VIEW_CODE.length<12){
  return res.status(503).json({error:'Google Sheets-Synchronisierung ist noch nicht vollständig eingerichtet.'});
 }
 if(!/^https:\/\/script\.google\.com\/macros\/s\/[-\w]+\/exec$/.test(url)){
  return res.status(503).json({error:'SHEETS_WEBAPP_URL ist ungültig.'});
 }
 try{
  const origin=req.headers.origin,host=req.headers['x-forwarded-host']||req.headers.host;
  if(origin&&host&&new URL(origin).host!==host)return res.status(403).json({error:'Ungültige Anfrageherkunft.'});
  const data=typeof req.body==='string'?JSON.parse(req.body):req.body||{};
  const action=String(data.action||'');
  if(!['save','load','parent'].includes(action))return res.status(400).json({error:'Ungültige Aktion.'});
  const provided=req.headers['x-academy-pairing-code'];
  const expected=action==='parent'?process.env.PARENT_VIEW_CODE:process.env.STUDENT_SYNC_CODE;
  if(!eq(expected,provided))return res.status(403).json({error:'Der Zugriffscode ist nicht korrekt.'});
  if(action==='save'){
   if(!data.state||typeof data.state!=='object'||Array.isArray(data.state))return res.status(400).json({error:'Ungültige Lernfortschrittsdaten.'});
   if(Buffer.byteLength(JSON.stringify(data.state),'utf8')>MAX_BODY_BYTES)return res.status(413).json({error:'Die lokale Fortschrittsdatei ist zu groß.'});
  }
  const timeout=AbortSignal.timeout(25000);
  const upstream=await fetch(url,{
   method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},
   body:JSON.stringify({secret,action,device:String(data.device||'web').slice(0,30),state:action==='save'?data.state:undefined}),
   redirect:'follow',signal:timeout
  });
  if(!upstream.ok)return res.status(502).json({error:'Google Apps Script antwortet nicht erfolgreich.'});
  const result=await upstream.json().catch(()=>null);
  if(!result?.ok)return res.status(502).json({error:String(result?.error||'Google Sheets meldet einen Fehler.').slice(0,150)});
  if(action==='parent')return res.status(200).json({ok:true,report:cleanReport(result.state,result.updatedAt,result.revision)});
  return res.status(200).json({ok:true,state:result.state,revision:result.revision,updatedAt:result.updatedAt});
 }catch(e){
  return res.status(502).json({error:'Verbindung zur Google-Tabelle fehlgeschlagen. Bitte später erneut synchronisieren.'});
 }
}
