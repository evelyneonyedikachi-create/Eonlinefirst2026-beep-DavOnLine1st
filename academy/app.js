
const STORE='david_deutsch_academy_v1';
const exercises=[
{type:'Leserbrief',title:'Kleidung ist immer auch politisch',words:'270–300',task:'Verfasse einen Leserbrief zum Kommentar in Maxima. Fasse den Inhalt kurz zusammen, nimm zur Bodypositivity-Bewegung Stellung und appelliere im Sinne deiner Argumentation. Nutze den Originalartikel, wenn du ihn vorliegen hast.',steps:['Anrede + Artikelbezug','Sachliche Zusammenfassung','Eigene Meinung','Zwei Argumente mit Beispielen','Appell und Grußformel']},
{type:'Leserbrief',title:'Jugendliche & soziale Medien',words:'270–300',task:'Schreibe einen Leserbrief zu einem im Unterricht gelesenen Kommentar über soziale Medien. Stelle seine Aussage dar, beziehe Stellung und appelliere an die Leserschaft. Ohne Originalartikel: nur als freie Übung verwenden.',steps:['Anrede','Artikelbezug','Zusammenfassung','Stellungnahme','Appell']},
{type:'Erörterung',title:'Edelweißpiraten – Mut & Widerstand',words:'300–450',task:'Erörtere, ob es mutig ist, gegen Gruppenzwang Stellung zu beziehen. Beziehe dich auf die Unterrichtsmaterialien zu den Edelweißpiraten. Erfinde keine Buchzitate.',steps:['Einleitung','These','Argument + Begründung + Beispiel','Gegenargument','Fazit']},
{type:'Erörterung',title:'Kanak Kids – Identität & Zugehörigkeit',words:'300–450',task:'Erörtere, inwiefern Sprache das Gefühl der Zugehörigkeit beeinflussen kann. Nutze nur überprüfte Unterrichtsnotizen zu Kanak Kids.',steps:['Fragestellung','These','Zwei Argumente','Gegenperspektive','Schluss']},
{type:'Erörterung',title:'KI und Schule',words:'300–450',task:'Sollten Jugendliche KI beim Lernen verwenden dürfen? Erörtere Chancen, Risiken und Regeln und begründe deine Position.',steps:['Einleitung','Pro','Kontra','Eigene Position','Schluss']}
];
const rules=[
['Haupt- und Nebensatz','In einem durch „dass“ eingeleiteten Nebensatz steht das konjugierte Verb am Ende.','Ich denke, dass jeder Mensch respektiert werden sollte.','Ich denke, dass jeder Mensch sollte respektiert werden.','Ergänze: Ich denke, dass jeder Mensch ___ (respektiert / werden / sollte).','respektiert werden sollte'],
['Verbzweitstellung','Im deutschen Hauptsatz steht das finite Verb normalerweise an zweiter Position.','Heute schreibt David einen Text.','Heute David schreibt einen Text.','Ergänze: Heute ___ (David / einen Text / schreibt).','schreibt David einen Text'],
['Weil-Satz','Im Nebensatz mit „weil“ steht das konjugierte Verb am Ende.','Ich übe, weil ich besser werden möchte.','Ich übe, weil ich möchte besser werden.','Ergänze: Ich übe, weil ___ (ich / besser / werden / möchte).','ich besser werden möchte'],
['Obwohl-Satz','„Obwohl“ leitet einen Nebensatz mit Verbendstellung ein.','Obwohl es schwierig ist, versuche ich es.','Obwohl es ist schwierig, versuche ich es.','Ergänze: Obwohl ___ (es / schwierig / ist), übe ich.','es schwierig ist'],
['Relativsätze','Relativsätze werden durch Kommas abgetrennt.','Menschen, die anders sind, verdienen Respekt.','Menschen die anders sind verdienen Respekt.','Setze Kommas: Menschen die anders sind verdienen Respekt.','Menschen, die anders sind, verdienen Respekt.'],
['Dativ','Das Verb „helfen“ erfordert den Dativ.','Wir helfen den Jugendlichen.','Wir helfen die Jugendlichen.','Ergänze: Wir helfen ___ (die Jugendlichen).','den Jugendlichen'],
['Adjektivendungen','Nach „mit einem“ erhält das Adjektiv die Endung -en.','Mit einem guten Argument überzeugst du.','Mit einem gutes Argument überzeugst du.','Ergänze: Mit einem ___ Argument (gut).','guten'],
['Präpositionen','In der formalen Standardsprache steht „wegen“ gewöhnlich mit dem Genitiv.','Wegen des starken Drucks schweigen manche.','Wegen dem starken Druck schweigen manche.','Ergänze: Wegen ___ (der starke Druck).','des starken Drucks'],
['Konjunktiv II','„Hätte“ drückt eine hypothetische Bedingung aus.','Wenn ich Zeit hätte, würde ich üben.','Wenn ich Zeit habe, würde ich üben.','Ergänze: Wenn ich mehr Zeit ___ (haben).','hätte'],
['Satzverbindungen','Nach „deshalb“ folgt im Aussagesatz unmittelbar das finite Verb.','Deshalb überarbeite ich den Text.','Deshalb ich überarbeite den Text.','Ergänze: Deshalb ___ (ich / den Text / überarbeite).','überarbeite ich den Text'],
['Kommasetzung','Vor einem eingeleiteten dass-Satz steht ein Komma.','Ich hoffe, dass du mich verstehst.','Ich hoffe dass du mich verstehst.','Setze Kommas: Ich hoffe dass du mich verstehst.','Ich hoffe, dass du mich verstehst.'],
['Formaler Ausdruck','Ein Leserbrief verlangt eine angemessen sachliche Sprache.','Meiner Ansicht nach ist diese Entwicklung problematisch.','Ich finde das voll blöd.','Schreibe sachlicher: Ich finde das voll blöd.','Meiner Ansicht nach ist diese Entwicklung problematisch.'],
['Argumentieren','Argumente bestehen aus Behauptung, Begründung und Beispiel.','Lernen ist wichtig, weil es Selbstständigkeit fördert. Zum Beispiel …','Lernen ist wichtig. Ist einfach so.','Schreibe eine Begründung mit „weil“ und ein Beispiel.','']
];
const nav=[['home','⌂','Mein Dashboard'],['grammar','✎','Grammatik & Satzbau'],['letters','▤','Leserbrief'],['essays','⚖','Erörterung'],['session','◷','40-Minuten Training'],['feedback','✓','Meine Korrekturen'],['progress','↗','Mein Fortschritt']];
const initial=()=>({practice:{},attempts:[],reports:[],selected:0,deadline:null});
let state;try{state=Object.assign(initial(),JSON.parse(localStorage.getItem(STORE)||'{}'))}catch{state=initial()}
let page='home',ruleIndex=0,files=[],transcription='',report=null;
const el=id=>document.getElementById(id);
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=()=>localStorage.setItem(STORE,JSON.stringify(state));
const button=(name,action,primary)=>'<button class="btn'+(primary?' primary':'')+'" data-act="'+action+'">'+name+'</button>';
const head=(eyebrow,title,intro)=>'<div class="eyebrow">'+eyebrow+'</div><h1 class="title">'+title+'</h1><p class="intro">'+intro+'</p>';
const card=contents=>'<div class="card">'+contents+'</div>';
const chosen=()=>exercises[state.selected]||exercises[0];
function render(){
 el('menu').innerHTML=nav.map(n=>'<button class="nav'+(n[0]===page?' active':'')+'" data-nav="'+n[0]+'"><span>'+n[1]+'</span>'+n[2]+'</button>').join('');
 let body='';
 if(page==='home')body=home();if(page==='grammar')body=grammar();if(page==='letters')body=textType('Leserbrief');if(page==='essays')body=textType('Erörterung');if(page==='session')body=session();if(page==='feedback')body=feedback();if(page==='progress')body=progress();
 el('app').innerHTML=body+'<p class="footer">OnlineFirst · Private Lerninitiative · KI-Feedback ersetzt keine Lehrkraft.</p>';
 document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>go(b.dataset.nav));
 document.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>act(b.dataset.act));
 if(el('selectedTask'))el('selectedTask').onchange=e=>{state.selected=Number(e.target.value);save();render()};
 if(el('fileUpload'))el('fileUpload').onchange=e=>{files=Array.from(e.target.files);el('fileInfo').textContent=files.map(f=>f.name).join(' • ')||'Keine Datei gewählt'};
 if(el('importProgress'))el('importProgress').onchange=importData;
 if(page==='session')tick();
}
function go(p){page=p;render();window.scrollTo(0,0)}
function home(){
 const days=[['Montag','Grammatik & Satzbau','grammar'],['Dienstag','Leserbrief','letters'],['Donnerstag','Erörterung','essays'],['Samstag','Prüfungssimulation','session']];
 return head('Deutsch Schreibakademie','Besser schreiben. Mit jedem Versuch.','Dein ruhiger Lernplatz für deutsche Schultexte: verstehen, planen, mit der Hand schreiben und selbst verbessern.')+
 '<div class="three">'+card('<span class="muted small">Schreibversuche</span><div class="big-number">'+state.attempts.length+'</div>')+card('<span class="muted small">Grammatikthemen geübt</span><div class="big-number">'+Object.keys(state.practice).length+' / '+rules.length+'</div>')+card('<span class="muted small">Wochenziel</span><div class="big-number">4 × 40</div><span class="small muted">Minuten</span>')+'</div>'+
 card('<h2>Diese Woche</h2><div class="two">'+days.map(d=>'<div class="tile"><span class="day">'+d[0]+'</span><h3>'+d[1]+'</h3>'+button('Öffnen →','go:'+d[2])+'</div>').join('')+'</div>')+
 card('<h2>So läuft deine Schreibübung ab</h2><p class="muted">Aufgabe wählen → auf Papier schreiben → Scan prüfen → eigene Fehler verbessern.</p><div class="actions">'+button('40-Minuten-Training','go:session',true)+button('Grammatik üben','go:grammar')+'</div>');
}
function grammar(){
 const r=rules[ruleIndex];
 return head('Grammatikwerkstatt','Grammatik & Satzbau','Immer nur eine Regel und eine Aufgabe zur gleichen Zeit.')+
 card('<h2>Thema auswählen</h2><div class="tabbar">'+rules.map((x,i)=>'<button class="tab'+(i===ruleIndex?' selected':'')+'" data-act="rule:'+i+'">'+(i+1)+'. '+esc(x[0])+'</button>').join('')+'</div>')+
 card('<span class="eyebrow">Regel</span><h2>'+esc(r[0])+'</h2><p>'+esc(r[1])+'</p><div class="two"><div class="notice good"><b>Richtig</b><p>'+esc(r[2])+'</p></div><div class="notice"><b>Typischer Fehler</b><p>'+esc(r[3])+'</p></div></div><div class="divider"></div><h3>Deine Aufgabe</h3><p>'+esc(r[4])+'</p><label for="grammarInput">Schreibe deine Antwort</label><input id="grammarInput" type="text" autocomplete="off"><div class="actions">'+button('Antwort prüfen','grade',true)+button('Tipp anzeigen','hint')+'</div><p class="status" id="grammarStatus" aria-live="polite"></p>');
}
function textType(type){
 const list=exercises.map((t,i)=>({...t,index:i})).filter(t=>t.type===type);
 const steps=type==='Leserbrief'?['Anrede & Artikelbezug','Zusammenfassung','Eigene Stellungnahme','Argumente & Beispiele','Appell & Schluss']:['Einleitung','These','Argumente mit Begründung','Gegenargument','Fazit'];
 return head('Textsorten','Der '+type,'Erst den Aufbau verstehen, dann eine Aufgabe auswählen.')+
 card('<h2>Aufbau in fünf Schritten</h2><div class="three">'+steps.map((s,i)=>'<div class="tile"><div class="day">SCHRITT '+(i+1)+'</div><h3>'+s+'</h3></div>').join('')+'</div><details><summary>Hilfreiche Formulierungen</summary><p>Meiner Ansicht nach … · Ein wichtiger Grund ist … · Beispielsweise … · Abschließend …</p></details>')+
 '<h2 style="margin-top:28px">Schreibaufgaben</h2><div class="two">'+list.map(t=>card('<span class="tag">'+type+'</span><h3>'+esc(t.title)+'</h3><p class="muted small">'+esc(t.words)+' Wörter</p><p>'+esc(t.task)+'</p><div class="actions">'+button('Aufgabe starten','task:'+t.index,true)+'</div>')).join('')+'</div>';
}
function session(){
 const t=chosen();
 return head('Schreibtraining','40 Minuten. Stift und Papier.','Du schreibst selbstständig. Korrektur und Upload folgen erst danach.')+
 '<div class="two">'+card('<h2>1 · Deine Aufgabe</h2><label for="selectedTask">Aufgabe wählen</label><select id="selectedTask">'+exercises.map((x,i)=>'<option value="'+i+'"'+(i===state.selected?' selected':'')+'>'+esc(x.type+' – '+x.title)+'</option>').join('')+'</select><p class="tag">'+t.words+' Wörter</p><div class="source">'+esc(t.task)+'</div><details><summary>Aufbau-Checkliste</summary>'+t.steps.map(s=>'<p>✓ '+esc(s)+'</p>').join('')+'</details><div class="actions">'+button('Aufgabe drucken','print')+'</div>')+
 card('<h2>2 · Jetzt schreiben</h2><div class="timer" id="timer">40:00</div><p class="muted">Der Timer bleibt beim normalen Aktualisieren erhalten.</p><div class="actions">'+(state.deadline?button('Schreiben beenden','finish',true):button('40 Minuten starten','start',true))+button('Timer zurücksetzen','reset')+'</div><div class="divider"></div><h3>3 · Scannen und verbessern</h3><p class="muted">Nach dem Schreiben fotografierst oder scannst du die Seiten.</p>'+button('Zur Korrektur →','go:feedback')+'</div>')+'</div>';
}
function feedback(){
 return head('Geführte Korrektur','Meine Korrekturen','Erst Transkription kontrollieren. Danach erhältst du Hinweise, aber nicht sofort eine vollständige Musterlösung.')+
 card('<h2>1 · Handschrift hochladen</h2><p class="muted small">PDF/JPG/PNG, max. 2 MB je Datei und insgesamt 3 MB. Der Scan wird nur für die angeforderte KI-Analyse übertragen; er wird nicht in deinem lokalen Fortschritt abgelegt.</p><label for="fileUpload">Dateien auswählen</label><input id="fileUpload" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"><p class="small muted" id="fileInfo">'+esc(files.map(f=>f.name).join(' • ')||'Keine Datei gewählt')+'</p><div class="notice">Bitte vor dem Hochladen Namen, Schulangaben und andere persönliche Daten abdecken. Die KI kann sich irren.</div><div class="actions">'+button('Handschrift analysieren','scan',true)+'</div><p id="scanStatus" class="status" aria-live="polite"></p>')+
 card('<h2>2 · Transkription überprüfen</h2><p class="muted small">Kontrolliere, ob die KI deine Handschrift richtig gelesen hat. Du kannst auch selbst einen Text eingeben.</p><textarea id="transcript" rows="9" placeholder="Die erkannte Handschrift erscheint hier …">'+esc(transcription)+'</textarea><div class="actions">'+button('Geführte Fehleranalyse','review',true)+'</div><p class="status" id="reviewStatus" aria-live="polite"></p>')+
 card('<h2>3 · Deine Fehler verbessern</h2><div id="reportBox">'+(report?reportHtml(report):'<p class="muted">Noch keine Analyse vorhanden.</p>')+'</div>');
}
function reportHtml(r){
 let issues=Array.isArray(r.issues)?r.issues:[];
 return '<div class="answer"><b>Überblick</b><p>'+esc(r.summary||'')+'</p><p>'+esc(r.wordCount||'–')+' Wörter (Schätzung)</p></div>'+issues.map((it,i)=>'<div class="task"><b>'+esc(it.category)+'</b><p><b>Original:</b> '+esc(it.original)+'</p><p>'+esc(it.explanation)+'</p><details><summary>Hinweis öffnen</summary>'+esc(it.hint)+'</details><label for="fix'+i+'">Versuche die Korrektur selbst</label><input id="fix'+i+'" type="text"><div class="actions">'+button('Lösung anzeigen','model:'+i)+'</div><div class="answer hidden" id="solution'+i+'">'+esc(it.exampleCorrection)+'</div></div>').join('')+'<div class="actions">'+button('Feedback lokal speichern','saveReport',true)+'</div>';
}
function progress(){
 return head('Mein Lernstand','Deine Fortschritte','Die Daten liegen nur in diesem Browser, sofern du keine externe Analyse anforderst.')+
 card('<h2>Letzte Schreibversuche</h2>'+(state.attempts.length?state.attempts.slice().reverse().map(a=>'<div class="task"><b>'+esc(a.title)+'</b><div class="small muted">'+esc(a.date)+' · '+esc(a.status)+'</div></div>').join(''):'<p class="muted">Noch kein Schreibversuch dokumentiert.</p>'))+
 card('<h2>Backup & Datenschutz</h2><p class="muted">Aktualisieren der Seite löscht deinen Fortschritt nicht. Ein neues Gerät oder gelöschte Browserdaten können ihn jedoch entfernen.</p><div class="actions">'+button('Fortschritt exportieren','export',true)+'<label class="btn" style="margin:0">Fortschritt importieren<input id="importProgress" type="file" accept=".json,application/json" style="display:none"></label>'+button('Alle lokalen Daten löschen','clear')+'</div>');
}
function fmt(ms){let s=Math.ceil(ms/1000);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function tick(){if(!el('timer'))return;if(!state.deadline){el('timer').textContent='40:00';return}let left=state.deadline-Date.now();el('timer').textContent=fmt(Math.max(0,left));if(left<=0){state.deadline=null;record('Zeit abgelaufen');save();render();alert('Die 40 Minuten sind vorbei. Scanne deine Arbeit für die Korrektur.');}}
function record(status){state.attempts.push({title:chosen().title,date:new Date().toLocaleString('de-AT'),status});}
async function api(mode){
 const status=el(mode==='scan'?'scanStatus':'reviewStatus');
 if(mode==='scan'&&!files.length){status.textContent='Wähle zuerst eine Datei.';return}
 if(files.some(f=>f.size>2e6)||files.reduce((n,f)=>n+f.size,0)>3e6){status.textContent='Bitte Scans verkleinern: 2 MB je Datei, 3 MB insgesamt.';return}
 const text=mode==='review'?(el('transcript').value||''):'';
 if(mode==='review'&&!text.trim()){status.textContent='Füge zuerst die Transkription ein.';return}
 status.textContent='Analyse läuft …';
 try{
 const upload=await Promise.all((mode==='scan'?files:[]).map(async f=>({name:f.name,mimeType:f.type,base64:await new Promise((ok,bad)=>{let r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=bad;r.readAsDataURL(f)})})));
 const res=await fetch('/api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode,text,files:upload,task:chosen()})});
 const result=await res.json();if(!res.ok)throw Error(result.error||'KI-Dienst nicht verfügbar');
 if(mode==='scan'){transcription=result.transcription||'';el('transcript').value=transcription;status.textContent='Transkription bereit. Prüfe sie vor der Analyse.'}
 else{report=result;el('reportBox').innerHTML=reportHtml(result);el('reportBox').querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>act(b.dataset.act));status.textContent='Rückmeldung bereit. Korrigiere zunächst selbst.'}
 }catch(e){status.textContent='Analyse nicht verfügbar: '+e.message}
}
function act(a){
 if(a.startsWith('go:'))return go(a.slice(3));
 if(a.startsWith('rule:')){ruleIndex=+a.slice(5);return render()}
 if(a.startsWith('task:')){state.selected=+a.slice(5);save();return go('session')}
 if(a.startsWith('model:')){let box=el('solution'+a.slice(6));if(box)box.classList.toggle('hidden');return}
 if(a==='hint'){el('grammarStatus').textContent='Tipp: Lies die Regel und vergleiche die zwei Beispielsätze.';return}
 if(a==='grade'){let v=el('grammarInput').value.trim(),answer=rules[ruleIndex][5];if(!v)return;state.practice[ruleIndex]=(state.practice[ruleIndex]||0)+1;save();el('grammarStatus').textContent=answer?(v.toLowerCase().replace(/[.,]/g,'')===answer.toLowerCase().replace(/[.,]/g,'')?'Richtig! Gut gemacht.':'Noch einmal versuchen. Mögliche Lösung: '+answer):'Prüfe deine Formulierung anhand der Regel. Mehrere Lösungen sind möglich.';return}
 if(a==='start'){state.deadline=Date.now()+40*60000;save();return render()}
 if(a==='finish'){if(!confirm('Schreibzeit beenden und den Versuch dokumentieren?'))return;state.deadline=null;record('Schreibzeit abgeschlossen');save();return go('feedback')}
 if(a==='reset'){if(confirm('Timer wirklich zurücksetzen?')){state.deadline=null;save();render()}return}
 if(a==='print')return window.print();
 if(a==='scan'||a==='review')return api(a);
 if(a==='saveReport'){if(!report)return;state.reports.push({date:new Date().toISOString(),task:chosen().title,report});save();alert('Feedback im Browser gespeichert.');return}
 if(a==='export'){const blob=new Blob([JSON.stringify({app:'DeutschSchreibakademie',state},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='deutsch-akademie-fortschritt.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return}
 if(a==='clear'){if(!confirm('Wirklich alle lokalen Fortschritte löschen?'))return;state=initial();save();return render()}
}
async function importData(e){try{const f=e.target.files[0];if(!f)return;const x=JSON.parse(await f.text());if(x.app!=='DeutschSchreibakademie'||!x.state||!Array.isArray(x.state.attempts))throw Error('Unbekanntes Format');if(!confirm('Lokale Daten mit diesem Backup ersetzen?'))return;state=Object.assign(initial(),x.state);save();render()}catch(err){alert('Import fehlgeschlagen: '+err.message)}}
render();setInterval(()=>{if(page==='session')tick()},1000);
