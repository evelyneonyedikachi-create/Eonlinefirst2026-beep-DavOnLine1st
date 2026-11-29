
// Feedback is emailed, not stored in a learner database.
// Set RESEND_API_KEY and FEEDBACK_FROM in the Vercel project settings.
// FEEDBACK_FROM must belong to a verified sender domain.
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='POST')return res.status(405).json({error:'Nur POST ist erlaubt.'});
 try{
  const input=typeof req.body==='string'?JSON.parse(req.body):req.body||{};
  const category=String(input.category||''),message=String(input.message||'').trim();
  const categories=['Neues Thema im Unterricht','Mehr Grammatikübungen','Mehr Schreibaufgaben','Fehler in der App','Sonstige Verbesserung'];
  if(String(input.website||'').trim())return res.status(400).json({error:'Anfrage nicht angenommen.'});
  if(!categories.includes(category)||message.length<10||message.length>2000)return res.status(400).json({error:'Bitte einen gültigen Verbesserungsvorschlag eingeben.'});
  const origin=req.headers.origin;
  const host=req.headers['x-forwarded-host']||req.headers.host;
  if(origin&&host&&new URL(origin).host!==host)return res.status(403).json({error:'Ungültige Herkunft der Anfrage.'});
  const key=process.env.RESEND_API_KEY,from=process.env.FEEDBACK_FROM;
  if(!key||!from)return res.status(503).json({error:'Der E-Mail-Versand ist noch nicht eingerichtet. Bitte später erneut versuchen.'});
  const response=await fetch('https://api.resend.com/emails',{
   method:'POST',
   headers:{'Authorization':'Bearer '+key,'Content-Type':'application/json'},
   body:JSON.stringify({
    from,
    to:['onlinefirst2026@gmail.com'],
    subject:'Deutsch Schreibakademie: '+category,
    text:'Neue Verbesserungsempfehlung aus der Deutsch Schreibakademie.\n\nKategorie: '+category+'\n\nVorschlag:\n'+message+'\n\nDie Nachricht wurde über die App übermittelt.'
   })
  });
  const result=await response.json().catch(()=>({}));
  if(!response.ok||!result.id)return res.status(502).json({error:'Der Maildienst hat die Nachricht nicht angenommen. Bitte erneut versuchen.'});
  return res.status(200).json({sent:true});
 }catch(error){return res.status(500).json({error:'Der Vorschlag konnte nicht gesendet werden.'})}
}
