// One-time provisioning script. Does not run during Vercel builds.
// Requires separate dedicated AI Studio database and explicit operator confirmation.
import { neon } from "@neondatabase/serverless";
import { hashPassword, isCredentialHandle, isAlias, passwordValid } from "../lib/ai001/core.mjs";
const env=process.env;
if(env.AI001_BOOTSTRAP_CONFIRM!=="dedicated-ai-studio-database-only"){
  throw Error("Set AI001_BOOTSTRAP_CONFIRM after verifying the dedicated database.");
}
const {AI001_DATABASE_URL:url,AI001_AUTH_PEPPER:pepper,AI001_ORG_CODE:org,AI001_ADMIN_HANDLE:handle,AI001_ADMIN_DISPLAY_NAME:name,AI001_ADMIN_PASSWORD:password}=env;
if(!url||!pepper||pepper.length<32||!org||!/^[a-z][a-z0-9-]{3,39}$/.test(org)||
 !isCredentialHandle(handle)||!isAlias(name)||!passwordValid(password))throw Error("Missing secure bootstrap variables. See docs/AI-001-SECURE-ACCOUNTS.md");
const sql=neon(url);
const existing=await sql`SELECT id FROM ai001_users WHERE handle=${handle} LIMIT 1`;
if(existing.length)throw Error("Admin already exists. This script never overwrites accounts.");
const rows=await sql`INSERT INTO ai001_organizations(code,display_name) VALUES(${org},${org}) ON CONFLICT(code) DO NOTHING RETURNING id`;
const organisation=rows[0]|| (await sql`SELECT id FROM ai001_organizations WHERE code=${org} LIMIT 1`)[0];
if(!organisation?.id)throw Error("No dedicated organisation was created");
const digest=hashPassword(password,pepper);
const created=await sql`INSERT INTO ai001_users(org_id,handle,display_name,role,password_hash,guardian_approval_recorded)
 VALUES(${organisation.id},${handle},${name},'admin',${digest},true) ON CONFLICT(handle) DO NOTHING RETURNING id`;
if(!created.length)throw Error("Admin handle is in use. Do not retry with an overwrite.");
console.log("AI-001 administrator created for tenant "+org+". No secrets or learner data printed.");
