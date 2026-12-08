/* node academy/tests/reconciliation.test.js
 * Synthetic backup records only; no external credentials, personal learner data or network. */
'use strict';
const assert=require('node:assert/strict');
const {mergeState,check}=require('../reconcile.js');
const phone={
 attempts:[{key:'0:g1',date:'2026-12-01'}],
 completed:{'0:g1':{date:'2026-12-01'}},
 grammarWork:{'0:g1':{text:'Phone original',date:'2026-12-01'}},
 submissions:{'0:g1':{text:'Original submitted paragraph'}},
 reviewDrafts:{t1:{text:'Phone transcription'}},
 masteryEvidence:{'0:g1':{'1':'pass'}},
 vocabSources:{phone:{counts:{gut:2}}},
 vocabGoals:['wesentlich'],
 oralDone:{'topic:1':true},
 reports:[{date:'2026-12-01',report:{summary:'Reviewed'}}],
 examPractice:{sessions:[{id:'p1'}],drafts:{a:'Phone exam draft'},checks:{a:{0:true}}}
};
const laptop={
 attempts:[{key:'0:g1',date:'2026-12-01'},{key:'1:g2',date:'2026-12-03'}],
 completed:{'1:g2':{date:'2026-12-03'}},
 grammarWork:{'0:g1':{text:'Laptop revised',date:'2026-12-02'}},
 submissions:{'0:g1':{text:'Alternate submitted paragraph'},'1:g2':{text:'New unique paragraph'}},
 reviewDrafts:{t2:{text:'Laptop transcription'}},
 masteryEvidence:{'1:g2':{'2':'miss'}},
 vocabSources:{laptop:{counts:{aber:1}}},
 vocabGoals:['entscheidend'],
 oralDone:{'topic:2':true},
 reports:[{date:'2026-12-01',report:{summary:'Reviewed'}},{date:'2026-12-03',report:{summary:'New'}}],
 examPractice:{sessions:[{id:'l1'}],drafts:{a:'Laptop exam draft'},checks:{b:{0:true}}}
};
let passed=0;
function test(name,fn){fn();passed++;console.log('PASS '+name)}
const merged=mergeState(phone,laptop);
test('all unique attempts',()=>assert.equal(merged.state.attempts.length,2));
test('both completed tasks',()=>assert.equal(Object.keys(merged.state.completed).length,2));
test('both submission keys',()=>assert.equal(Object.keys(merged.state.submissions).length,2));
test('both versions of same submission',()=>assert.equal(merged.state.reconciliation.conflicts.find(c=>c.path==='submissions.0:g1').versions.length,2));
test('both versions of same draft',()=>assert.equal(merged.state.reconciliation.conflicts.find(c=>c.path==='grammarWork.0:g1').versions.length,2));
test('both transcript drafts',()=>assert.equal(Object.keys(merged.state.reviewDrafts).length,2));
test('grammar evidence by distinct exercise',()=>assert.equal(Object.keys(merged.state.masteryEvidence).length,2));
test('mastery evidence tally',()=>assert.equal(merged.state.mastery['1'].passes,1));
test('missed rule evidence tally',()=>assert.equal(merged.state.mastery['2'].missed,1));
test('vocab source provenance',()=>assert.equal(Object.keys(merged.state.vocabSources).length,2));
test('goals union',()=>assert.equal(merged.state.vocabGoals.length,2));
test('oral topics',()=>assert.equal(Object.keys(merged.state.oralDone).length,2));
test('report deduplication',()=>assert.equal(merged.state.reports.length,2));
test('exam history',()=>assert.equal(merged.state.examPractice.sessions.length,2));
test('exam draft conflict retained',()=>assert.ok(merged.state.reconciliation.conflicts.some(c=>c.path==='examPractice.drafts.a')));
test('no timer transfer',()=>assert.equal(merged.state.deadline,null));
const again=mergeState(merged.state,laptop);
test('repeated import no duplicate attempts',()=>assert.equal(again.state.attempts.length,2));
test('repeat keeps conflict count stable',()=>assert.equal(again.stats.conflicts,merged.stats.conflicts));
test('input backup never mutated',()=>assert.equal(phone.grammarWork['0:g1'].text,'Phone original'));
test('reject invalid backup',()=>assert.throws(()=>check({}),/Invalid/));
test('same attempt identity deduplicated and both variants preserved',()=>{
 const x=mergeState({attempts:[{key:'0:g1',date:'2026-12-01',status:'phone'}]}, {attempts:[{key:'0:g1',date:'2026-12-01',status:'laptop'}]});
 assert.equal(x.state.attempts.length,1);
 assert.equal(x.state.reconciliation.conflicts.find(c=>c.path.startsWith('attempts[')).versions.length,2);
});
test('same exam session ID does not duplicate',()=>{
 const x=mergeState({attempts:[],examPractice:{sessions:[{id:'one',text:'phone'}]}},{attempts:[],examPractice:{sessions:[{id:'one',text:'laptop'}]}});
 assert.equal(x.state.examPractice.sessions.length,1);
 assert.equal(x.state.reconciliation.conflicts.find(c=>c.path.startsWith('examPractice.sessions[')).versions.length,2);
});
console.log(passed+'/22 synthetic reconciliation checks passed');
