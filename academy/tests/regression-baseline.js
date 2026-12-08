/* DS-001 asset-preserving regression baseline. Run:
   node academy/tests/regression-baseline.js academy/weekly.js
   Requires no packages; uses a fake empty localStorage and NEVER accesses learner files. */
'use strict';
function runRegression(source){
 const results=[];
 const check=(name,ok,details='')=>{results.push({name,pass:!!ok,details});};
 try{
  new Function(source);
  check('JavaScript parses',true);
  const marker="window.addEventListener('pagehide'";
  if(!source.includes(marker))throw Error('Missing app-initialization boundary');
  const pre=source.slice(0,source.indexOf(marker));
  const env={AcademySync:{panel:()=>'',parentPage:()=>'',queue(){}}};
  const get= new Function('window','location','localStorage','URLSearchParams',pre+
   '\nreturn {planFor,errorData,grammarRules,writingTopics,themes,mistakeSets,home,grammar,writing,oral,review,progress,vocabulary,historyPage,examPractice,examTasks,examLevels};');
  const app=get(env,{search:''},{getItem(){return null},setItem(){}},class{has(){return false}});
  check('13 original grammar rules retained',app.grammarRules.length===13);
  check('8 original reading themes retained',app.themes.length===8);
  check('8 original writing topic choices retained',app.writingTopics.length===8);
  const weekly=Array.from({length:16},(_,w)=>{
   const tasks=app.planFor(w);
   return tasks.length===4&&
    tasks.filter(t=>t.kind==='grammar').length===3&&
    tasks.filter(t=>t.kind==='writing').length===1&&
    tasks.filter(t=>t.kind==='grammar').every(t=>app.errorData(t).length===5&&t.theme.text.length===12);
  });
  check('Weeks 1–16: preserved 3+1 cadence, 12 sentences and 5 deliberate faults',weekly.every(Boolean));
  for(const name of ['home','grammar','writing','oral','review','progress','vocabulary','historyPage']){
   const html=app[name]();
   check(name+' page renders',typeof html==='string'&&html.length>200);
  }
  check('Original weekly tasks remain separate from optional exam practice',source.includes("['exam','◉','Prüfungstraining']")&&app.examTasks.length===8&&app.examLevels.length===3&&app.examPractice().includes('keine offiziellen Matura-Aufgaben'));
  check('Exam draft state is additive, retains legacy local storage',source.includes('examPractice:{sessions:[]')&&source.includes('david_deutsch_academy_v2'));
  check('Timer timeout does not fabricate a completed writing submission',source.includes("Einreichung noch offen")&&!source.includes("status:'Schreibzeit beendet; Bewertung offen'"));
  check('Grammar writing target remains 120–200 words',source.includes('120–200'));
  check('Oral practice remains optional',source.includes('freiwillig'));
  check('Student progress storage key preserved',source.includes("david_deutsch_academy_v2"));
  check('Saved draft and submission keys retained',source.includes('grammarWork')&&source.includes('submissions')&&source.includes('reviewDrafts'));
  check('Unaltered exercise type selections',app.writingTopics.some(t=>t.kind==='Leserbrief')&&app.writingTopics.some(t=>t.kind==='Erörterung'));
  check('No public pricing or open registration in learning UI',!/(?:Zur Kasse|Jetzt abonnieren|Öffentlich registrieren)/i.test(source));
 }catch(e){check('Regression harness completed without exception',false,String(e.message||e));}
 return {passed:results.filter(x=>x.pass).length,total:results.length,results};
}
if(typeof module!=='undefined')module.exports=runRegression;
if(typeof require!=='undefined'&&typeof module!=='undefined'&&require.main===module){
 const fs=require('node:fs');
 const path=process.argv[2]||'academy/weekly.js';
 const result=runRegression(fs.readFileSync(path,'utf8'));
 result.results.forEach(x=>process.stdout.write((x.pass?'PASS ':'FAIL ')+x.name+(x.details?' — '+x.details:'')+'\n'));
 process.stdout.write(result.passed+'/'+result.total+' passed\n');
 if(result.passed!==result.total)process.exitCode=1;
}
