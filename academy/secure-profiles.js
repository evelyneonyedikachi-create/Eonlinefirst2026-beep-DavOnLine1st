/* DS-001 isolated, opt-in migration portal. Does NOT modify v2 local learner state. */
const AUTH_URL='https://ep-holy-dew-bh2loubb.neonauth.c-10.eu-central-1.aws.neon.tech/academy/auth';
const DATA_URL='https://ep-holy-dew-bh2loubb.apirest.c-10.eu-central-1.aws.neon.tech/academy/rest/v1';
const $=id=>document.getElementById(id);
let session=null,token=null,profiles=[],selected=null,current=null,role=null;
const escape=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function announce(message,isError=false){$('notice').textContent=message;$('notice').style.borderColor=isError?'#b42318':'#83a3d8';}
function fail(err){announce('Nicht abgeschlossen: '+String(err?.message||err),true)}
async function auth(path,method='GET',body){
 const res=await fetch(AUTH_URL+path,{method,credentials:'include',headers:{'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,cache:'no-store'});
 const data=await res.json().catch(()=>({}));
 if(!res.ok||data.error)throw Error(data.error?.message||data.message||'Anmeldung fehlgeschlagen ('+res.status+').');
 return data;
}
async function authToken(){
 const reply=await auth('/token');
 const value=reply.token||reply.accessToken||reply.jwt;
 if(typeof value!=='string'||value.split('.').length!==3)throw Error('Kein gültiges, signiertes Zugriffstoken aus der Sitzung erhalten.');
 token=value;return token;
}
async function db(path,method='GET',body,prefer){
 const jwt=await authToken();
 const res=await fetch(DATA_URL+path,{method,headers:{'Authorization':'Bearer '+jwt,'Content-Type':'application/json','Accept':'application/json',...(prefer?{'Prefer':prefer}:{})},body:body===undefined?undefined:JSON.stringify(body),cache:'no-store'});
 const data=await res.json().catch(()=>null);
 if(!res.ok)throw Error((typeof data==='object'&&data?.message)||'Datenbankantwort '+res.status);
 return data;
}
function signedIn(ok){
 $('login').hidden=ok;$('account').hidden=!ok;
 if(!ok){$('profileAction').hidden=true;selected=null;current=null;token=null;profiles=[]}
}
async function reloadProfiles(){
 const s=await auth('/get-session');
 session=s?.user?s:s?.data?.user?s.data:null;
 if(!session?.user?.id){signedIn(false);return}
 signedIn(true);
 $('identity').textContent=session.user.email||'Authentifiziert';
 const [records,access]=await Promise.all([
  db('/academy_learners?select=id,label,owner_auth_id,created_at&order=created_at.asc'),
  db('/academy_access?select=learner_id,role')
 ]);
 profiles=Array.isArray(records)?records:[];const grants=Array.isArray(access)?access:[];
 const container=$('profiles');container.replaceChildren();
 if(!profiles.length){container.textContent='Noch kein zugewiesenes Lernprofil. Ein Profil muss zunächst vom Betreiber freigeschaltet werden.';return}
 for(const p of profiles){
  const rr=grants.find(g=>g.learner_id===p.id)?.role||'Mitglied';
  const btn=document.createElement('button');btn.className='secondary';btn.textContent=p.label+' · '+rr;
  btn.addEventListener('click',()=>selectProfile(p,rr));container.append(btn);
 }
}
async function selectProfile(profile,accessRole){
 selected=profile;role=accessRole;current=null;
 $('selectedLabel').textContent=profile.label+' · Zugangsrolle: '+role;
 $('learnerImport').hidden=role!=='learner';
 $('downloadCloud').hidden=role!=='learner';
 $('profileAction').hidden=false;
 try{
  if(role!=='learner'){
   const data=await db('/rpc/academy_summary_v1','POST',{p_learner:profile.id});
   const summary=Array.isArray(data)?data[0]:data;
   if(!summary||summary.learnerId!==profile.id)throw Error('Keine gültige autorisierte Zusammenfassung.');
   $('selectedRevision').textContent='Nur freigegebene Lernübersicht: '+(summary.completedKeys?.length||0)+' Wochenaufgaben · '+(summary.writingAttempts||0)+' Schreibversuche · '+(summary.oralTopicsPractised||0)+' mündliche Themen · Stand Revision '+summary.revision+'.';
   announce('Eltern und Tutorenzugänge sehen keine Rohtexte, kompletten Datensätze oder Migration-Backups.');
   return;
  }
  current=await readCloudRecord(profile.id);
  $('selectedRevision').textContent=current?'Cloudstand: Revision '+current.revision+' · '+new Date(current.updated_at).toLocaleString('de-AT'):'Noch kein migrierter Lernstand. Das erste Backup kann ausschließlich durch den berechtigten Lernzugang importiert werden.';
  announce('Lernprofilzugang bestätigt; die bestehende Datenbank wurde nicht verändert.');
 }catch(e){fail(e);$('profileAction').hidden=true}
}
async function readCloudRecord(learnerId){
 const result=await db('/academy_progress?learner_id=eq.'+encodeURIComponent(learnerId)+'&select=revision,data,updated_at&limit=1');
 return Array.isArray(result)?result[0]||null:null;
}
async function sha256(data){
 const bytes=typeof data==='string'?new TextEncoder().encode(data):data;
 const digest=await crypto.subtle.digest('SHA-256',bytes);
 return Array.from(new Uint8Array(digest)).map(x=>x.toString(16).padStart(2,'0')).join('');
}
async function createLearner(){
 if(!session?.user?.id)throw Error('Anmeldung erforderlich.');
 const label=(prompt('Kurzer Profilname (z. B. „Mein Lernprofil“):','Mein Lernprofil')||'').trim();
 if(!label||label.length>80)return;
 const result=await db('/academy_learners','POST',{label,owner_auth_id:session.user.id},'return=representation');
 const created=Array.isArray(result)?result[0]:result;
 if(!created?.id)throw Error('Das neue Lernprofil konnte nicht bestätigt werden.');
 announce('Geschütztes Profil erstellt. Aktuell wurden noch keine lokalen Lernfortschritte übertragen.');
 await reloadProfiles();
}
async function initialImport(){
 if(!selected||role!=='learner')throw Error('Dieses Profil erlaubt keine Lern-Datenimporte.');
 const file=$('backupFile').files?.[0];
 if(!file)throw Error('Bitte die vollständige JSON-Sicherung des jeweiligen Geräts auswählen.');
 if(file.size>800000)throw Error('Backup über 800 KB: bitte zuerst einen geprüften Migrationsweg verwenden.');
 const bytes=await file.arrayBuffer(),checksum=await sha256(bytes);
 const payload=new TextDecoder().decode(bytes);
 const fileData=JSON.parse(payload);
 if(fileData.app!=='DeutschSchreibakademie'||fileData.version!==2||!fileData.state||!Array.isArray(fileData.state.attempts))throw Error('Keine gültige v2-Academy-Sicherung.');
 if(!window.AcademyReconcile?.check)throw Error('Das geprüfte Zusammenführungsmodul ist nicht geladen.');
 const source=window.AcademyReconcile.check(fileData.state);
 $('importStatus').textContent='Prüfsumme (SHA-256): '+checksum+'. Vergleiche diese mit dem Sicherungsnachweis des Ursprungsgeräts. Originaldatei aufbewahren.';
 if(!confirm('Sicherung geprüft? Die Originaldatei bleibt bei dir. Der Server legt vor jeder Zusammenführung einen eigenen Importbeleg ab. Weiter?'))return;
 // First archive the raw source, even if a cloud record already exists.
 const importResult=await db('/rpc/academy_import_v2','POST',
 {p_learner:selected.id,p_snapshot:source,p_device:'device-backup-sha256:'+checksum},'return=representation');
 const saved=Array.isArray(importResult)?importResult[0]:importResult;
 if(!saved?.backedUp)throw Error('Der Server hat die Original-Sicherung nicht bestätigt. Keine Zusammenführung.');
 if(saved.applied){
  const fresh=await readCloudRecord(selected.id);
  if(!fresh||window.AcademyReconcile.canonical(fresh.data)!==window.AcademyReconcile.canonical(source))throw Error('Import ist nicht exakt lesbar. Bitte keine weitere Migration durchführen.');
  current=fresh;
  $('importStatus').textContent='✓ Original archiviert, erste Migration überprüft. Revision '+fresh.revision+'. SHA-256 '+checksum;
  announce('Erste Lernhistorie sicher übernommen; Browser-Original bleibt erhalten.');
  return;
 }
 if(!saved.conflict)throw Error('Das Importergebnis wurde nicht bestätigt.');
 // A second device is never allowed to replace a first device automatically.
 const fresh=await readCloudRecord(selected.id);
 if(!fresh)throw Error('Cloudstand nach Konflikt nicht lesbar.');
 const merged=window.AcademyReconcile.mergeState(fresh.data,source);
 if(JSON.stringify(merged.state).length>700000)throw Error('Kombinierte Historie überschreitet die sichere Größe. Originale sind archiviert; manuelle Prüfung nötig.');
 const details='Eigene Einträge beider Geräte werden zusammengeführt.\n'+
  'Schreibversuche: '+merged.stats.attempts+
  '\nAbgaben: '+merged.stats.submissions+
  '\nGrammatiktexte: '+merged.stats.grammarRecords+
  '\nAbweichende Einträge: '+merged.stats.conflicts+
  '\nBei Abweichungen bleiben beide Textversionen im Konfliktarchiv erhalten. Das automatische Auswählen einer Fassung ist keine schulische Qualitätsbewertung.\n'+
  'Neue Cloudrevision nach ausdrücklicher Bestätigung speichern?';
 if(!confirm(details)){announce('Original-Sicherung gespeichert; Zusammenführung nicht durchgeführt.');return}
 const updated=await db('/rpc/academy_update_v2','POST',
 {p_learner:selected.id,p_revision:fresh.revision,p_snapshot:merged.state,p_device:'verified-merge:'+checksum},'return=representation');
 const result=Array.isArray(updated)?updated[0]:updated;
 if(!result?.applied){
  if(result?.conflict)throw Error('Cloudstand wurde gleichzeitig geändert. Beide Originale sind gesichert; bitte erneut mit der aktuellen Revision prüfen.');
  throw Error('Zusammenführung nicht bestätigt. Beide Originale sind separat gespeichert.');
 }
 const verified=await readCloudRecord(selected.id);
 if(!verified||Number(verified.revision)!==Number(result.revision)||
 window.AcademyReconcile.canonical(verified.data)!==window.AcademyReconcile.canonical(merged.state))
  throw Error('Verifikation nach Merge fehlgeschlagen. Keine weiteren Änderungen durchführen; beide Originale bleiben gesichert.');
 current=verified;
 $('importStatus').textContent='✓ Zusammenführung überprüft. Revision '+verified.revision+', '+merged.stats.conflicts+' abweichende Einträge mit beiden Fassungen archiviert. SHA-256 '+checksum;
 announce('Beide Gerätehistorien sind in der Cloud zusammengeführt. Lokale Originaldateien bleiben unverändert. Die Freigabe zur automatischen Synchronisierung erfolgt erst nach gesondertem End-to-End-Test.');
}
async function downloadCloud(){
 if(!selected||!current)throw Error('Für dieses Profil liegt noch kein Cloudstand vor.');
 const body=JSON.stringify({app:'DeutschSchreibakademie',version:2,source:'authenticated-cloud',learnerProfile:selected.id,revision:current.revision,state:current.data},null,2);
 const file=new Blob([body],{type:'application/json'}),url=URL.createObjectURL(file),a=document.createElement('a');
 a.href=url;a.download='academy-cloud-backup-'+selected.id.slice(0,8)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
$('loginForm').addEventListener('submit',async e=>{e.preventDefault();const button=e.target.querySelector('button');button.disabled=true;
 try{
  const reply=await auth('/sign-in/email','POST',{email:$('email').value.trim(),password:$('password').value});
  $('password').value='';if(reply?.error)throw Error(reply.error.message||'Anmeldung fehlgeschlagen');
  await reloadProfiles();announce('Anmeldung erfolgreich. Es werden nur zugewiesene Lernprofile angezeigt.');
 }catch(err){fail(err)}finally{button.disabled=false}
});
$('refresh').onclick=()=>reloadProfiles().catch(fail);
$('logout').onclick=async()=>{try{await auth('/sign-out','POST',{});signedIn(false);announce('Abgemeldet. Lokale Lernaufgaben bleiben unberührt.')}catch(err){fail(err)}};
$('createLearner').onclick=()=>createLearner().catch(fail);
$('startImport').onclick=()=>initialImport().catch(fail);
$('downloadCloud').onclick=()=>downloadCloud().catch(fail);
reloadProfiles().catch(err=>{signedIn(false);announce('Nur eingeladene Konten können sich anmelden. '+err.message,true)});
