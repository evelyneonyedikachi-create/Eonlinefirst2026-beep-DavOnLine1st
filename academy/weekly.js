
const KEY='david_deutsch_academy_v2';
const START=Date.UTC(2026,10,30);
const msweek=7*86400000;
const grammarRules=[
['Haupt- und Nebensatz','Ein Hauptsatz kann allein stehen. Ein Nebensatz braucht einen übergeordneten Satz und wird mit Komma abgetrennt.','Ich lerne, weil ich mein Deutsch verbessern möchte.'],
['Verbzweitstellung','Im Aussagesatz steht das finite Verb an zweiter Stelle.','Heute liest David einen Zeitungsartikel.'],
['Verbendstellung','Nach „dass“, „weil“ oder „obwohl“ steht das finite Verb im Nebensatz gewöhnlich am Ende.','Ich hoffe, dass ich meinen Ausdruck verbessere.'],
['Konjunktionen','Verbindungswörter machen Beziehungen sichtbar: weil (Grund), obwohl (Gegensatz), wenn (Bedingung).','Obwohl die Aufgabe schwierig ist, beginne ich ruhig.'],
['Kasus: Akkusativ und Dativ','Die Funktion des Wortes und die Rektion des Verbs bestimmen den Fall.','Der Lehrer erklärt dem Schüler den Satz.'],
['Artikel und Adjektive','Artikel, Kasus und Genus bestimmen die Endung des Adjektivs.','Mit einem überzeugenden Argument gelingt die Erörterung.'],
['Präpositionen','Bestimmte Präpositionen verlangen bestimmte Fälle.','Aufgrund des hohen Zeitdrucks plante sie sorgfältig.'],
['Konjunktiv II','Der Konjunktiv II beschreibt Möglichkeiten, Wünsche und hypothetische Situationen.','Wenn ich mehr Zeit hätte, würde ich gründlicher überarbeiten.'],
['Satzverbindungen','„Deshalb“, „trotzdem“, „außerdem“ verbinden Aussagen; danach steht das Verb an Position zwei.','Der Text war schwierig. Trotzdem verstand ich die Hauptaussage.'],
['Relativsätze','Ein Relativsatz ergänzt ein Nomen und wird durch Kommas abgetrennt.','Die Jugendliche, die den Brief schrieb, begründete ihre Meinung.'],
['Kommasetzung','Kommas trennen unter anderem Neben- und Relativsätze ab.','Ich glaube, dass alle Menschen Respekt verdienen.'],
['Sachlicher Ausdruck','Formelle Texte verwenden genaue, angemessene Aussagen statt Umgangssprache.','Meiner Ansicht nach ist dieser Vorschlag problematisch.'],
['Argumentation','Eine Begründung erklärt die Behauptung; ein konkretes Beispiel macht sie nachvollziehbar.','Sport fördert Gemeinschaft, weil Jugendliche zusammenarbeiten; beispielsweise lernen sie, einander zu unterstützen.']
];
const themes=[
{title:'Schule und eigenständiges Lernen',text:[
'Viele Jugendliche lernen täglich für unterschiedliche Schulfächer.','Manche beginnen sofort, obwohl sie noch keinen Überblick über die Aufgaben haben.','Andere erstellen einen Plan, der ihnen beim Einteilen der Zeit hilft.','Wenn eine Prüfung näher rückt, steigt häufig der Druck.','Ein guter Lernplan kann helfen, weil er große Aufgaben in kleinere Schritte gliedert.','Trotzdem gelingt nicht jede Vorbereitung sofort.','Wer schwierige Regeln mehrmals anwendet, erkennt die eigenen Fehler oft besser.','Eine Lehrkraft, die verständliche Rückmeldungen gibt, kann den Lernprozess unterstützen.','Manche Schülerinnen und Schüler würden gern länger üben, wenn sie mehr Zeit hätten.','Deshalb ist es sinnvoll, den eigenen Fortschritt regelmäßig zu überprüfen.','Auch Pausen sind wichtig, da konzentriertes Arbeiten anstrengend sein kann.','Am Ende zählt nicht nur die Dauer des Lernens, sondern auch die Qualität der Übung.'
]},
{title:'Jugendliche und soziale Medien',text:[
'Viele Jugendliche informieren sich heute über soziale Netzwerke.','Die Plattformen, die sie nutzen, bieten Nachrichten und Unterhaltung an.','Manche Beiträge wirken glaubwürdig, obwohl sie falsche Informationen enthalten.','Wer eine Behauptung liest, sollte deshalb die Quelle überprüfen.','Eine Freundin erklärte mir, dass sie vor dem Teilen eines Videos mehrere Berichte verglichen hatte.','Wenn ein Thema emotional diskutiert wird, entstehen leicht Missverständnisse.','Auch die Wortwahl beeinflusst, wie andere Menschen eine Nachricht verstehen.','Ein respektvoller Kommentar kann helfen, weil er unterschiedliche Perspektiven anerkennt.','Trotzdem begegnen Jugendliche im Internet verletzenden Aussagen.','Mit einer klaren Regel für den Umgang miteinander würden viele Diskussionen sachlicher verlaufen.','Deshalb sollten Schulen Medienkompetenz regelmäßig trainieren.','Die Verantwortung trägt jedoch nicht nur die Schule, sondern auch jeder einzelne Nutzer.'
]},
{title:'Mut, Widerstand und Gruppenzwang',text:[
'In einer Gruppe möchten viele junge Menschen dazugehören.','Manchmal entstehen Regeln, die einzelne Mitglieder ungerecht behandeln.','Wer widerspricht, riskiert möglicherweise Kritik von Freunden.','Trotzdem kann es notwendig sein, die eigene Meinung zu vertreten.','Mut bedeutet nicht immer, dass ein Mensch keine Angst verspürt.','Er zeigt sich auch darin, dass jemand trotz seiner Unsicherheit handelt.','Wenn Jugendliche ungerechtes Verhalten beobachten, müssen sie verschiedene Möglichkeiten abwägen.','Eine Person, die Unterstützung anbietet, kann anderen Sicherheit geben.','Mit einem gemeinsamen Gespräch lässt sich ein Konflikt häufig friedlich klären.','Manchmal würde jedoch bereits eine klare Aussage gegen Ausgrenzung helfen.','Deshalb ist Zivilcourage ein wichtiges Thema in Schule und Gesellschaft.','Wer über historische Jugendgruppen liest, sollte Aussagen sorgfältig an überprüfbaren Quellen messen.'
]},
{title:'Sprache, Identität und Zugehörigkeit',text:[
'Sprache beeinflusst, wie Menschen miteinander in Kontakt treten.','Viele Jugendliche sprechen zu Hause mehrere Sprachen, die zu ihrer Identität gehören.','Im Unterricht lernen sie neue Begriffe, während sie ihre Alltagssprache weiterentwickeln.','Manchmal wird ein Akzent unfair bewertet, obwohl er nichts über die Fähigkeiten eines Menschen aussagt.','Wer in einer neuen Sprache schreibt, braucht Zeit und Rückmeldungen.','Mit geduldiger Unterstützung wachsen häufig Sicherheit und Wortschatz.','Eine Lehrerin erklärte, dass unterschiedliche Sprachen eine Bereicherung sein können.','Wenn Menschen genau zuhören, entstehen weniger Missverständnisse.','Trotzdem können Vorurteile das Zusammenleben erschweren.','Niemand sollte sich für die eigene Herkunft schämen müssen.','Deshalb ist ein respektvoller Umgang besonders wichtig.','Zugehörigkeit entsteht nicht allein durch eine Sprache, sondern auch durch gemeinsame Erfahrungen.'
]},
{title:'Technik und verantwortungsvolle KI',text:[
'Künstliche Intelligenz wird in vielen Lebensbereichen eingesetzt.','Manche Programme helfen beim Lernen, indem sie Fragen beantworten.','Die Antworten, die ein System erzeugt, sind jedoch nicht immer richtig.','Deshalb müssen Nutzer wichtige Informationen kontrollieren.','Wenn Schülerinnen und Schüler die Vorschläge unkritisch übernehmen, lernen sie möglicherweise weniger.','Andere nutzen KI als Hilfsmittel, weil sie schwierige Regeln zunächst erklärt bekommen.','Eine gute Aufgabe verlangt trotzdem eigene Überlegungen.','Mit einem klaren Lernziel können digitale Werkzeuge sinnvoll eingesetzt werden.','Ein Schüler, der seine Fehler selbst verbessert, arbeitet aktiver als jemand, der eine fertige Lösung kopiert.','Lehrkräfte würden den Einsatz von KI leichter begleiten, wenn transparente Regeln vereinbart wären.','Es bleibt wichtig, private Daten zu schützen.','Am besten ergänzt die Technik das eigenständige Denken, statt es zu ersetzen.'
]},
{title:'Körperbilder und gesellschaftlicher Druck',text:[
'In sozialen Medien begegnen Jugendliche vielen Bildern von Menschen.','Einige Bilder sind stark bearbeitet, obwohl sie natürlich aussehen sollen.','Wer solche Darstellungen ständig sieht, kann das eigene Aussehen kritisch betrachten.','Deshalb diskutieren viele Menschen über Körperbilder und Selbstakzeptanz.','Eine Bewegung, die unterschiedliche Körperformen sichtbar macht, kann Vorurteile hinterfragen.','Trotzdem gibt es unterschiedliche Ansichten darüber, welche Botschaften hilfreich sind.','Manche Menschen wünschen sich, dass häufiger über Gesundheit statt über Schönheitsideale gesprochen wird.','Wenn eine Diskussion respektvoll geführt wird, können unterschiedliche Erfahrungen Platz finden.','Niemand sollte wegen seines Aussehens abgewertet werden.','Mit sachlichen Argumenten lässt sich diese Haltung besser begründen.','In einem Leserbrief können Jugendliche ihre Position erklären und einen Appell formulieren.','Entscheidend ist, dass sie den Ausgangstext korrekt zusammenfassen.'
]},
{title:'Freizeit, Verein und Verantwortung',text:[
'Viele Jugendliche verbringen ihre Freizeit in einem Verein.','Dort treffen sie Menschen, die ähnliche Interessen haben.','Wer regelmäßig trainiert, entwickelt oft Geduld und Selbstdisziplin.','Obwohl ein Wettkampf anstrengend sein kann, macht die gemeinsame Vorbereitung vielen Spaß.','Mit einer fairen Aufgabenverteilung wird die Gruppe stärker.','Manchmal entstehen Konflikte, weil Mitglieder unterschiedliche Vorstellungen haben.','Eine Trainerin erklärte, dass respektvolle Gespräche wichtiger als schnelle Schuldzuweisungen seien.','Wenn alle ihre Meinung äußern dürfen, finden Gruppen leichter Kompromisse.','Trotzdem muss nicht jede Entscheidung einstimmig getroffen werden.','Ein Mitglied, das anderen hilft, übernimmt Verantwortung.','Deshalb ist Teamarbeit eine wichtige Erfahrung.','Solche Fähigkeiten können auch in der Schule nützlich sein.'
]},
{title:'Lesen und unterschiedliche Perspektiven',text:[
'Wer einen Roman liest, lernt häufig andere Lebenswelten kennen.','Eine Figur, die anders denkt, kann zum Nachdenken anregen.','Manche Geschichten zeigen Konflikte, obwohl sie in vergangenen Zeiten spielen.','Wenn Leser historische Zusammenhänge verstehen wollen, brauchen sie zusätzliche Informationen.','Mit einer verlässlichen Quelle lässt sich eine Behauptung überprüfen.','Eine Lehrkraft erklärte, dass Texte nicht nur nacherzählt, sondern auch hinterfragt werden sollten.','Dazu gehört die Frage, wie eine Figur handelt und warum sie so entscheidet.','Trotzdem sind verschiedene Interpretationen möglich.','Ein überzeugender Aufsatz nennt konkrete Textstellen, die die eigene Deutung stützen.','Wer etwas nicht genau weiß, sollte keine erfundenen Zitate verwenden.','Deshalb hilft eine sorgfältige Vorbereitung beim Schreiben.','Am Ende zählt eine verständliche Argumentation mehr als ein komplizierter Ausdruck.'
]}
];
const writingTopics=[
{kind:'Leserbrief',title:'Bodypositivity: Kleidung und Selbstbestimmung',prompt:'Beziehe dich auf den originalen Maxima-Kommentar „Kleidung ist immer auch politisch“. Fasse den Kommentar kurz zusammen, nimm begründet Stellung und formuliere einen Appell. Ohne Originalartikel keine erfundenen Textdetails.',range:'270–300'},
{kind:'Erörterung',title:'Edelweißpiraten: Mut und Gruppenzwang',prompt:'Erörtere, ob Jugendliche bei Gruppenzwang widersprechen sollten. Nutze verifiziertes Unterrichtsmaterial zu den Edelweißpiraten und keine erfundenen Zitate.',range:'300–450'},
{kind:'Leserbrief',title:'Soziale Medien: Verantwortung',prompt:'Schreibe einen Leserbrief zu einem bereitgestellten Kommentar über soziale Medien. Fasse dessen Kernaussage zusammen, nimm Stellung und appelliere. Falls kein Originaltext vorliegt, kennzeichne dies als freie Leserbrief-Übung.',range:'270–300'},
{kind:'Erörterung',title:'Kanak Kids: Sprache und Zugehörigkeit',prompt:'Erörtere die Frage, ob Sprache darüber entscheidet, ob Jugendliche sich zugehörig fühlen. Nutze den behandelten Text nur dort, wo du eine konkrete Textstelle belegen kannst.',range:'300–450'},
{kind:'Leserbrief',title:'Schule und KI',prompt:'Reagiere in einem Leserbrief auf einen im Unterricht vorliegenden Artikel über KI in Schulen. Gib seine Kernaussage wieder, nimm Stellung und appelliere.',range:'270–300'},
{kind:'Erörterung',title:'Zivilcourage im Alltag',prompt:'Sollte man widersprechen, wenn Freunde andere unfair behandeln? Entwickle eine These, zwei begründete Argumente, ein Gegenargument und ein Fazit.',range:'300–450'},
{kind:'Leserbrief',title:'Schönheitsideale im Netz',prompt:'Verfasse einen sachlichen Leserbrief zum gesellschaftlichen Druck durch bearbeitete Bilder. Nutze einen konkreten Ausgangstext, falls vorhanden, und erfinde keine Aussagen daraus.',range:'270–300'},
{kind:'Erörterung',title:'Handyregeln an Schulen',prompt:'Sind strengere Handyregeln an Schulen sinnvoll? Diskutiere zwei Perspektiven und begründe deinen Standpunkt.',range:'300–450'}
];
const firstDate='2026-11-30';
const weekIdx=(d=new Date())=>Math.max(0,Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-START)/msweek));
const monday=index=>new Date(START+index*msweek).toLocaleDateString('de-AT',{timeZone:'UTC',day:'2-digit',month:'2-digit',year:'numeric'});
const rulesFor=(w,n)=>[0,1,2,3,4].map(k=>(w*3+n*5+k*2)%grammarRules.length);
function planFor(w){
 const a=themes[(w*2)%themes.length],b=themes[(w*2+1)%themes.length];
 const wt1=writingTopics[(w*2)%writingTopics.length],wt2=writingTopics[(w*2+1)%writingTopics.length];
 return [{id:'g1',day:'Montag',kind:'grammar',title:'Textanalyse: '+a.title,theme:a,rules:rulesFor(w,0)},
 {id:'w1',day:'Dienstag',kind:'writing',title:wt1.title,writing:wt1},
 {id:'g2',day:'Donnerstag',kind:'grammar',title:'Textanalyse: '+b.title,theme:b,rules:rulesFor(w,1)},
 {id:'w2',day:'Samstag',kind:'writing',title:wt2.title,writing:wt2}];
}
const empty=()=>({completed:{},grammarWork:{},attempts:[],reports:[],feedback:[],deadline:null,writingActive:null,mastery:{},masteryEvidence:{},rulesViewed:{},selectedWeek:0});
let state;try{state={...empty(),...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{state=empty()}
let page='home',currentWeek=weekIdx(),week=currentWeek,selectedExercise='g1',ruleOpen=0,scans=[],transcription='',aiReport=null;
const el=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){alert('Speicherfehler: Bitte Daten exportieren.')}};
const btn=(txt,cmd,main=false)=>'<button class="btn'+(main?' primary':'')+'" data-cmd="'+cmd+'">'+txt+'</button>';
const box=s=>'<div class="card">'+s+'</div>';
const hero=(label,title,sub)=>'<div class="eyebrow">'+label+'</div><h1 class="title">'+title+'</h1><p class="intro">'+sub+'</p>';
const get=(w,id)=>planFor(w).find(x=>x.id===id);
const done=(w,id)=>!!state.completed[w+':'+id];
const overdue=()=>{const arr=[];for(let i=0;i<currentWeek;i++){const missing=planFor(i).filter(x=>!done(i,x.id));if(missing.length)arr.push({week:i,missing})}return arr};
function nav(){
 const items=[['home','⌂','Wochenplan'],['grammar','✎','Grammatik & Satzaufbau'],['writing','▤','Schreibwerkstatt'],['review','✓','Scan & Korrektur'],['progress','↗','Fortschritte'],['feedback','✉','App verbessern']];
 el('menu').innerHTML=items.map(n=>'<button class="nav'+(page===n[0]?' active':'')+'" data-nav="'+n[0]+'"><span>'+n[1]+'</span>'+n[2]+'</button>').join('');
}
function render(){
 nav();let out='';
 if(page==='home')out=home();
 if(page==='grammar')out=grammar();
 if(page==='writing')out=writing();
 if(page==='review')out=review();
 if(page==='progress')out=progress();
 if(page==='feedback')out=feedbackPage();
 el('app').innerHTML=out+'<div class="footer">OnlineFirst · Private Lerninitiative · Die Bewertung durch KI ersetzt keine Lehrkraft.</div>';
 document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>go(b.dataset.nav));
 document.querySelectorAll('[data-cmd]').forEach(b=>b.onclick=()=>command(b.dataset.cmd));
 if(el('weekSelect'))el('weekSelect').onchange=e=>{week=+e.target.value;selectedExercise='g1';ruleOpen=0;render()};
 if(el('scanUpload'))el('scanUpload').onchange=e=>{scans=Array.from(e.target.files||[]);el('fileNames').textContent=scans.map(x=>x.name).join(' · ')||'Keine Dateien ausgewählt'};
 if(el('importProgress'))el('importProgress').onchange=importProgress;
 if(page==='writing')tick();
}
function go(p){page=p;render();window.scrollTo({top:0,behavior:'smooth'})}
function weekHeader(){
 const max=Math.max(currentWeek,7);
 return '<div class="week-switch"><label for="weekSelect">Trainingswoche</label><select id="weekSelect">'+Array.from({length:max+1},(_,i)=>'<option value="'+i+'"'+(week===i?' selected':'')+'>Woche '+(i+1)+' · ab '+monday(i)+'</option>').join('')+'</select></div>';
}
function home(){
 const missing=overdue(),current=planFor(currentWeek),complete=current.filter(x=>done(currentWeek,x.id)).length;
 const old=missing.filter(x=>currentWeek-x.week>=2);
 const mastery=Object.entries(state.mastery||{}).filter(([_,v])=>v.passes>=2&&v.missed===0);
 return hero('Deine Woche · ab '+monday(currentWeek),'Vier Übungen. Ein klares Ziel.','Zwei Text- und Grammatikübungen sowie zwei Schreibaufträge pro Woche. Die Themen wechseln automatisch jeden Montag.')+
 (old.length?'<div class="notice"><b>Wichtiger Rückstand:</b> '+old.reduce((n,x)=>n+x.missing.length,0)+' Aufgabe(n) sind seit mindestens zwei Wochen offen. Bitte zuerst bearbeiten. Es wird keine automatische Nachricht an Eltern versendet.</div>':'')+
 (missing.length?'<div class="notice" style="margin-top:12px"><b>Offene Vorwochen:</b> '+missing.reduce((n,x)=>n+x.missing.length,0)+' Aufgabe(n) warten noch. <button class="btn" data-cmd="backlog">Offene Woche öffnen</button></div>':'')+
 '<div class="three">'+box('<span class="muted small">Erledigt diese Woche</span><div class="big-number">'+complete+' / 4</div><div class="progress"><i style="width:'+(complete/4*100)+'%"></i></div>')+box('<span class="muted small">Grammatik-Übungen</span><div class="big-number">2</div><span class="small muted">Text lesen & eigene Absätze schreiben</span>')+box('<span class="muted small">Schreibaufträge</span><div class="big-number">2</div><span class="small muted">Handschriftlich, je 40 Minuten</span>')+'</div>'+
 box('<div class="section-head"><h2>Deine Wochenaufgaben</h2><span class="tag">Start: 30.11.2026</span></div><div class="two">'+current.map(x=>'<div class="tile"><span class="day">'+x.day+' · '+(x.kind==='grammar'?'Grammatik':'Schreiben')+'</span><h3>'+esc(x.title)+'</h3><p>'+ (x.kind==='grammar'?'Textarbeit mit mindestens fünf Grammatikregeln':'Handschriftliche Schreibaufgabe: '+x.writing.range+' Wörter')+'</p><div class="actions">'+(done(currentWeek,x.id)?'<span class="tag">✓ Dokumentiert</span>':'')+btn('Aufgabe öffnen →','task:'+currentWeek+':'+x.id)+'</div></div>').join('')+'</div>')+
 box('<h2>Das gelingt dir bereits</h2>'+(mastery.length?mastery.map(([id,v])=>'<span class="tag" style="margin:5px">'+esc(grammarRules[+id][0])+' · '+v.passes+'× richtig</span>').join(''):'<p class="muted">Noch keine bestätigte Stärke. Nach der KI-Korrektur oder einer fachlich geprüften Rückmeldung erscheinen hier Regelbereiche, die du wiederholt richtig anwendest.</p>')+'<p class="muted small">Wenn eine bereits sichere Regel im späteren Aufsatz falsch angewendet wird, erscheint sie als Wiederholungsziel.</p>')+
 box('<h2>Training nachholen</h2>'+weekHeader()+'<p class="muted small">Offene Aufgaben aus früheren Wochen bleiben erhalten. Die nächste Woche startet trotzdem mit einem neuen Themenplan.</p><div class="actions">'+btn('Ausgewählte Woche anzeigen','openWeek')+'</div>');
}
function grammar(){
 let t=get(week,selectedExercise);if(!t||t.kind!=='grammar'){selectedExercise='g1';t=get(week,'g1')}
 const ids=t.rules;
 return hero('Grammatik & Satzaufbau','Regeln im echten Text erkennen.','Keine Lückenübungen. Zuerst die Regeln mit Beispielen verstehen, dann einen längeren Text analysieren und zwei eigene Absätze schreiben.')+
 box('<div class="section-head"><h2>Aufgabe auswählen</h2>'+weekHeader()+'</div><div class="tabbar">'+planFor(week).filter(x=>x.kind==='grammar').map(x=>'<button class="tab'+(x.id===selectedExercise?' selected':'')+'" data-cmd="choose:'+x.id+'">'+x.day+': '+esc(x.theme.title)+'</button>').join('')+'</div>')+
 box('<h2>A · Die Regeln verstehen</h2><p class="muted small">Diese Aufgabe kombiniert fünf Regeln. Klicke jede Regel an, um sie mit einem Beispiel zu wiederholen.</p>'+ids.map((id,i)=>'<details'+(ruleOpen===i?' open':'')+'><summary>'+(i+1)+'. '+esc(grammarRules[id][0])+'</summary><p>'+esc(grammarRules[id][1])+'</p><div class="answer"><b>Beispiel:</b> '+esc(grammarRules[id][2])+'</div></details>').join(''))+
 box('<h2>B · Lesen und beobachten</h2><p class="muted small">Lies den folgenden zusammenhängenden Text aufmerksam. Er enthält '+t.theme.text.length+' Sätze.</p><div class="source"><b>'+esc(t.theme.title)+'</b><p>'+esc(t.theme.text.join(' '))+'</p></div><div class="field"><label>Welche der fünf Regeln erkennst du? Markiere Beispiele aus dem Text.</label>'+ids.map(id=>'<label class="check"><input type="checkbox" class="rule-ident" value="'+id+'"><span>'+esc(grammarRules[id][0])+'</span></label>').join('')+'</div><label for="ruleEvidence">A · Nenne für mindestens drei Regeln einen konkreten Satzteil und erkläre, wo die Regel angewendet wurde.</label><textarea id="ruleEvidence" rows="6" placeholder="Regel … / Textstelle … / Erklärung …">'+esc((state.grammarWork[week+':'+t.id]||{}).evidence||'')+'</textarea>')+
 box('<h2>C · Schreibe selbst</h2><p class="muted">Schreibe <b>zwei eigenständige Absätze</b> zum gleichen Thema. Du darfst den Ausgangstext in eigenen Worten neu formulieren oder deine eigene Position entwickeln. Nutze bewusst mindestens fünf der wiederholten Grammatikregeln. Ziel: insgesamt 120–200 Wörter.</p><label for="ownText">Dein Text</label><textarea id="ownText" rows="12" placeholder="Schreibe deine beiden Absätze …">'+esc((state.grammarWork[week+':'+t.id]||{}).text||'')+'</textarea><p id="wordCounter" class="muted small">Die Grammatikübung benötigt einen zusammenhängenden Text, keine einzelnen Lückenantworten.</p><div class="actions">'+btn('Entwurf speichern','saveGrammar')+btn('Geführte KI-Korrektur','analyzeGrammar',true)+'</div><div id="grammarStatus" class="status" aria-live="polite"></div>')+
 box('<h2>D · Was habe ich verbessert?</h2><p class="muted">Eine Übung gilt als bearbeitet, wenn du die Textstellen erklärt und zwei Absätze geschrieben hast. „Beherrscht“ wird eine Regel erst nach wiederholter, überprüfter Anwendung.</p><div class="actions">'+btn('Ausarbeitung dokumentieren','completeGrammar',true)+'</div>');
}
function writing(){
 let t=get(week,selectedExercise);if(!t||t.kind!=='writing'){selectedExercise='w1';t=get(week,'w1')}
 const active=state.writingActive;const running=state.deadline&&active===week+':'+t.id;
 return hero('Schreibwerkstatt','Schreiben wie in der Schule.','Wähle deine Textsorte und den aktuellen Wochenauftrag. Der Timer gehört zur Aufgabe, nicht zu einem eigenen Menüpunkt.')+
 box('<div class="section-head"><h2>Wöchentliche Schreibaufträge</h2>'+weekHeader()+'</div><div class="tabbar">'+planFor(week).filter(x=>x.kind==='writing').map(x=>'<button class="tab'+(x.id===selectedExercise?' selected':'')+'" data-cmd="choose:'+x.id+'">'+x.day+': '+esc(x.writing.kind)+'</button>').join('')+'</div>')+
 box('<div class="section-head"><h2>'+esc(t.title)+'</h2><span class="tag">'+t.writing.range+' Wörter</span></div><p class="source">'+esc(t.writing.prompt)+'</p><details><summary>Textsorten-Hilfe · '+esc(t.writing.kind)+'</summary><p class="muted">'+(t.writing.kind==='Leserbrief'?'Anrede → Artikelbezug → Zusammenfassung → eigene Position und Beispiele → Appell → Grußformel.':'Einleitung → klare These → Argument und Begründung → Beispiel → Gegenargument → Fazit.')+'</p></details><p class="muted small">Weitere Textsorten können später über den Aufgabenkatalog ergänzt werden, ohne das Training umzubauen.</p>')+
 box('<h2>Deine 40 Minuten</h2><div class="timer" id="timer">40:00</div><p class="muted">Schreibe mit Stift und Papier. Keine KI-Musterantwort während der Schreibzeit. Nach Ablauf kannst du deinen Text scannen.</p><div class="actions">'+(running?btn('Schreiben beenden','finishWriting',true):btn('40 Minuten starten','startWriting',true))+btn('Timer zurücksetzen','resetTimer')+btn('Aufgabe drucken','print')+'</div><div class="notice" style="margin-top:16px">Der Countdown läuft nach einer normalen Seitenaktualisierung weiter. Die Sitzung wird nach dem Ende lokal dokumentiert; eine schulische Bewertung erfolgt dadurch noch nicht.</div>')+
 box('<h2>Danach: Scan und Korrektur</h2><p class="muted">Die KI kann überprüfen, ob Regeln aus der Grammatikwerkstatt in deinem Aufsatz fehlen oder falsch angewendet wurden.</p><div class="actions">'+btn('Scan und Korrektur öffnen →','go:review')+'</div>');
}
function review(){
 return hero('Fehler verstehen','Scan & Korrektur','Prüfe die Transkription deiner Handschrift. Die KI gibt Hinweise zu Grammatik und Textstruktur; zuerst versuchst du selbst zu korrigieren.')+
 box('<h2>1 · Seiten hochladen</h2><p class="muted small">PDF/JPG/PNG · maximal 2 MB pro Datei, 3 MB insgesamt. Die Scans verlassen dein Gerät erst, wenn du die KI-Analyse startest.</p><input id="scanUpload" type="file" multiple accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"><p id="fileNames" class="small muted">'+esc(scans.map(f=>f.name).join(' · ')||'Keine Dateien ausgewählt')+'</p><div class="notice">Entferne vor der KI-Analyse Namen, Schule oder andere persönliche Angaben. Der externe Anbieter verarbeitet die übermittelten Seiten; die App speichert keine Scans in einer zentralen Schülerdatenbank.</div><div class="actions">'+btn('Handschrift transkribieren','scan',true)+'</div><p id="scanStatus" class="status"></p>')+
 box('<h2>2 · Text überprüfen</h2><label for="transcript">Transkription bearbeiten</label><textarea id="transcript" rows="10" placeholder="Hier erscheint die erkannte Handschrift; du kannst deinen Text auch selbst einfügen.">'+esc(transcription)+'</textarea><div class="actions">'+btn('Geführtes Feedback anfordern','reviewText',true)+'</div><p id="reviewStatus" class="status"></p>')+
 box('<h2>3 · Feedback und Verbesserungen</h2><div id="reportArea">'+(aiReport?reportHTML(aiReport):'<p class="muted">Noch keine Analyse vorhanden.</p>')+'</div>');
}
function reportHTML(r){
 const issues=Array.isArray(r.issues)?r.issues:[];
 let html='<div class="answer"><b>Gesamteindruck</b><p>'+esc(r.summary||'')+'</p><span class="muted">Wortzahl: '+esc(r.wordCount||'–')+'</span></div>';
 const applied=Array.isArray(r.appliedRules)?r.appliedRules:[],missed=Array.isArray(r.missedRules)?r.missedRules:[];
 if(applied.length||missed.length)html+='<div class="two"><div class="notice good"><b>Gut angewendet</b><p>'+applied.map(esc).join(' · ')+'</p></div><div class="notice"><b>Noch üben</b><p>'+missed.map(esc).join(' · ')+'</p></div></div>';
 html+=issues.map((x,i)=>'<div class="task"><b>'+esc(x.category||'Fehler')+'</b><p><b>Im Text:</b> '+esc(x.original||'')+'</p><p>'+esc(x.explanation||'')+'</p><details><summary>Hinweis öffnen</summary><p>'+esc(x.hint||'Überprüfe den Satz.')+'</p></details><label for="fix'+i+'">Deine eigene Verbesserung</label><input id="fix'+i+'" type="text"><div class="actions">'+btn('Mögliche Korrektur anzeigen','model:'+i)+'</div><p class="answer hidden" id="solution'+i+'">'+esc(x.exampleCorrection||'')+'</p></div>').join('');
 html+='<div class="actions">'+btn('Bericht im Browser speichern','saveReport',true)+'</div>';return html;
}
function progress(){
 const missed=overdue(),master=Object.entries(state.mastery).filter(([k,v])=>v.passes>=2&&v.missed===0);
 const improve=Object.entries(state.mastery).filter(([k,v])=>v.passes>0&&v.missed>0);
 return hero('Mein Lernstand','Was du bereits kannst.','Deine Stärken werden nur aus tatsächlicher überprüfter Textarbeit abgeleitet. Ein abgeschlossenes Arbeitsblatt allein bedeutet noch keine Grammatikbeherrschung.')+
 '<div class="three">'+box('<div class="muted small">Dokumentierte Aufgaben</div><div class="big-number">'+Object.keys(state.completed).length+'</div>')+box('<div class="muted small">Schreibversuche</div><div class="big-number">'+state.attempts.length+'</div>')+box('<div class="muted small">Offene Aufgaben</div><div class="big-number">'+missed.reduce((s,v)=>s+v.missing.length,0)+'</div>')+'</div>'+
 box('<h2>Verlässlich angewendete Regeln</h2>'+(master.length?master.map(([i,v])=>'<span class="tag" style="margin:5px">'+esc(grammarRules[+i][0])+'</span>').join(''):'<p class="muted">Noch keine wiederholt überprüften Regeln. Dieses Feld wird mit tatsächlichem Feedback gefüllt.</p>'))+
 box('<h2>Wiederholungsziele</h2>'+(improve.length?improve.map(([i,v])=>'<div class="task">'+esc(grammarRules[+i][0])+' · '+v.missed+' × im späteren Schreiben unsicher</div>').join(''):'<p class="muted">Noch keine zuverlässig erkannten Schwächen aus späteren Texten.</p>'))+
 box('<h2>Aufgaben aus Vorwochen</h2>'+(missed.length?missed.map(v=>'<div class="task"><b>Woche '+(v.week+1)+' · ab '+monday(v.week)+'</b><p class="muted">'+v.missing.map(x=>esc(x.day+': '+x.title)).join(' · ')+'</p>'+btn('Nachholen','back:'+v.week)+'</div>').join(''):'<p class="muted">Keine offenen Aufgaben aus Vorwochen.</p>'))+
 box('<h2>Datensicherung</h2><p class="muted">Fortschritte bleiben bei normalem Neuladen erhalten. Beim Gerätewechsel bitte ein Backup importieren.</p><div class="actions">'+btn('Fortschritt exportieren','export',true)+'<label class="btn">Backup importieren<input id="importProgress" type="file" accept="application/json,.json" style="display:none"></label>'+btn('Lokale Daten löschen','clear')+'</div>');
}
function feedbackPage(){
 const last=state.feedback.slice().reverse();
 return hero('Hilf, die App zu verbessern','Was soll sich ändern?','Neue Themen aus der Schule, zusätzliche Grammatikübungen oder Wünsche zur App: Du kannst deine Empfehlung direkt formulieren.')+
 box('<h2>Dein Verbesserungsvorschlag</h2><div class="field"><label for="feedbackType">Worum geht es?</label><select id="feedbackType"><option>Neues Thema im Unterricht</option><option>Mehr Grammatikübungen</option><option>Mehr Schreibaufgaben</option><option>Fehler in der App</option><option>Sonstige Verbesserung</option></select></div><div class="field"><label for="feedbackMessage">Dein Vorschlag</label><textarea id="feedbackMessage" rows="6" placeholder="Zum Beispiel: In der Schule lernen wir gerade Textanalyse. Bitte fügt passende Aufgaben hinzu."></textarea></div><div class="actions">'+btn('Vorschlag lokal dokumentieren','saveFeedback',true)+btn('Per E-Mail senden','emailFeedback')+btn('Für ChatGPT kopieren','copyFeedback')+'</div><div class="notice" style="margin-top:16px">Wichtig: Vorschläge werden <b>nicht automatisch in einen ChatGPT-Chat übertragen</b>. „Für ChatGPT kopieren“ erstellt eine Nachricht, die du in diesen Implementierungs-Chat einfügen kannst. Die E-Mail-Schaltfläche öffnet dein E-Mail-Programm; sie sendet nicht selbstständig.</div>')+
 box('<h2>Meine Vorschläge</h2>'+(last.length?last.map(f=>'<div class="task"><b>'+esc(f.category)+'</b><p>'+esc(f.message)+'</p><span class="muted small">'+esc(f.date)+'</span></div>').join(''):'<p class="muted">Noch keine Vorschläge dokumentiert.</p>'));
}
function goto(p){page=p;render();window.scrollTo({top:0,behavior:'smooth'})}
function taskOpen(w,id){week=w;selectedExercise=id;ruleOpen=0;goto(id[0]==='g'?'grammar':'writing')}
function tick(){
 if(!el('timer'))return;
 if(!state.deadline){el('timer').textContent='40:00';return}
 const remaining=Math.max(0,state.deadline-Date.now());el('timer').textContent=String(Math.floor(Math.ceil(remaining/1000)/60)).padStart(2,'0')+':'+String(Math.ceil(remaining/1000)%60).padStart(2,'0');
 if(remaining<=0){const key=state.writingActive;state.deadline=null;state.writingActive=null;if(key){state.completed[key]={date:new Date().toISOString(),kind:'writing',status:'Schreibzeit beendet; Bewertung offen'};state.attempts.push({key,date:new Date().toISOString()})}save();render();alert('Schreibzeit beendet. Bitte deine Seiten scannen und korrigieren.')}
}
function markRules(r){
 const names=new Map(grammarRules.map((x,i)=>[x[0].toLowerCase(),i]));
 const good=Array.isArray(r.appliedRules)?r.appliedRules:[],bad=Array.isArray(r.missedRules)?r.missedRules:[];
 const evidence={};
 for(const name of good){const i=names.get(String(name).toLowerCase());if(i!==undefined)evidence[i]='pass'}
 for(const name of bad){const i=names.get(String(name).toLowerCase());if(i!==undefined)evidence[i]='miss'}
 if(!state.masteryEvidence)state.masteryEvidence={};
 // Each exercise is counted once. Repeating the same AI assessment does not inflate mastery.
 state.masteryEvidence[week+':'+selectedExercise]=evidence;
 const tally={};
 for(const entry of Object.values(state.masteryEvidence)){
   for(const [i,result] of Object.entries(entry)){
     if(!tally[i])tally[i]={passes:0,missed:0};
     tally[i][result==='pass'?'passes':'missed']++;
   }
 }
 state.mastery=tally;
 save();
}
async function fileToBase64(file){
 return new Promise((resolve,reject)=>{
  const reader=new FileReader();
  reader.onload=()=>resolve(String(reader.result).split(',')[1]);
  reader.onerror=reject;
  reader.readAsDataURL(file);
 });
}
async function callAI(mode){
 const status=el(mode==='scan'?'scanStatus':mode==='grammar'?'grammarStatus':'reviewStatus');
 const userText=mode==='review'?el('transcript').value.trim():mode==='grammar'?el('ownText').value.trim():'';
 if(mode==='scan'&&!scans.length){status.textContent='Bitte zuerst Seiten auswählen.';return}
 if(mode!=='scan'&&userText.length<80){status.textContent='Für eine sinnvolle Korrektur ist mehr zusammenhängender Text nötig.';return}
 if(scans.some(f=>f.size>2000000)||scans.reduce((sum,f)=>sum+f.size,0)>3000000){
  status.textContent='Bitte Scans auf maximal 2 MB je Datei und 3 MB insgesamt verkleinern.';return;
 }
 status.textContent='Anfrage wird verarbeitet …';
 try{
  let uploaded=[];
  if(mode==='scan'){
   for(const file of scans)uploaded.push({name:file.name,mimeType:file.type,base64:await fileToBase64(file)});
  }
  const selected=get(week,selectedExercise);
  const ruleNames=selected&&selected.rules?selected.rules.map(i=>grammarRules[i][0]):grammarRules.map(r=>r[0]);
  const payload={mode:mode==='scan'?'scan':'review',text:userText,files:uploaded,task:{title:selected?selected.title:'Schreibarbeit',type:selected?selected.kind:'writing',rules:ruleNames}};
  const response=await fetch('/api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  const data=await response.json();
  if(!response.ok)throw Error(data.error||'KI-Anfrage fehlgeschlagen');
  if(mode==='scan'){
   transcription=data.transcription||'';
   el('transcript').value=transcription;
   status.textContent='Transkription bereit. Bitte alle unklaren Stellen prüfen.';
  }else{
   aiReport=data;
   markRules(data);
   if(mode==='review'){
    el('reportArea').innerHTML=reportHTML(data);
    el('reportArea').querySelectorAll('[data-cmd]').forEach(b=>b.onclick=()=>command(b.dataset.cmd));
   }
   status.textContent='Feedback fertig. Wiederholungsziele im Dashboard aktualisiert.';
  }
 }catch(error){
  status.textContent='Keine KI-Analyse möglich: '+error.message+'. Es wurde keine Bewertung erfunden.';
 }
}
function command(c){
 if(c.startsWith('go:'))return goto(c.slice(3));
 if(c.startsWith('task:')){const [,w,id]=c.split(':');return taskOpen(+w,id)}
 if(c.startsWith('choose:')){selectedExercise=c.slice(7);return render()}
 if(c.startsWith('model:')){const i=c.slice(6),x=el('solution'+i),attempt=el('fix'+i);if(!attempt||attempt.value.trim().length<6){alert('Bitte zuerst einen eigenen Korrekturversuch eingeben.');return}if(x)x.classList.toggle('hidden');return}
 if(c.startsWith('back:')){week=+c.slice(5);return taskOpen(week,'g1')}
 if(c==='backlog'){const first=overdue()[0];if(first)return taskOpen(first.week,first.missing[0].id);return}
 if(c==='openWeek')return taskOpen(week,'g1');
 if(c==='saveGrammar'||c==='completeGrammar'||c==='analyzeGrammar'){
 const t=get(week,selectedExercise),e=el('ruleEvidence').value.trim(),txt=el('ownText').value.trim();
 state.grammarWork[week+':'+t.id]={evidence:e,text:txt,date:new Date().toISOString()};save();
 if(c==='analyzeGrammar')return callAI('grammar');
 if(c==='completeGrammar'){
  const count=(txt.match(/\S+/g)||[]).length, checked=document.querySelectorAll('.rule-ident:checked').length;
  const paragraphs=txt.trim().split(/\n\s*\n/).filter(p=>p.trim().length>0);
  if(checked<5||e.length<100||count<100||paragraphs.length<2){
    el('grammarStatus').textContent='Bitte alle fünf Regeln markieren, ihre Textstellen erklären und zwei eigene Absätze mit insgesamt mindestens 100 Wörtern schreiben (Absätze durch eine Leerzeile trennen).';
    return;
  }state.completed[week+':'+t.id]={date:new Date().toISOString(),kind:'grammar',status:'Textarbeit dokumentiert; keine automatische Meisterung'};save();el('grammarStatus').textContent='Ausarbeitung gespeichert. Die Beherrschung der Regeln wird erst nach überprüften Texten ausgewiesen.';return}
 el('grammarStatus').textContent='Entwurf in diesem Browser gespeichert.';return}
 if(c==='startWriting'){if(state.deadline){alert('Eine Schreibzeit läuft noch.');return}state.deadline=Date.now()+40*60000;state.writingActive=week+':'+selectedExercise;save();return render()}
 if(c==='finishWriting'){if(!confirm('Schreibzeit jetzt beenden?'))return;const k=state.writingActive||week+':'+selectedExercise;state.completed[k]={date:new Date().toISOString(),kind:'writing',status:'Handschrift fertig; Feedback offen'};state.attempts.push({key:k,date:new Date().toISOString()});state.deadline=null;state.writingActive=null;save();return goto('review')}
 if(c==='resetTimer'){if(!confirm('Laufenden Timer zurücksetzen?'))return;state.deadline=null;state.writingActive=null;save();return render()}
 if(c==='print')return window.print();
 if(c==='scan')return callAI('scan');
 if(c==='reviewText')return callAI('review');
 if(c==='saveReport'){if(!aiReport)return;state.reports.push({date:new Date().toISOString(),report:aiReport});save();return alert('Bericht lokal gespeichert.')}
 if(c==='saveFeedback'||c==='emailFeedback'||c==='copyFeedback'){
 const cat=el('feedbackType').value,msg=el('feedbackMessage').value.trim();if(msg.length<10){alert('Bitte mindestens einen vollständigen Satz eingeben.');return}
 const payload='Deutsch Schreibakademie – Verbesserungsvorschlag\nKategorie: '+cat+'\nVorschlag: '+msg+'\nBitte als Empfehlung für die nächste Implementierung prüfen.';
 if(c==='saveFeedback'){state.feedback.push({category:cat,message:msg,date:new Date().toLocaleDateString('de-AT')});save();return alert('Vorschlag auf diesem Gerät gespeichert.')}
 if(c==='copyFeedback'){if(navigator.clipboard)navigator.clipboard.writeText(payload).then(()=>alert('In Zwischenablage kopiert. Bitte in den ChatGPT-Implementierungs-Chat einfügen.')).catch(()=>alert('Kopieren nicht möglich.'));else alert('Kopieren wird hier nicht unterstützt.');return}
 location.href='mailto:onlinefirst2026@gmail.com?subject='+encodeURIComponent('Deutsch Schreibakademie – '+cat)+'&body='+encodeURIComponent(payload);return}
 if(c==='export'){const blob=new Blob([JSON.stringify({app:'DeutschSchreibakademie',version:2,state},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='deutsch-akademie-fortschritt.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return}
 if(c==='clear'){if(!confirm('ALLE lokalen Lernfortschritte löschen? Vorher exportieren!'))return;state=empty();save();return render()}
}
async function importProgress(e){try{const f=e.target.files[0];if(!f)return;const obj=JSON.parse(await f.text());if(obj.app!=='DeutschSchreibakademie'||!obj.state||!Array.isArray(obj.state.attempts))throw Error('Ungültiges Backup');if(!confirm('Bisherigen lokalen Stand ersetzen?'))return;state={...empty(),...obj.state};save();render()}catch(e){alert('Import fehlgeschlagen: '+e.message)}}
render();
setInterval(()=>{const now=weekIdx();if(now!==currentWeek){currentWeek=now;if(page==='home')render()}if(page==='writing')tick()},1000);
