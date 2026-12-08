/* DS-001: pure reconciliation. Original phone and laptop v2 JSON files must be separately retained. */
(function(root,factory){const value=factory();if(typeof module==='object'&&module)module.exports=value;if(root)root.AcademyReconcile=value;})(typeof globalThis==='object'?globalThis:undefined,function(){
'use strict';
const DICTS=['completed','grammarWork','submissions','reviewDrafts','masteryEvidence','rulesViewed','oralDone','writingTopicByWeek','vocabSources'];
const ARRAYS=['attempts','reports','oralReports'];
const bad=new Set(['__proto__','constructor','prototype']);
function canonical(v,depth=0){
 if(depth>20)throw Error('Nested progress data too deep');
 if(v===undefined)return 'null';
 if(v===null||typeof v!=='object')return JSON.stringify(v);
 if(Array.isArray(v))return '['+v.map(x=>canonical(x,depth+1)).join(',')+']';
 return '{'+Object.keys(v).filter(k=>!bad.has(k)).sort().map(k=>JSON.stringify(k)+':'+canonical(v[k],depth+1)).join(',')+'}';
}
const clone=v=>JSON.parse(JSON.stringify(v));
const plain=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
function check(v){
 if(!v||typeof v!=='object'||Array.isArray(v)||!Array.isArray(v.attempts))throw Error('Invalid v2 learner snapshot');
 if(JSON.stringify(v).length>700000)throw Error('Snapshot exceeds safe limit');
 if(Object.keys(v).some(k=>bad.has(k)))throw Error('Unsafe key');
 return clone(v);
}
function union(a,b){
 const map=new Map();
 for(const x of [...(Array.isArray(a)?a:[]),...(Array.isArray(b)?b:[])])map.set(canonical(x),clone(x));
 return [...map.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(x=>x[1]);
}
function mergeState(left,right){
 const a=check(left),b=check(right),out={},conflicts=new Map();
 for(const c of union(plain(a.reconciliation).conflicts,plain(b.reconciliation).conflicts)){
  if(c&&typeof c.path==='string'&&Array.isArray(c.versions))conflicts.set(c.path,new Map(c.versions.map(v=>[canonical(v),v])));
 }
 function note(path,values){
  const m=conflicts.get(path)||new Map();
  values.forEach(v=>m.set(canonical(v),clone(v)));conflicts.set(path,m);
 }
 function prefer(x,y){
  if(canonical(x)===canonical(y))return clone(x);
  const ts=v=>Date.parse(String(v?.date||v?.updatedAt||''))||0;
  if(ts(x)!==ts(y))return clone(ts(x)>ts(y)?x:y);
  return clone(canonical(x).localeCompare(canonical(y))>=0?x:y);
 }
 function dict(path,x,y){
  const aa=plain(x),bb=plain(y),res={};
  for(const key of [...new Set([...Object.keys(aa),...Object.keys(bb)])].sort()){
   if(bad.has(key))continue;
   if(!(key in aa))res[key]=clone(bb[key]);
   else if(!(key in bb))res[key]=clone(aa[key]);
   else {if(canonical(aa[key])!==canonical(bb[key]))note(path+'.'+key,[aa[key],bb[key]]);res[key]=prefer(aa[key],bb[key]);}
  }return res;
 }
 const reserved=new Set([...DICTS,...ARRAYS,'examPractice','vocabGoals','mastery','reconciliation','deadline','writingActive','oralDeadline','oralActive','selectedWeek','parentLastSent']);
 for(const key of [...new Set([...Object.keys(a),...Object.keys(b)])].sort()){
  if(bad.has(key)||reserved.has(key))continue;
  if(!(key in a))out[key]=clone(b[key]);else if(!(key in b))out[key]=clone(a[key]);
  else {if(canonical(a[key])!==canonical(b[key]))note(key,[a[key],b[key]]);out[key]=prefer(a[key],b[key]);}
 }
 DICTS.forEach(k=>out[k]=dict(k,a[k],b[k]));
 function mergeList(path,leftList,rightList){
  const records=new Map();
  function identity(item){
   if(!item||typeof item!=='object')return 'literal:'+canonical(item);
   if(item.id!==undefined&&item.id!==null)return 'id:'+String(item.id);
   if(item.key&&item.date)return 'keydate:'+String(item.key)+'|'+String(item.date);
   return 'json:'+canonical(item);
  }
  for(const item of [...(Array.isArray(leftList)?leftList:[]),...(Array.isArray(rightList)?rightList:[])]){
   const id=identity(item);
   if(!records.has(id)){records.set(id,clone(item));continue}
   const previous=records.get(id);
   if(canonical(previous)!==canonical(item)){
    note(path+'['+id+']',[previous,item]);
    records.set(id,prefer(previous,item));
   }
  }
  return [...records.entries()].sort((x,y)=>x[0].localeCompare(y[0])).map(x=>x[1]);
 }
 ARRAYS.forEach(k=>out[k]=mergeList(k,a[k],b[k]));
 const ae=plain(a.examPractice),be=plain(b.examPractice);
 const exam=dict('examPractice.settings',ae,be);
 exam.drafts=dict('examPractice.drafts',ae.drafts,be.drafts);
 exam.checks=dict('examPractice.checks',ae.checks,be.checks);
 exam.sessions=mergeList('examPractice.sessions',ae.sessions,be.sessions);exam.deadline=null;out.examPractice=exam;
 out.deadline=null;out.writingActive=null;out.oralDeadline=null;out.oralActive=null;
 out.selectedWeek=Math.max(Number(a.selectedWeek)||0,Number(b.selectedWeek)||0);
 out.parentLastSent=prefer(a.parentLastSent||null,b.parentLastSent||null);
 const goals=union(a.vocabGoals,b.vocabGoals);out.vocabGoals=goals.slice(0,3);
 if(goals.length>3)note('vocabGoals.overflow',goals.slice(3));
 const tally={};
 for(const value of Object.values(out.masteryEvidence)){
  for(const [id,res] of Object.entries(plain(value))){
   if(res!=='pass'&&res!=='miss')continue;
   const dest=tally[id]||(tally[id]={passes:0,missed:0});
   dest[res==='pass'?'passes':'missed']++;
  }
 }
 out.mastery=Object.keys(tally).length?tally:dict('mastery',a.mastery,b.mastery);
 const entries=[...conflicts.entries()].sort((x,y)=>x[0].localeCompare(y[0])).map(([path,versions])=>({path,versions:[...versions.entries()].sort((x,y)=>x[0].localeCompare(y[0])).map(x=>x[1])}));
 out.reconciliation={version:1,conflicts:entries,requiresReview:entries.length>0};
 return {state:out,stats:{conflicts:entries.length,attempts:out.attempts.length,submissions:Object.keys(out.submissions).length,grammarRecords:Object.keys(out.grammarWork).length,examSessions:out.examPractice.sessions.length}};
}
return {mergeState,canonical,check};
});