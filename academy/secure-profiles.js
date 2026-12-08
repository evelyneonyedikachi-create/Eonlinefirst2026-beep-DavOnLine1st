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
 $('profileAction').hidden=false;
 try{
  const result=await db('/academy_progress?learner_id=eq.'+encodeURIComponent(profile.id)+'&select=revision,data,updated_at&limit=1');
  current=Array.isArray(result)?result[0]||null:null;
  $('selectedRevision').textContent=current?'Cloudstand: Revision '+current.revision+' · '+new Date(current.updated_at).toLocaleString('de-AT'):'Noch kein migrierter Lernstand. Das erste Backup kann ausschließlich durch den berechtigten Lernzugang importiert werden.';
  announce('Profilzugang erfolgreich geprüft. Bestehende Datensätze bleiben unverändert.');
 }catch(e){fail(e);$('profileAction').hidden=true}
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
 if(!file)throw Error('Bitte zuerst die eigenständig heruntergeladene vollständige JSON-Sicherung auswählen.');
 if(file.size>800000)throw Error('Backup über 800 KB: bitte zuerst sicheren Migrationsweg prüfen.');
 const fileData=JSON.parse(await file.text());
 if(fileData.app!=='DeutschSchreibakademie'||fileData.version!==2||!fileData.state||!Array.isArray(fileData.state.attempts))throw Error('Keine gültige v2-Academy-Sicherung.');
 if(!confirm('Die Datei wird diesem persönlichen Lernprofil zugeordnet. Bestehende Cloud-Daten werden NICHT überschrieben. Vorherige Sicherung geschützt aufbewahrt. Fortfahren?'))return;
 const result=await db('/rpc/academy_import_v2','POST',{p_learner:selected.id,p_snapshot:fileData.state,p_device:'browser-export'},'return=representation');
 const x=Array.isArray(result)?result[0]:result;
 if(!x?.backedUp)throw Error('Die unveränderliche Sicherung wurde nicht bestätigt. Kein Fortschrittswechsel.');
 if(x.conflict){$('importStatus').textContent='Zweites Backup sicher archiviert, aber NICHT über bestehende Fortschritte geschrieben. Zusammenführung ist erforderlich.';announce('Konflikt erkannt. Keine Daten überschrieben.');return}
 if(!x.applied)throw Error('Import wurde nicht bestätigt.');
 $('importStatus').textContent='✓ Import mit Revision '+x.revision+' bestätigt; lokale Originaldatei bleibt unverändert.';
 announce('Erstes Backup wurde unveränderlich archiviert und in dein berechtigtes Profil übernommen.');
 await selectProfile(selected,role);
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
