
const MAX_FILE=2*1024*1024;
const GEMINI_URL='https://generativelanguage.googleapis.com/v1beta/models/';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method==='GET'&&req.query?.health==='1')return res.status(200).json({ready:!!process.env.GEMINI_API_KEY});
 if(req.method!=='POST')return res.status(405).json({error:'Nur POST erlaubt.'});
 if(!process.env.GEMINI_API_KEY)return res.status(503).json({error:'Die KI-Auswertung ist noch nicht konfiguriert. GEMINI_API_KEY fehlt.'});
 try{
 const input=typeof req.body==='string'?JSON.parse(req.body):req.body;
 if(!input||!['scan','review'].includes(input.mode))return res.status(400).json({error:'Ungültiger Analysemodus.'});
 const files=Array.isArray(input.files)?input.files:[];
 if(files.length>8)return res.status(400).json({error:'Maximal acht Dateien.'});
 if(files.reduce((n,f)=>n+(f.base64?.length||0),0)>4*1024*1024)return res.status(413).json({error:'Die Scans sind zusammen zu groß. Bitte komprimieren.'});
 const types=['application/pdf','image/png','image/jpeg'];
 const parts=[];
 for(const f of files){
  if(!types.includes(f.mimeType)||typeof f.base64!=='string'||f.base64.length>MAX_FILE*1.4)return res.status(400).json({error:'Ungültiger Dateityp oder zu große Datei.'});
  parts.push({inline_data:{mime_type:f.mimeType,data:f.base64}});
 }
 const topic=String(input.task?.title||'Deutsch-Schreibaufgabe').slice(0,200);
 let instruction='';
 if(input.mode==='scan'){
  if(!parts.length)return res.status(400).json({error:'Kein Scan erhalten.'});
  instruction='Transkribiere die folgenden handschriftlichen deutschen Seiten in der eingereichten Reihenfolge wortgetreu. Behalte Absätze, Rechtschreib- und Grammatikfehler bei. Schreibe nicht um. Verwende [unleserlich] bei unsicheren Wörtern. Antworte ausschließlich als gültiges JSON-Objekt: {"transcription":"..."}';
 }else{
  const raw=String(input.text||'');
  if(raw.length<20||raw.length>18000)return res.status(400).json({error:'Der Text muss zwischen 20 und 18000 Zeichen umfassen.'});
  const focus=Array.isArray(input.task?.rules)?input.task.rules.filter(x=>typeof x==='string').slice(0,13):[];
  instruction='Du bist ein sorgfältiger Deutsch-Schreibcoach für die österreichische Oberstufe. Erstelle KEINE vollständige Musterlösung und KEINE amtliche Note. Thema: '+topic+'. Beurteile Aufgabenerfüllung, Textorganisation, Ausdruck, Sprachrichtigkeit und Argumentation anhand der vorliegenden Textstellen. Werte sprachliche Fehler als Korrekturhinweise und subjektive Textqualität als indikative Einschätzung. Regeln, die anhand eines kurzen Textes nicht eindeutig geprüft werden können, bleiben unbewertet. Zugelassene Regel-Namen: '+JSON.stringify(focus)+'. Nenne zu jeder Regelbewertung ein wörtliches, tatsächlich vorkommendes Zitat aus dem Schülertext. Gib maximal fünf nachweisbare Fehler. Antworten ausschließlich als JSON: {"summary":"Kurze Rückmeldung ohne Note","issues":[{"category":"Kategorie","original":"exaktes Zitat aus Schülertext","explanation":"erklärte Regel","hint":"Hinweis zur Selbstkorrektur","exampleCorrection":"nur kurzer Satz, keine vollständige Musterlösung"}],"ruleEvidence":[{"name":"exakter Name aus erlaubter Liste","quote":"exakte Passage aus Schülertext","result":"pass oder miss"}],"rubric":[{"criterion":"Inhalt und Aufgabenbezug","feedback":"indikative Einschätzung mit Ungewissheit","evidence":"exaktes Textzitat, falls vorhanden"},{"criterion":"Aufbau und Kohärenz","feedback":"indikative Einschätzung","evidence":"exaktes Zitat, falls vorhanden"},{"criterion":"Wortschatz und Ausdruck","feedback":"indikative Einschätzung","evidence":"exaktes Zitat, falls vorhanden"},{"criterion":"Sprachrichtigkeit","feedback":"konkrete nachweisbare Hinweise","evidence":"exaktes Zitat, falls vorhanden"}]}. Erfinde keine Zitate. TEXT: '+raw;
 }
 parts.unshift({text:instruction});
 const model=process.env.GEMINI_MODEL||'gemini-3.5-flash';
 const response=await fetch(GEMINI_URL+encodeURIComponent(model)+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':process.env.GEMINI_API_KEY},body:JSON.stringify({contents:[{role:'user',parts}],generationConfig:{temperature:0.15,responseMimeType:'application/json',maxOutputTokens:2200}})});
 const payload=await response.json();
 if(!response.ok)return res.status(502).json({error:response.status===404?'Das konfigurierte KI-Modell ('+model+') ist für dieses Google-Projekt nicht verfügbar (404). Bitte Gemini-Modellzugang prüfen.':'KI-Anbieter meldet einen Fehler ('+response.status+'). Bitte Konfiguration prüfen.'});
 const output=payload?.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('')||'';
 let parsed;
 try{parsed=JSON.parse(output)}catch{return res.status(502).json({error:'Die KI hat kein gültiges Auswertungsformat geliefert.'})}
 if(input.mode==='scan'&&typeof parsed.transcription!=='string')return res.status(502).json({error:'Keine gültige Transkription erhalten.'});
 if(input.mode==='review'){
  if(!Array.isArray(parsed.issues)||typeof parsed.summary!=='string')return res.status(502).json({error:'Kein gültiger Feedback-Bericht erhalten.'});
  const raw=String(input.text||'');
  const actualCount=(raw.trim().match(/\S+/g)||[]).length;
  const exactQuote=q=>typeof q==='string'&&q.trim().length>=3&&q.trim().length<=500&&raw.toLocaleLowerCase('de').includes(q.trim().toLocaleLowerCase('de'));
  const focus=Array.isArray(input.task?.rules)?input.task.rules.filter(x=>typeof x==='string').slice(0,13):[];
  // A model suggestion must quote genuine student text before it contributes to any mastery metric.
  const allowed=new Set(focus);
  const proof=Array.isArray(parsed.ruleEvidence)?parsed.ruleEvidence.filter(e=>e&&allowed.has(e.name)&&exactQuote(e.quote)&&['pass','miss'].includes(e.result)).slice(0,25):[];
  const byName=new Map();
  for(const entry of proof){if(byName.has(entry.name)&&byName.get(entry.name).result!==entry.result){byName.set(entry.name,null)}else if(!byName.has(entry.name)){byName.set(entry.name,entry)}}
  const goodProof=[...byName.values()].filter(Boolean);
  parsed.appliedRules=goodProof.filter(x=>x.result==='pass').map(x=>x.name);
  parsed.missedRules=goodProof.filter(x=>x.result==='miss').map(x=>x.name);
  parsed.ruleEvidence=goodProof;
  parsed.issues=parsed.issues.filter(issue=>issue&&exactQuote(issue.original)).slice(0,5).map(issue=>({
   category:String(issue.category||'Sprachlicher Hinweis').slice(0,90),
   original:String(issue.original).slice(0,500),
   explanation:String(issue.explanation||'').slice(0,700),
   hint:String(issue.hint||'').slice(0,450),
   exampleCorrection:String(issue.exampleCorrection||'').slice(0,500)
  }));
  const validCriteria=new Set(['Inhalt und Aufgabenbezug','Aufbau und Kohärenz','Wortschatz und Ausdruck','Sprachrichtigkeit']);
  parsed.rubric=(Array.isArray(parsed.rubric)?parsed.rubric:[]).filter(v=>v&&validCriteria.has(v.criterion)).slice(0,4).map(v=>({
   criterion:v.criterion,
   feedback:String(v.feedback||'Keine verlässliche Einschätzung möglich.').slice(0,650),
   evidence:exactQuote(v.evidence)?v.evidence.trim():'',
   nature:v.criterion==='Sprachrichtigkeit'?'Sprachkorrektur mit Belegen':'Subjektive KI-Einschätzung'
  }));
  parsed.wordCount=actualCount;
  parsed.assessmentKind='Unverbindliche KI-Lernrückmeldung, keine offizielle Schulnote';
 }
 return res.status(200).json(parsed);
 }catch(e){return res.status(500).json({error:'Die Analyse konnte nicht abgeschlossen werden.'})}
}
