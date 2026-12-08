/**
 * David Deutsch Schreibakademie — private Google Sheets sync backend.
 * Attach this script to the private spreadsheet via Extensions > Apps Script.
 * In Apps Script -> Project Settings -> Script Properties:
 *   SYNC_SHARED_SECRET = a randomly generated long secret
 *
 * Deploy as Web app: Execute as Me; Who has access: Anyone.
 * DO NOT share the sheet publicly. Requests must carry the secret,
 * which is sent only by the Vercel server, never by the browser.
 */
const SPREADSHEET_ID=PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
const CHUNK_SIZE=28000;
const MAX_JSON=300000;
function json_(obj){return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);}
function safeObj_(x){return x&&typeof x==='object'&&!Array.isArray(x)?x:{};}
function validSecret_(provided){
 const expected=PropertiesService.getScriptProperties().getProperty('SYNC_SHARED_SECRET');
 return !!expected&&expected.length>=24&&typeof provided==='string'&&provided.length===expected.length&&provided===expected;
}
function clean_(obj){
 const src=safeObj_(obj);
 const out={};
 ['completed','grammarWork','submissions','reviewDrafts','mastery','masteryEvidence','rulesViewed','oralDone','writingTopicByWeek','vocabSources'].forEach(k=>out[k]=safeObj_(src[k]));
 ['attempts','reports','oralReports','vocabGoals'].forEach(k=>out[k]=Array.isArray(src[k])?src[k]:[]);
 out.parentLastSent=src.parentLastSent||null;
 const exam=safeObj_(src.examPractice);
 out.examPractice={sessions:Array.isArray(exam.sessions)?exam.sessions.slice(-150):[],drafts:safeObj_(exam.drafts),checks:safeObj_(exam.checks),choice:typeof exam.choice==='string'?exam.choice:'leserbrief',level:typeof exam.level==='string'?exam.level:'basis',deadline:null};
 // Timers, currently selected page, voice blobs and scans are deliberately not synced.
 return out;
}
function merge_(server,client){
 const a=clean_(server),b=clean_(client),out={};
 for(const key of ['completed','grammarWork','submissions','reviewDrafts','masteryEvidence','rulesViewed','oralDone','vocabSources']){
  const combined=Object.assign({},a[key]);
  Object.keys(b[key]).forEach(k=>{
   if(!combined[k])combined[k]=b[key][k];
   else{
    const old=combined[k],incoming=b[key][k];
    const oldTime=String((old&&typeof old==='object'&&(old.date||old.updatedAt))||old||'');
    const newTime=String((incoming&&typeof incoming==='object'&&(incoming.date||incoming.updatedAt))||incoming||'');
    if(newTime>=oldTime)combined[k]=incoming;
   }
  });
  out[key]=combined;
 }
 const tally={};
 Object.values(out.masteryEvidence).forEach(e=>{
  Object.entries(safeObj_(e)).forEach(([id,result])=>{
   const count=tally[id]||(tally[id]={passes:0,missed:0});
   if(result==='pass')count.passes++;
   if(result==='miss')count.missed++;
  });
 });
 out.mastery=Object.keys(tally).length?tally:Object.assign({},a.mastery,b.mastery);
 const unique=(x,y,max)=>{const result=[],seen={};x.concat(y).forEach(item=>{
  const token=JSON.stringify(item);
  if(!seen[token]){result.push(item);seen[token]=true}
 });return result.slice(-max)};
 out.attempts=unique(a.attempts,b.attempts,1500);
 out.reports=unique(a.reports,b.reports,400);
 out.oralReports=unique(a.oralReports,b.oralReports,200);
 out.writingTopicByWeek=Object.assign({},a.writingTopicByWeek,b.writingTopicByWeek);
 out.vocabGoals=unique(a.vocabGoals,b.vocabGoals,3);
 out.parentLastSent=b.parentLastSent||a.parentLastSent||null;
 out.examPractice={sessions:unique(a.examPractice?.sessions||[],b.examPractice?.sessions||[],150),drafts:Object.assign({},a.examPractice?.drafts||{},b.examPractice?.drafts||{}),checks:Object.assign({},a.examPractice?.checks||{},b.examPractice?.checks||{}),choice:b.examPractice?.choice||a.examPractice?.choice||'leserbrief',level:b.examPractice?.level||a.examPractice?.level||'basis',deadline:null};
 return out;
}
function read_(){
 const sheet=SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('Sync Storage');
 const last=sheet.getLastRow();
 if(last<2)return {revision:0,state:clean_({}),updatedAt:null};
 const rows=sheet.getRange(2,1,last-1,5).getValues().filter(x=>x[0]==='david');
 if(!rows.length)return {revision:0,state:clean_({}),updatedAt:null};
 rows.sort((a,b)=>Number(a[3])-Number(b[3]));
 const str=rows.map(x=>String(x[4]||'')).join('');
 return {revision:Number(rows[0][2])||0,state:clean_(JSON.parse(str)),updatedAt:rows[0][1]||null};
}
function summarize_(state,updatedAt){
 const completed=Object.keys(state.completed||{});
 const dated=completed.map(key=>({key,date:state.completed[key]&&state.completed[key].date||''}));
 const grammar=dated.filter(x=>x.key.match(/:g[123]$/)).length;
 const writing=dated.filter(x=>x.key.endsWith(':w1')).length;
 const issues=Object.entries(state.mastery||{}).filter(x=>x[1]&&x[1].missed>0).map(x=>x[0]);
 const weekNumbers=completed.map(k=>Number(k.split(':')[0])).filter(n=>Number.isInteger(n)&&n>=0);
 const week=Math.max(0,...weekNumbers);
 const open=['g1','g2','g3','w1'].filter(k=>!state.completed[week+':'+k]);
 const values=[
  ['Last synchronization',updatedAt],
  ['Completed weekly exercises',completed.length],
  ['Completed grammar exercises',grammar],
  ['Completed writing assignments',writing],
  ['Writing attempts',(state.attempts||[]).length],
  ['Reviewed writing reports',(state.reports||[]).length],
  ['Oral topics practised',Object.keys(state.oralDone||{}).length],
  ['Oral feedback reports',(state.oralReports||[]).length],
  ['Vocabulary source count',Object.keys(state.vocabSources||{}).length],
  ['Vocabulary goals',(state.vocabGoals||[]).join(', ')],
  ['Grammar rules requiring work',issues.length],
  ['Recently saved week (not necessarily current)',week+1],
  ['Open tasks in that week',open.join(', ')],
  ['Data note','Synced learner records; completion is self-reported']
 ];
 const summary=SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('Parent Summary');
 summary.getRange(2,1,values.length,2).setValues(values);
 summary.getRange(2,3,values.length,1).setValues(values.map(()=>[updatedAt]));
}
function write_(state,revision,action,device){
 const spreadsheet=SpreadsheetApp.openById(SPREADSHEET_ID);
 const sheet=spreadsheet.getSheetByName('Sync Storage');
 const json=JSON.stringify(state);
 if(json.length>MAX_JSON)throw Error('Progress data exceeds the storage limit.');
 const timestamp=new Date().toISOString();
 const chunks=json.match(/[\s\S]{1,28000}/g)||['{}'];
 const existing=Math.max(0,sheet.getLastRow()-1);
 if(existing)sheet.getRange(2,1,existing,5).clearContent();
 const rows=chunks.map((x,i)=>['david',timestamp,revision,i,x]);
 sheet.getRange(2,1,rows.length,5).setValues(rows);
 summarize_(state,timestamp);
 const history=spreadsheet.getSheetByName('Sync History');
 history.appendRow([timestamp,action,revision,String(device||'unknown').slice(0,40)]);
 return timestamp;
}
function doPost(e){
 try{
  const payload=JSON.parse(e&&e.postData&&e.postData.contents||'{}');
  if(!validSecret_(payload.secret))return json_({ok:false,error:'Unauthorized'});
  const action=String(payload.action||'');
  if(!['load','save','parent'].includes(action))return json_({ok:false,error:'Unsupported action'});
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(15000))return json_({ok:false,error:'Sync busy; please retry'});
  try{
   const current=read_();
   if(action==='load')return json_({ok:true,state:current.state,revision:current.revision,updatedAt:current.updatedAt});
   if(action==='parent'){
    return json_({ok:true,state:current.state,revision:current.revision,updatedAt:current.updatedAt});
   }
   const incoming=payload.state;
   if(!incoming||typeof incoming!=='object'||Array.isArray(incoming))return json_({ok:false,error:'Invalid state'});
   const merged=merge_(current.state,incoming),revision=current.revision+1;
   const stamp=write_(merged,revision,'save',payload.device);
   return json_({ok:true,state:merged,revision,updatedAt:stamp});
  }finally{lock.releaseLock()}
 }catch(error){return json_({ok:false,error:String(error.message||error).slice(0,100)})}
}
