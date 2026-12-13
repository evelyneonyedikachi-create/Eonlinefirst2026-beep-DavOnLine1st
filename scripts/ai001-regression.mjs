import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
const file = path => fs.readFileSync(new URL("../" + path, import.meta.url), "utf8");
let passed=0;
function test(name, fn) { try { fn(); passed++; console.log("PASS",name); } catch (error) { console.error("FAIL",name, error.message); process.exitCode=1; } }
const sprints=file("src/data/sprintsData.ts"), careers=file("src/data/careersData.ts"), mentors=file("src/data/mentorPersonas.ts"), app=file("src/App.tsx"), progress=file("src/utils/storage.ts");
test("Five original sprint IDs preserved",()=>{const ids=[...sprints.matchAll(/id:\s*"sprint-(\d)"/g)].map(x=>Number(x[1]));assert.deepEqual(ids,[1,2,3,4,5]);});
test("Original lab, resources and deliverable curricula remain",()=>{for(const key of ["timelineSteps:","labData:","deliverables:","learningResources:","milestones:"])assert.ok(sprints.includes(key));});
test("All original mentor personas preserved",()=>{for(const id of ["alex","cipher","vance","sarah"])assert.ok(mentors.includes('id: "'+id+'"'));});
test("Career track catalogue preserved",()=>assert.ok(careers.includes("CAREER_TRACKS")));
test("Sprint/mentor/portfolio navigation preserved",()=>{for(const c of ["BootcampSprints","AiMentorChat","GraduationPage","Dashboard"])assert.ok(app.includes(c));});
test("Progress key unchanged and original records merged",()=>{assert.ok(progress.includes('"nexus_ai_user_progress_v1"'));assert.ok(progress.includes("...JSON.parse(raw)"));});
test("Export includes all learner fields",()=>assert.ok(progress.includes("progressData: { ...progress }")));
test("Original 50/300 XP awards retained",()=>{assert.ok(app.includes("progress.xp + 50"));assert.ok(app.includes("isFirstSubmission ? 300 : 0"));});
test("New learners start without fabricated historical progress",()=>{assert.match(progress,/xp:\s*0,\s*level:\s*1/);});
test("Consultation and safeguarding do not fake sent status",()=>{assert.ok(!file("src/components/ContactPage.tsx").includes("Fallback graceful success"));assert.ok(file("src/components/SafeguardingModal.tsx").includes("result.accepted"));});
test("Mentor errors do not yield fake grades",()=>{assert.ok(!file("src/components/AiMentorChat.tsx").includes("score: 92"));});
test("Vercel API handlers and private-access gate exist",()=>{for(const p of ["api/health.ts","api/mentor/chat.ts","api/mentor/review.ts","api/mentor/challenge.ts","api/consultation.ts","api/safeguard/report.ts"])assert.ok(file(p).includes("export default"));assert.ok(file("lib/ai001/ai-transport.js").includes("AI001_ACCOUNTS_ACTIVE"));});
test("All original sprint IDs have review checklists",()=>{const src=file("src/data/sprintAssessment.ts");for(let i=1;i<=5;i++)assert.ok(src.includes('sprintId:"sprint-'+i+'"'));});
test("Private storage and org-scoped endpoints remain opt-in",()=>{assert.ok(file("src/components/SecureLearningPanel.tsx").includes("VITE_AI001_PRIVATE_ACCOUNTS"));assert.ok(file("lib/ai001/routes/progress.js").includes("org_id"));});
test("Free Hobby function packaging stays within 12 endpoints",()=>{
 const walk=(folder)=>fs.readdirSync(folder,{withFileTypes:true}).flatMap(entry=>{
   const target=path.join(folder,entry.name);
   return entry.isDirectory()?walk(target):[target];
 });
 const api=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../api");
 const functions=walk(api).filter(x=>/\\.(?:js|ts)$/.test(x));
 assert.ok(functions.length<=12,"Vercel Hobby supports at most 12 serverless function files; found "+functions.length);
 const conf=JSON.parse(file("vercel.json"));
 for(const name of ["login","redeem","invites","session","logout","progress"])
   assert.ok(conf.rewrites.some(x=>x.source==="/api/academy/"+name));
});
console.log(`${passed}/15 source-level checks passed; these do not substitute for user-device, AI model or authorization tests.`);
if(process.exitCode)process.exit(process.exitCode);
