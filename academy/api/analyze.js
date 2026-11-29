
const MAX_FILE=2*1024*1024;
const GEMINI_URL='https://generativelanguage.googleapis.com/v1beta/models/';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 res.setHeader('X-Content-Type-Options','nosniff');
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
  instruction='Du bist ein hilfreicher, sachlicher Deutsch-Schreibcoach für einen 16-jährigen Schüler der österreichischen Oberstufe. Aufgabe: '+topic+'. Analysiere folgenden selbst verfassten Text, jedoch NICHT mit vollständiger Musterlösung. Zitiere nur tatsächliche Textteile. Priorisiere maximal 5 Fehler mit Grammatikregeln und kurzen Hinweisen. Unterscheide Regelverstöße von bloßen Stilalternativen. Die Beispielkorrektur wird der Benutzeroberfläche erst nach einem eigenen Korrekturversuch gezeigt. Gib NUR gültiges JSON zurück nach Schema {"summary":"knappe Gesamtrückmeldung","wordCount":123,"issues":[{"category":"Grammatik","original":"wörtlicher Ausschnitt","explanation":"klare Regel","hint":"Anstoß zur eigenen Korrektur","exampleCorrection":"ein möglicher korrigierter Satz"}]}. Kein Schulnotenersatz. TEXT: '+raw;
 }
 parts.unshift({text:instruction});
 const model=process.env.GEMINI_MODEL||'gemini-2.5-flash';
 const response=await fetch(GEMINI_URL+encodeURIComponent(model)+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':process.env.GEMINI_API_KEY},body:JSON.stringify({contents:[{role:'user',parts}],generationConfig:{temperature:0.15,responseMimeType:'application/json'}})});
 const payload=await response.json();
 if(!response.ok)return res.status(502).json({error:'KI-Anbieter meldet einen Fehler ('+response.status+'). Bitte Konfiguration prüfen.'});
 const output=payload?.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('')||'';
 let parsed;
 try{parsed=JSON.parse(output)}catch{return res.status(502).json({error:'Die KI hat kein gültiges Auswertungsformat geliefert.'})}
 if(input.mode==='scan'&&typeof parsed.transcription!=='string')return res.status(502).json({error:'Keine gültige Transkription erhalten.'});
 if(input.mode==='review'&&(!Array.isArray(parsed.issues)||typeof parsed.summary!=='string'))return res.status(502).json({error:'Kein gültiger Feedback-Bericht erhalten.'});
 return res.status(200).json(parsed);
 }catch(e){return res.status(500).json({error:'Die Analyse konnte nicht abgeschlossen werden.'})}
}
