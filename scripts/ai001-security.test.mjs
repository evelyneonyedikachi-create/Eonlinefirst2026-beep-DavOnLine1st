import test from "node:test";
import assert from "node:assert/strict";
import { makeToken, hashToken, equalSecret, hashPassword, verifyPassword,
  csrfForSession, isCredentialHandle, safeProgress, validateAccess, rubric, educatorSummary }
from "../lib/ai001/core.mjs";

const pepper="local-test-pepper-never-use-for-real-accounts-12345";
const example=()=>({xp:300,level:2,streakDays:1,lastCheckInDate:"2026-12-08",committedCareerId:null,commitmentDate:null,targetAge:18,
  completedMilestones:["s1-m1"],completedTimelineSteps:{"sprint-1":[1]},completedSprints:["sprint-1"],
  submissions:{"sprint-1":{liveUrl:"https://example.org/project",description:"A working prototype",screenshotPreviewUrl:"data:image/png;base64,private"}},notes:{},soundEnabled:true,unlockedBadges:["initiate"]});

test("Random invitation codes are unique and not stored as raw tokens",()=>{
 const a=makeToken(),b=makeToken();assert.notEqual(a,b);assert.equal(hashToken(a).length,64);assert.notEqual(hashToken(a),a);
});
test("Passwords use salted scrypt and compare safely",()=>{
 const a=hashPassword("a-correct-password-123",pepper),b=hashPassword("a-correct-password-123",pepper);
 assert.notEqual(a,b);assert.equal(verifyPassword("a-correct-password-123",a,pepper),true);
 assert.equal(verifyPassword("wrong-password",a,pepper),false);
 assert.equal(verifyPassword("wrong-password","invalid",pepper),false);
});
test("CSRF token cannot be forged from other session",()=>{
 const a=csrfForSession(makeToken(),pepper),b=csrfForSession(makeToken(),pepper);
 assert.equal(equalSecret(a,a),true);assert.equal(equalSecret(a,b),false);
});
test("No public weak or email-based self-signup handles",()=>{
 assert.equal(isCredentialHandle("stud_0123"),true);
 for(const bad of ["a","a@example.org","UPPERCASE","bob smith","<script>"])assert.equal(isCredentialHandle(bad),false);
});
test("Tenant and assignment checks deny cross-tenant educator access",()=>{
 const a={id:"teacherA",org_id:"org-A",role:"educator"};
 assert.equal(validateAccess({actor:a,tenantId:"org-A",learnerId:"student1",assignedLearnerIds:["student1"]}),true);
 assert.equal(validateAccess({actor:a,tenantId:"org-B",learnerId:"student1",assignedLearnerIds:["student1"]}),false);
 assert.equal(validateAccess({actor:a,tenantId:"org-A",learnerId:"student2",assignedLearnerIds:["student1"]}),false);
 const learner={id:"student1",org_id:"org-A",role:"learner"};
 assert.equal(validateAccess({actor:learner,tenantId:"org-A",learnerId:"student2"}),false);
});
test("Progress preserves all legacy fields without granting new awards",()=>{
 const a=safeProgress(example());assert.equal(a.xp,300);assert.deepEqual(a.completedMilestones,["s1-m1"]);
 assert.equal(a.submissions["sprint-1"].description,"A working prototype");
 assert.equal(Object.hasOwn(a.submissions["sprint-1"],"screenshotPreviewUrl"),false,"Image data must stay local");
});
test("Invalid sprint numbers and forged XP range are rejected",()=>{
 const a=example();a.completedSprints=["sprint-99"];assert.throws(()=>safeProgress(a));
 const b=example();b.xp=Infinity;assert.throws(()=>safeProgress(b));
});
test("Educator report does not disclose notes or raw submissions",()=>{
 const summary=educatorSummary(example());assert.deepEqual(Object.keys(summary).sort(),["completedSprints","lastCheckInDate","milestones","xp"].sort());
 assert.equal(JSON.stringify(summary).includes("private"),false);
});
test("Formative rubric detects evidence without pretending code was executed",()=>{
 const x=rubric({code:"print('hi')"});assert.equal(x.status.includes("not executed"),true);
 assert.ok(x.missing.includes("documentsTests"));
 const y=rubric({code:"python app.py; try: test() catch(err) {}"});assert.equal(y.evidence.documentsRunSteps,true);
});
console.log("AI-001 security tests cover pure invariants; database/API integration and minors' consent are separate acceptance gates.");
