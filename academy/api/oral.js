
const API_ROOT='https://generativelanguage.googleapis.com/v1beta/models/';
const MAX_AUDIO=2400000;
const ALLOWED=['audio/webm','audio/mp4','audio/m4a','audio/x-m4a','audio/ogg','audio/mpeg','audio/wav'];
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='POST')return res.status(405).json({error:'Nur POST erlaubt.'});
 if(!process.env.GEMINI_API_KEY)return res.status(503).json({error:'Die Audio-KI ist noch nicht konfiguriert. GEMINI_API_KEY fehlt.'});
 try{
  const origin=req.headers.origin,host=req.headers['x-forwarded-host']||req.headers.host;
  if(origin&&host&&new URL(origin).host!==host)return res.status(403).json({error:'Ungültige Anfrageherkunft.'});
  const input=typeof req.body==='string'?JSON.parse(req.body):req.body||{};
  const audio=input.audio||{};
  const base64=audio.base64,mime=String(audio.mimeType||'').split(';')[0];
  if(typeof base64!=='string'||!ALLOWED.includes(mime)||base64.length>Math.ceil(MAX_AUDIO*4/3)+1000||base64.length<100){
   return res.status(400).json({error:'Audioformat nicht unterstützt oder Datei zu groß (maximal 2,4 MB).'});
  }
  const actual=Buffer.from(base64,'base64');
  if(actual.length>MAX_AUDIO||!actual.length)return res.status(413).json({error:'Audio-Datei überschreitet die Größenbegrenzung.'});
  const title=String(input.topic||'Mündliche Deutschübung').slice(0,180);
  const prompt=String(input.prompt||'Begründe deine Meinung.').slice(0,600);
  const instruction=[
    'Du bist ein Deutsch-Sprachcoach für einen Jugendlichen in der österreichischen Oberstufe.',
    'Analysiere die beigefügte deutsche Sprachaufnahme als Sprechübung, nicht als schulische Prüfung.',
    'Aufgabe: '+title+'. Leitfrage: '+prompt,
    'Transkribiere möglichst wortgetreu die tatsächlich hörbaren deutschen Wörter. Markiere unsichere Teile mit [unverständlich].',
    'Bewerte Grammatik (Wortstellung, Fälle, Satzbau), Wortschatz, Argumentationslogik, roten Faden und Verständlichkeit anhand konkreter hörbarer Beispiele.',
    'Die Aufnahme kann stockend sein und Pausen enthalten. Werte normalen Akzent, Mehrsprachigkeit oder gewöhnliche Denkpausen nicht als Fehler.',
    'Mache keine Aussagen über Identität, Herkunft, emotionale Verfassung, medizinische Eigenschaften oder geistige Fähigkeiten.',
    'Wenn Sprachqualität nicht zur verlässlichen Ausspracheanalyse reicht, sage das ausdrücklich. Erfinde keine Fehler und keine Belege.',
    'Gib höchstens drei umsetzbare Verbesserungen und eine kurze positive Rückmeldung. Keine numerische Note.',
    'Antworte ausschließlich als gültiges JSON: {"transcript":"wörtliche Transkription","strengths":["belegte Stärke"],"structure":"klarer Befund zu Einleitung/Hauptteil/Schluss","logic":"Argumente und Begründungen","grammar":"konkrete sprachliche Korrekturen mit Zitaten aus gesprochener Passage","fluency":"wohlwollende Einschätzung, Unsicherheit benennen","improvements":[{"issue":"konkretes Ziel","reason":"belegter Grund mit Ausschnitt","tip":"so beim nächsten Sprechen verbessern"}]}.'
  ].join('\n');
  const model=process.env.GEMINI_MODEL||'gemini-3.5-flash';
  const response=await fetch(API_ROOT+encodeURIComponent(model)+':generateContent',{
   method:'POST',
   headers:{'Content-Type':'application/json','x-goog-api-key':process.env.GEMINI_API_KEY},
   body:JSON.stringify({contents:[{role:'user',parts:[{text:instruction},{inline_data:{mime_type:mime,data:base64}}]}],generationConfig:{temperature:0.15,responseMimeType:'application/json'}})
  });
  const upstream=await response.json().catch(()=>({}));
  if(!response.ok)return res.status(502).json({error:response.status===404?'Das KI-Modell ('+model+') ist für dieses Google-Projekt nicht verfügbar (404).':'Der KI-Dienst konnte die Aufnahme nicht verarbeiten ('+response.status+').'});
  const body=upstream?.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('')||'';
  let parsed;try{parsed=JSON.parse(body)}catch{return res.status(502).json({error:'Der KI-Dienst lieferte keine gültige Audioauswertung.'})}
  if(typeof parsed.transcript!=='string'||!Array.isArray(parsed.improvements)||!Array.isArray(parsed.strengths))return res.status(502).json({error:'Die Audioauswertung ist unvollständig.'});
  return res.status(200).json({transcript:parsed.transcript.slice(0,10000),strengths:parsed.strengths.slice(0,4),structure:parsed.structure||'',logic:parsed.logic||'',grammar:parsed.grammar||'',fluency:parsed.fluency||'',improvements:parsed.improvements.slice(0,3)});
 }catch(error){return res.status(500).json({error:'Audioanalyse fehlgeschlagen. Bitte erneut versuchen.'})}
}
