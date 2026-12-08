(function(){
 'use strict';
 const LEGACY_SYNC_ALLOWED=false; // Shared-code single-row prototype is unsafe for multiple learners; preserve code but keep it dormant.
 const DEVICE_KEY='academy_student_sync_code_v1';
 const PARENT_KEY='academy_parent_view_code_v1';
 let app=null,busy=false,pending=false,version=0,timeout=null,progress=null,parentBusy=false;
 let status='Fortschritt auf diesem Gerät gespeichert. Noch keine Gerätesynchronisierung.';
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const readCode=()=>{try{return localStorage.getItem(DEVICE_KEY)||''}catch{return ''}};
 const parentCode=()=>{try{return sessionStorage.getItem(PARENT_KEY)||''}catch{return ''}};
 function panel(){
  if(!LEGACY_SYNC_ALLOWED)return '<section class="sync-panel"><div class="section-head"><strong>Private Lernprofile</strong><span class="tag">Einladungszugang</span></div><p class="muted small">Die frühere Freischaltcode-Synchronisierung ist zur Datensicherheit pausiert. Dein Lernfortschritt bleibt auf diesem Gerät gespeichert; vor einem Profilwechsel bitte das vollständige Backup unter „Fortschritte“ herunterladen.</p><div class="actions"><a class="btn primary" href="/secure-profiles.html">Geschützte Profile öffnen</a></div></section>';
  const paired=!!readCode();
  return '<section class="sync-panel"><div class="section-head"><strong>Handy & Laptop synchronisieren</strong><span class="tag">'+(paired?'Verbunden':'Nicht verbunden')+'</span></div>'+
   '<p class="muted small">Ein Lerncode auf beiden Geräten verbindet deine Übungen, Grammatiktexte, Wortschatzziele und Fortschritte über eine private Google-Tabelle. Bilder und Sprachaufnahmen werden nicht übertragen.</p>'+
   '<p class="status" id="academySyncStatus" role="status">'+escape(status)+'</p><div class="actions">'+
   '<button class="btn primary" data-cmd="syncLink">'+(paired?'Jetzt synchronisieren':'Geräte verbinden')+'</button>'+
   (paired?'<button class="btn" data-cmd="syncUnlink">Verbindung lösen</button>':'')+'</div></section>';
 }
 function parentPage(){
  if(!LEGACY_SYNC_ALLOWED)return '<div class="eyebrow">Geschützter Elternbereich</div><h1 class="title">Elternansicht</h1><p class="intro">Der neue Zugang nutzt persönliche Anmeldungen und getrennte Lernprofile. Erst nach Einrichtung der Einladung und der sicheren Übernahme sind Fortschritte über mehrere Geräte abrufbar.</p><div class="notice">Die frühere gemeinsam verwendete Google-Sheets-Zugangscode-Methode ist gesperrt. Es werden keine echten Schülerdaten über einen gemeinsamen Code freigegeben.</div><div class="actions"><a class="btn primary" href="/secure-profiles.html">Zur geschützten Anmeldung</a></div>';
  const summary=progress;
  return '<div class="eyebrow">Privater Elternbereich</div><h1 class="title">Davids Lernfortschritt</h1><p class="intro">Der aktuelle Stand kommt aus einer privaten Google-Tabelle. Nur mit dem Elterncode zugänglich.</p>'+
  '<div class="actions"><button class="btn primary" data-cmd="parentRefresh">'+(parentCode()?'Bericht aktualisieren':'Elterncode eingeben')+'</button>'+
  (parentCode()?'<button class="btn" data-cmd="parentLogout">Abmelden</button>':'')+'</div>'+
  '<p class="status" id="parentSyncStatus" role="status">'+(parentBusy?'Daten werden geladen …':summary?'Zuletzt synchronisiert: '+escape(summary.updatedAt||'unbekannt'):'Bitte mit dem Elterncode anmelden.')+'</p>'+
  (summary?parentSummary(summary):'<div class="notice">Der Bericht zeigt nur aggregierte Lernfortschritte, keine vollständigen Schülerarbeiten, Scans oder Tonaufnahmen.</div>');
 }
 function parentSummary(data){
  const completed=data.completed||{},week=app.weekIdx(),weekTasks=app.planFor(week);
  const count=weekTasks.filter(t=>completed[week+':'+t.id]).length;
  const last=Math.min(8,week+1);
  const weeks=Array.from({length:last},(_,i)=>week-i);
  return '<div class="compact-metrics"><div class="metric-card metric-blue"><span>Diese Woche</span><strong>'+count+'/4</strong><small>Erledigt</small></div>'+
   '<div class="metric-card metric-teal"><span>Insgesamt</span><strong>'+Object.keys(completed).length+'</strong><small>Pflichtaufgaben</small></div>'+
   '<div class="metric-card metric-orange"><span>Schreibversuche</span><strong>'+Number(data.writingAttempts||0)+'</strong><small>Dokumentiert</small></div></div>'+
   '<details class="study-fold tone-blue" open><summary><span class="fold-heading">Wochenaufgaben</span></summary><div class="fold-content">'+
   weeks.map(w=>'<div class="task"><h3>Woche '+(w+1)+' – '+app.planFor(w).filter(t=>completed[w+':'+t.id]).length+'/4</h3>'+
   app.planFor(w).map(t=>'<p class="parent-task '+(completed[w+':'+t.id]?'done':'open')+'">'+(completed[w+':'+t.id]?'✓':'○')+' '+escape(t.day+' · '+t.title)+' – '+(completed[w+':'+t.id]?'erledigt':'offen')+'</p>').join('')+'</div>').join('')+
   '</div></details>'+
   '<details class="study-fold tone-amber"><summary><span class="fold-heading">Grammatik-Stärken und Wiederholungsziele</span></summary><div class="fold-content"><b>Stärken</b>'+
   (data.strengths?.length?data.strengths.map(x=>'<p>'+escape(app.grammarRules[x.rule]?.[0]||'Regel')+' · '+x.passes+'× sicher</p>').join(''):'<p class="muted">Noch keine gesicherten Stärken.</p>')+
   '<b>Wiederholen</b>'+(data.weaknesses?.length?data.weaknesses.map(x=>'<p>'+escape(app.grammarRules[x.rule]?.[0]||'Regel')+' · '+x.missed+'× auffällig</p>').join(''):'<p class="muted">Keine belegten Schwächen.</p>')+'</div></details>'+
   '<details class="study-fold tone-green"><summary><span class="fold-heading">Wortschatz und mündliches Training</span></summary><div class="fold-content">'+
   '<p><b>Aktuelle Wortschatzziele:</b> '+escape((data.vocabularyGoals||[]).join(', ')||'Noch keine')+'</p>'+
   '<p><b>Wiederholte Wörter:</b> '+escape((data.repeatedVocabulary||[]).map(x=>x.word+' ('+x.count+'×)').join(', ')||'Noch keine')+'</p>'+
   '<p>Analysierte Textquellen: '+Number(data.vocabularySources||0)+'</p>'+
   '<p>Geübte mündliche Themen: '+Number(data.oralTopicsPractised||0)+'</p>'+
   '<p>Textfeedback-Berichte: '+Number(data.textReports||0)+' · Mündliche Feedback-Berichte: '+Number(data.oralReports||0)+'</p></div></details>'+
   '<p class="muted small">Dies sind synchronisierte Selbstauskünfte aus den Academy-Daten, keine Schulnoten. Letzte Synchronisierung: '+escape(data.updatedAt||'unbekannt')+'.</p>';
 }
 function notify(){const e=document.getElementById('academySyncStatus');if(e)e.textContent=status;}
 async function push(){
  const code=readCode();
  if(!app||!code||busy)return;
  if(!navigator.onLine){status='Offline. Alles bleibt lokal; die Synchronisierung wird bei der nächsten Verbindung versucht.';notify();return;}
  busy=true;pending=false;
  const before=version,state=JSON.parse(JSON.stringify(app.getState()));
  status='Synchronisierung läuft …';notify();
  try{
   const response=await fetch('/api/sync',{method:'POST',headers:{'Content-Type':'application/json','X-Academy-Pairing-Code':code},body:JSON.stringify({action:'save',device:'learner-browser',state})});
   const json=await response.json().catch(()=>({}));
   if(!response.ok||!json.ok)throw Error(json.error||'Synchronisierung fehlgeschlagen.');
   if(before===version){
    app.applyState(json.state);
    if(['home','progress','vocabulary'].includes(app.getPage()))app.render();
   }else{pending=true;}
   status='✓ Zuletzt synchronisiert: '+new Date().toLocaleString('de-AT');
  }catch(error){
   status='Noch nicht synchronisiert: '+String(error.message||'Verbindungsfehler')+'. Lokale Daten bleiben erhalten.';
   if(String(error.message||'').includes('Zugriffscode')){try{localStorage.removeItem(DEVICE_KEY)}catch{}}
  }finally{
   busy=false;notify();
   if(pending){pending=false;queue();}
  }
 }
 function queue(){
  if(!LEGACY_SYNC_ALLOWED||!readCode())return;
  version++;pending=true;
  if(timeout)clearTimeout(timeout);
  timeout=setTimeout(push,1000);
 }
 async function link(){
  let code=readCode();
  if(!code){
   code=(prompt('Lerncode eingeben: Bitte denselben Code auf dem Handy und Laptop verwenden.')||'').trim();
   if(!code)return;
   try{localStorage.setItem(DEVICE_KEY,code)}catch{status='Browser-Speicherung nicht verfügbar.';notify();return;}
  }
  await push();
  if(app&&['home','progress'].includes(app.getPage()))app.render();
 }
 function unlink(){
  if(!confirm('Gerätesynchronisierung hier lösen? Der lokale Lernstand bleibt gespeichert.'))return;
  try{localStorage.removeItem(DEVICE_KEY)}catch{}
  status='Verbindung getrennt; Fortschritt bleibt lokal.';app.render();
 }
 async function loadParent(){
  if(parentBusy)return;
  let code=parentCode();
  if(!code){
   code=(prompt('Privaten Elterncode eingeben:')||'').trim();if(!code)return;
   try{sessionStorage.setItem(PARENT_KEY,code)}catch{}
  }
  parentBusy=true;app.render();
  try{
   const response=await fetch('/api/sync',{method:'POST',headers:{'Content-Type':'application/json','X-Academy-Pairing-Code':code},body:JSON.stringify({action:'parent'})});
   const result=await response.json().catch(()=>({}));
   if(!response.ok||!result.ok)throw Error(result.error||'Elternbericht nicht verfügbar.');
   progress=result.report;
  }catch(error){
   progress=null;
   if(String(error.message||'').includes('Zugriffscode'))sessionStorage.removeItem(PARENT_KEY);
   alert('Elternansicht: '+error.message);
  }finally{parentBusy=false;app.render()}
 }
 function command(c){
  if(c==='syncLink'&&!LEGACY_SYNC_ALLOWED)return window.location.assign('/secure-profiles.html');
  if(c==='syncLink')return link();
  if(c==='syncUnlink')return unlink();
  if(c==='parentRefresh')return loadParent();
  if(c==='parentLogout'){try{sessionStorage.removeItem(PARENT_KEY)}catch{}progress=null;app.render();return;}
 }
 function init(api){
  app=api;
  if(!LEGACY_SYNC_ALLOWED)return;
  if(readCode())queue();
  window.addEventListener('online',()=>{if(readCode())queue()});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&readCode())queue()});
 }
 window.AcademySync={init,panel,parentPage,command,queue,connected:()=>!!readCode()};
})();
