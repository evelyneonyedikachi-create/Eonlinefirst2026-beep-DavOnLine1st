import test from "node:test";
import assert from "node:assert/strict";
import health from "../api/health.ts";
import operations from "../api/academy/operations.ts";
import login from "../lib/ai001/routes/login.js";
import session from "../lib/ai001/routes/session.js";
import progress from "../lib/ai001/routes/progress.js";
import overview from "../api/academy/educator/overview.ts";
import invites from "../lib/ai001/routes/invites.js";
import mentor from "../api/mentor/chat.ts";
import consultation from "../api/consultation.ts";
import safeguarding from "../api/safeguard/report.ts";

function res(){
 return {statusCode:200,body:null,headers:{},setHeader(k,v){this.headers[k]=v;return this;},
 status(code){this.statusCode=code;return this;},json(body){this.body=body;return this;}};
}
function request(method,body={},headers={}){return {method,body,headers:{host:"127.0.0.1:4173",...headers}}}
async function call(handler,req){const reply=res();await handler(req,reply);return reply;}
test("Health is read-only and discloses no secret values",async()=>{
 const good=await call(health,request("GET"));
 assert.equal(good.statusCode,200);assert.equal(good.body.status,"online");
 assert.equal(good.headers["Cache-Control"],"no-store");
 assert.equal(await (async()=> (await call(health,request("POST"))).statusCode)(),405);
 assert.ok(!JSON.stringify(good.body).includes("postgresql://"));
});
test("Unauthenticated learner and educator progress is denied",async()=>{
 assert.equal((await call(progress,request("GET"))).statusCode,401);
 assert.equal((await call(overview,request("GET"))).statusCode,401);
});
test("Origin enforcement denies unsafe account mutations",async()=>{
 assert.equal((await call(login,request("POST",{handle:"student_123",password:"demo-only"}))).statusCode,403);
 assert.equal((await call(invites,request("POST",{role:"learner"}))).statusCode,403);
});
test("Anonymous session introspection returns no learner identifiers",async()=>{
 const r=await call(session,request("GET"));assert.equal(r.statusCode,200);
 assert.equal(r.body.authenticated,false);assert.equal(r.body.user,undefined);
});
test("AI endpoints reject GET and unauthorised POST without submitting model requests",async()=>{
 const get=await call(mentor,request("GET"));assert.equal(get.statusCode,405);
 const post=await call(mentor,request("POST",{message:"Hello",personaId:"alex"}));
 assert.ok([403,503].includes(post.statusCode));
});
test("Contact and safeguarding cannot claim delivery with GET",async()=>{
 assert.equal((await call(consultation,request("GET"))).statusCode,405);
 assert.equal((await call(safeguarding,request("GET"))).statusCode,405);
});

test("Consolidated preview academy router keeps old paths, rejects unknown actions and wrong-origin writes",async()=>{
 const bad=await call(operations,{...request("GET"),query:{op:"not-a-route"}});
 assert.equal(bad.statusCode,404);
 const write=await call(operations,{...request("POST",{handle:"student_123",password:"invalid"}),query:{op:"login"}});
 assert.equal(write.statusCode,403);
 const read=await call(operations,{...request("GET"),query:{op:"session"}});
 assert.equal(read.statusCode,200);assert.equal(read.body.authenticated,false);
});
