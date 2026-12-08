// Server-only database access. The browser never receives AI001_DATABASE_URL.
import { neon } from "@neondatabase/serverless";
let cached;
export function getSql() {
  const url = process.env.AI001_DATABASE_URL;
  if (!url || !url.startsWith("postgres")) {
    const error = Error("Private learner storage has not been configured");
    error.status = 503;
    throw error;
  }
  if (!cached) cached = neon(url);
  return cached;
}
export function json(res,status,body) {
  res.setHeader("Cache-Control","no-store, private");
  res.setHeader("X-Content-Type-Options","nosniff");
  return res.status(status).json(body);
}
export function fail(res,error) {
  const status = Number(error?.status) || 500;
  return json(res, status, {error: status===503?"Private learner service not activated. Local progress remains available.":status===409?"Progress conflict. Export your current work before deciding which version to use.":status===401?"Sign in with an authorised learner or educator account.":status===403?"Not permitted for this learner.":status===429?"Too many attempts. Please retry later.":"Request could not be completed."});
}
