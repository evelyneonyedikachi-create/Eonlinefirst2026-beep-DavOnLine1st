// AI-001: portable, deterministic checks. No browser APIs, external service, or secret dependencies.
import { createHash, randomBytes, scryptSync, timingSafeEqual, createHmac } from "node:crypto";

export const PROGRESS_KEYS = Object.freeze([
  "xp", "level", "streakDays", "lastCheckInDate", "committedCareerId",
  "commitmentDate", "targetAge", "completedMilestones", "completedTimelineSteps",
  "completedSprints", "submissions", "unlockedBadges", "notes", "soundEnabled"
]);
export const ROLE = Object.freeze({ LEARNER: "learner", EDUCATOR: "educator", ADMIN: "admin" });
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 12;
const hex = data => createHash("sha256").update(data).digest("hex");
export const hashToken = token => hex(String(token));
export const makeToken = () => randomBytes(32).toString("base64url");
export const csrfForSession = (rawToken, secret) => createHmac("sha256", secret).update("csrf:"+rawToken).digest("base64url");
export const equalSecret = (a,b) => {
  const x = Buffer.from(String(a || "")), y = Buffer.from(String(b || ""));
  return x.length >= 16 && x.length === y.length && timingSafeEqual(x,y);
};
export const isCredentialHandle = handle => typeof handle === "string" && /^[a-z][a-z0-9_-]{5,39}$/.test(handle);
export const isAlias = value => typeof value === "string" && value.trim().length >= 2 && value.trim().length <= 50 && !/[<>\r\n]/.test(value);
export const passwordValid = value => typeof value === "string" && value.length >= 12 && value.length <= 128;
export function hashPassword(password, pepper) {
  if (!passwordValid(password) || !pepper || pepper.length < 24) throw Error("Password configuration missing");
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password+pepper, Buffer.from(salt,"hex"), 64);
  return "scrypt-v1:"+salt+":"+derived.toString("hex");
}
export function verifyPassword(password, stored, pepper) {
  const [algorithm, salt, digest] = String(stored || "").split(":");
  if (algorithm !== "scrypt-v1" || !/^[a-f0-9]{32}$/.test(salt||"") || !/^[a-f0-9]{128}$/.test(digest||"") || typeof password!=="string" || password.length>128 || !pepper) return false;
  const actual = scryptSync(password+pepper,Buffer.from(salt,"hex"),64), expected = Buffer.from(digest,"hex");
  return timingSafeEqual(actual,expected);
}
export function safeProgress(data) {
  if (!data || typeof data!=="object" || Array.isArray(data)) throw Error("Progress must be a JSON object");
  if (!Number.isInteger(data.xp) || data.xp<0 || data.xp>500000) throw Error("Invalid XP");
  if (!Array.isArray(data.completedSprints) || data.completedSprints.some(x => !/^sprint-[1-5]$/.test(String(x)))) throw Error("Invalid sprint progress");
  const json = JSON.stringify(data);
  if (Buffer.byteLength(json,"utf8")>180000) throw Error("Progress backup exceeds size limit; export screenshots separately");
  const allowed = Object.fromEntries(PROGRESS_KEYS.filter(key=>Object.hasOwn(data,key)).map(key=>[key,data[key]]));
  if (!allowed.submissions || typeof allowed.submissions!=="object" || Array.isArray(allowed.submissions)) throw Error("Invalid submissions");
  if(Object.keys(allowed.submissions).some(x => !/^sprint-[1-5]$/.test(x))) throw Error("Invalid submission key");
  // Preserve the full screenshot locally and in the learner's JSON backup.
  // Never transmit its data URI to the private progress service.
  allowed.submissions=Object.fromEntries(Object.entries(allowed.submissions).map(([id,record])=>{
    if(!record || typeof record!=="object" || Array.isArray(record))throw Error("Invalid submission object");
    const { screenshotPreviewUrl, ...metadata } = record;
    return [id,metadata];
  }));
  if (!allowed.completedTimelineSteps || typeof allowed.completedTimelineSteps!=="object" || Array.isArray(allowed.completedTimelineSteps)) throw Error("Invalid timeline");
  return allowed;
}
export function educatorSummary(data) {
  return {
    xp: Number(data?.xp||0),
    completedSprints: Array.isArray(data?.completedSprints)?data.completedSprints.length:0,
    milestones: Array.isArray(data?.completedMilestones)?data.completedMilestones.length:0,
    lastCheckInDate: typeof data?.lastCheckInDate==="string"?data.lastCheckInDate:"",
  };
}
export function validateAccess({actor,tenantId,learnerId,assignedLearnerIds=[]}) {
  if (!actor || actor.org_id!==tenantId) return false;
  if (actor.role===ROLE.LEARNER) return actor.id===learnerId;
  if (actor.role===ROLE.ADMIN) return true;
  return actor.role===ROLE.EDUCATOR && assignedLearnerIds.includes(learnerId);
}
export function rubric(input) {
  const text = typeof input?.code==="string"?input.code.trim():"";
  const evidence = {
    suppliedCode: text.length>=30,
    documentsRunSteps: /(?:install|run|execute|python|npm|bun|colab|how to)/i.test(text),
    documentsTests: /(?:assert|pytest|unittest|test\(|expect\(|test cases?)/i.test(text),
    handlesErrors: /(?:try\s*[:{]|except\s|catch\s*\(|if\s+.*(?:null|undefined|none))/i.test(text),
  };
  return {
    evidence,
    observations: Object.values(evidence).filter(Boolean).length,
    status: "Formative document check only — not executed, not a grade",
    missing: Object.entries(evidence).filter(([_,ok])=>!ok).map(([key])=>key),
  };
}
