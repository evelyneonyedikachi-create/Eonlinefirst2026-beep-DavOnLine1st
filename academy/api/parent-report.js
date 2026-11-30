
import crypto from 'node:crypto';
const RECIPIENT='onlinefirst2026@gmail.com';
const emailEsc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const n=(v,limit=999999)=>Number.isSafeInteger(v)&&v>=0?Math.min(v,limit):0;
const safe=s=>String(s??'').slice(0,140).replace(/[\r\n<>]/g,' ').trim();
const fixed=(s,limit)=>Array.isArray(s)?s.slice(0,limit):[];
const recentSends=new Map();
function row(label,value){return '<tr><td style="padding:7px 10px;border-bottom:1px solid #e7edf4">'+emailEsc(label)+'</td><td style="padding:7px 10px;border-bottom:1px solid #e7edf4">'+emailEsc(value)+'</td></tr>'}
function buildEmail(raw){
 const weeks=fixed(raw.weeks,8).map(w=>{
  const tasks=fixed(w.tasks,4).map(t=>({day:safe(t.day),kind:safe(t.kind),title:safe(t.title),completed:t.completed===true}));
  return {week:n(w.week,10000),weekStart:safe(w.weekStart),completed:tasks.filter(t=>t.completed).length,expected:tasks.length,tasks};
 });
 const recent=weeks.at(-1),overdue=weeks.slice(0,-1).flatMap(w=>w.tasks.filter(t=>!t.completed).map(t=>'Woche '+w.week+': '+t.day+' – '+t.title));
 const strengths=fixed(raw.strengths,15).map(x=>({rule:safe(x.rule),passes:n(x.passes,50)}));
 const weaknesses=fixed(raw.weaknesses,15).map(x=>({rule:safe(x.rule),missed:n(x.missed,50)}));
 const vocabulary=raw.vocabulary&&typeof raw.vocabulary==='object'?raw.vocabulary:{};
 const repeated=fixed(vocabulary.repeated,12).map(x=>({word:safe(x.word),count:n(x.count,500)}));
 const goals=fixed(vocabulary.goals,3).map(safe);
 const taskMarkup=weeks.map(w=>'<h3 style="margin:20px 0 8px">Woche '+w.week+' · '+emailEsc(w.weekStart)+' — '+w.completed+'/'+w.expected+'</h3><table cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse">'+w.tasks.map(t=>row(t.day+' · '+t.title,t.completed?'Erledigt':'Offen')).join('')+'</table>').join('');
 const list=xs=>xs.length?'<ul>'+xs.map(x=>'<li>'+emailEsc(x)+'</li>').join('')+'</ul>':'<p>Keine Einträge vorhanden.</p>';
 const sentAt=Date.now();
 const title='David – Lernfortschritt, Woche '+(recent?.week||n(raw.currentWeek,10000));
 const html='<div style="font-family:Arial,sans-serif;color:#17243a;max-width:700px;margin:auto;line-height:1.5"><h1>'+emailEsc(title)+'</h1><p>Automatischer Bericht aus den lokal gespeicherten Daten der Deutsch Schreibakademie. David kann die Berichtskategorien in der App nicht auswählen oder verändern.</p>'+
 '<table cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse">'+row('Aktuelle Woche',recent?(recent.completed+' von '+recent.expected+' Aufgaben'):'Kein Wochenstand')+row('Insgesamt dokumentierte Aufgaben',n(raw.totalCompleted))+row('Schreibversuche',n(raw.writingAttempts))+row('Gespeicherte KI-Textberichte',n(raw.reviewedReports))+row('Mündliche Themen geübt',n(raw.oralTopicsPractised))+row('Mündliche KI-Berichte',n(raw.oralFeedbackReports))+row('Analysierte Wortschatz-Quellen',n(vocabulary.analysedSources))+'</table>'+
 '<h2>Wochenaufgaben (letzte acht Wochen)</h2>'+taskMarkup+
 '<h2>Ältere offene Aufgaben</h2>'+list(overdue.slice(0,25))+
 '<h2>Nachweislich geübte Grammatik-Stärken</h2>'+list(strengths.map(x=>x.rule+' ('+x.passes+'× als sicher markiert)'))+
 '<h2>Wiederholungsziele / Schwächen</h2>'+list(weaknesses.map(x=>x.rule+' ('+x.missed+'× auffällig)'))+
 '<h2>Wiederholt verwendete Wörter</h2>'+list(repeated.map(x=>x.word+' ('+x.count+'×)'))+
 '<h2>Aktuelle Wortschatz-Ziele</h2>'+list(goals)+
 '<p style="font-size:12px;color:#62718a;border-top:1px solid #ddd;padding-top:12px">Bericht erstellt am '+emailEsc(new Date(sentAt).toLocaleString('de-AT',{timeZone:'Europe/Vienna'}))+'. Keine Schülerarbeiten, Sprachaufnahmen oder vollständigen Transkripte wurden mitgesendet. Dies ist ein Selbstbericht aus den gespeicherten Daten dieses Browsers, kein unabhängig verifizierter Leistungsnachweis.</p></div>';
 return {title,html};
}
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='POST')return res.status(405).json({error:'Nur POST erlaubt.'});
 if(!process.env.RESEND_API_KEY||!process.env.PARENT_REPORT_FROM||!process.env.PARENT_REPORT_CODE){
  return res.status(503).json({error:'Elternberichte noch nicht eingerichtet. RESEND_API_KEY, PARENT_REPORT_FROM und PARENT_REPORT_CODE müssen in Vercel konfiguriert werden.'});
 }
 const origin=req.headers.origin,host=req.headers['x-forwarded-host']||req.headers.host;
 if(!origin||!host){return res.status(403).json({error:'Ungültige Anfrageherkunft.'});}
 try{const parsed=new URL(origin);if(parsed.protocol!=='https:'||parsed.host!==host)return res.status(403).json({error:'Ungültige Anfrageherkunft.'});}catch{return res.status(403).json({error:'Ungültige Anfrageherkunft.'});}
 const expected=Buffer.from(process.env.PARENT_REPORT_CODE,'utf8'),supplied=Buffer.from(String(req.headers['x-parent-report-code']||''),'utf8');
 if(!expected.length||expected.length>128||expected.length!==supplied.length||!crypto.timingSafeEqual(expected,supplied))return res.status(403).json({error:'Falscher Eltern-Freischaltcode.'});
 try{
  const raw=typeof req.body==='string'?JSON.parse(req.body):req.body||{};
  const report=raw.report;
  if(!report||typeof report!=='object'||Array.isArray(report))return res.status(400).json({error:'Ungültiger Fortschrittsbericht.'});
  const bodyBytes=Buffer.byteLength(JSON.stringify(report),'utf8');
  if(bodyBytes>30000)return res.status(413).json({error:'Bericht zu groß.'});
  const id=crypto.createHash('sha256').update(supplied).digest('hex');
  const last=recentSends.get(id)||0;
  if(Date.now()-last<60000)return res.status(429).json({error:'Bitte frühestens nach einer Minute erneut senden.'});
  recentSends.set(id,Date.now());
  if(recentSends.size>100)recentSends.clear();
  const {title,html}=buildEmail(report);
  const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{'Authorization':'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.PARENT_REPORT_FROM,to:[RECIPIENT],subject:title,html})});
  const result=await response.json().catch(()=>({}));
  if(!response.ok||!result.id){recentSends.delete(id);return res.status(502).json({error:'Der E-Mail-Dienst hat den Versand nicht bestätigt.'});}
  return res.status(200).json({sent:true});
 }catch{ return res.status(500).json({error:'Bericht konnte nicht versendet werden.'});}
}
