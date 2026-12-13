import React, { useEffect, useState } from "react";
import { ShieldCheck, Database, Download, UploadCloud, LogOut, Lock, AlertTriangle } from "lucide-react";
import { UserProgressState } from "../types";
import { exportProgressJson } from "../utils/storage";

type Session = { id:string; role:"learner"|"educator"|"admin";displayName:string;csrf:string };
type ServerState = { found:boolean;version:number;progress:UserProgressState|null;updatedAt?:string|null };
type Learner = {id:string;alias:string;handle:string;version:number;updatedAt?:string;summary:{xp:number;completedSprints:number;milestones:number;lastCheckInDate:string}};

export const SecureLearningPanel: React.FC<{
  progress: UserProgressState;
  onRestoreProgress: (progress: UserProgressState) => void;
}> = ({progress,onRestoreProgress}) => {
  const available=(import.meta as any).env?.VITE_AI001_PRIVATE_ACCOUNTS==="true";
  const [session,setSession]=useState<Session|null>(null);
  const [loading,setLoading]=useState(false);
  const [mode,setMode]=useState<"signIn"|"invite">("signIn");
  const [handle,setHandle]=useState("");
  const [screenName,setScreenName]=useState("");
  const [invite,setInvite]=useState("");
  const [password,setPassword]=useState("");
  const [message,setMessage]=useState("");
  const [error,setError]=useState("");
  const [server,setServer]=useState<ServerState|null>(null);
  const [backupExported,setBackupExported]=useState(false);
  const [learners,setLearners]=useState<Learner[]>([]);
  const [inviteDraft,setInviteDraft]=useState("");
  const [guardianVerified,setGuardianVerified]=useState(false);

  const request = async (path:string,method="GET",body?:unknown,csrf?:string) => {
    const response=await fetch(path,{method,credentials:"same-origin",
      headers:{...(body?{"Content-Type":"application/json"}:{}),...(csrf?{"X-AI001-CSRF":csrf}:{})},
      ...(body?{body:JSON.stringify(body)}:{})});
    const result=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(result.error||"Private learning service is unavailable");
    return result;
  };
  const loadAfterSignIn=async (user:Session) => {
    if(user.role==="learner"){
      const state=await request("/api/academy/progress");
      setServer(state);
    }else{
      const data=await request("/api/academy/educator/overview");
      setLearners(Array.isArray(data.learners)?data.learners:[]);
    }
  };
  useEffect(()=>{
    if(!available)return;
    let cancelled=false;
    request("/api/academy/session").then(async data=>{
      if(cancelled||!data.authenticated)return;
      setSession(data.user);
      await loadAfterSignIn(data.user);
    }).catch(()=>{});
    return()=>{cancelled=true;};
  },[available]);

  const signIn=async (event:React.FormEvent) => {
    event.preventDefault();setError("");setLoading(true);
    try{
      const endpoint=mode==="invite"?"/api/academy/redeem":"/api/academy/login";
      const values=mode==="invite"?{handle,displayName:screenName,invite,password}:{handle,password};
      const data=await request(endpoint,"POST",values);
      setSession(data.user);setPassword("");setInvite("");
      await loadAfterSignIn(data.user);
      setMessage("Private session is active. Browser work has not been replaced.");
    }catch(e){setError(e instanceof Error?e.message:"Sign-in failed");}
    finally{setLoading(false);}
  };
  const sendDevice=async () => {
    if(!session||session.role!=="learner"||!backupExported)return;
    if(server?.found && !window.confirm("A server copy already exists. Uploading will replace it. Did you review both copies and download a local backup?"))return;
    setLoading(true);setError("");setMessage("");
    try{
      const saved=await request("/api/academy/progress","POST",{baseVersion:server?.version??0,progress,backupConfirmed:true},session.csrf);
      setServer({...server,found:true,version:saved.version,progress,updatedAt:saved.updatedAt});
      setMessage("Your current device work was saved privately. Your local copy remains unchanged.");
    }catch(e){setError(e instanceof Error?e.message:"Nothing was uploaded. Keep your local backup.");}
    finally{setLoading(false);}
  };
  const restore=()=>{
    if(!server?.progress)return;
    if(!backupExported){setError("First download a JSON backup of this device.");return;}
    if(!window.confirm("Restore the private server version to THIS device? Your current device progress will be replaced; the backup you exported remains available."))return;
    onRestoreProgress(server.progress);
    setMessage("Server copy restored on this device. Existing backup was not deleted.");
  };
  const createInvite=async ()=>{
    if(!session||!guardianVerified)return;
    setLoading(true);setError("");setInviteDraft("");
    try{
      const data=await request("/api/academy/invites","POST",{role:"learner",guardianApprovalRecorded:true},session.csrf);
      setInviteDraft(data.invite||"");
      setGuardianVerified(false);
      setMessage("Invitation created. Share privately through an approved guardian/educator channel.");
    }catch(e){setError(e instanceof Error?e.message:"Private invitation could not be issued.");}
    finally{setLoading(false);}
  };
  const signOut=async ()=>{
    if(!session)return;
    setLoading(true);
    try {await request("/api/academy/logout","POST",{},session.csrf);
       setSession(null);setServer(null);setLearners([]);setInviteDraft("");setBackupExported(false);setMessage("Signed out. Local device work remains saved.");
    }catch(e){setError(e instanceof Error?e.message:"Sign-out failed");}
    finally{setLoading(false);}
  };

  return <section className="rounded-2xl border border-cyan-500/25 bg-[#081624] p-5 space-y-4" aria-label="Private learner accounts">
    <div className="flex items-center justify-between flex-wrap gap-3">
      <h3 className="flex items-center gap-2 font-bold text-white text-lg"><ShieldCheck className="w-5 h-5 text-cyan-300"/> Private Learning & Device Backup</h3>
      <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-cyan-200 text-xs">{available?"Invitation only":"Private accounts not enabled"}</span>
    </div>
    {!available ? <p className="text-sm text-slate-300 leading-relaxed">
      Your five-sprint work remains saved in this browser. Download your JSON backup from Mission Control before changing devices. Private learner accounts will be enabled only after security and guardian-consent testing.
    </p> : !session ? <>
      <p className="text-sm text-slate-300">Existing users: enter your private handle and password. New learners need an educator-issued invitation. There is no public registration.</p>
      <div className="flex gap-2 text-sm"><button type="button" onClick={()=>setMode("signIn")} className="rounded border border-cyan-500/30 p-2">Sign in</button><button type="button" onClick={()=>setMode("invite")} className="rounded border border-cyan-500/30 p-2">Use private invitation</button></div>
      <form className="space-y-3" onSubmit={signIn}>
        <label className="block text-sm">Private learner handle<input required autoComplete="username" value={handle} onChange={e=>setHandle(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 text-white p-3" /></label>
        {mode==="invite"&&<>
          <label className="block text-sm">Screen name (use a nickname, not your legal name)<input required value={screenName} onChange={e=>setScreenName(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 text-white p-3" /></label>
          <label className="block text-sm">Private invitation<input required value={invite} onChange={e=>setInvite(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 text-white p-3" /></label>
        </>}
        <label className="block text-sm">Password (at least 12 characters)<input required type="password" autoComplete={mode==="invite"?"new-password":"current-password"} minLength={12} value={password} onChange={e=>setPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 text-white p-3" /></label>
        <button disabled={loading} className="rounded-lg bg-cyan-500 px-4 py-2 font-bold text-slate-950 disabled:opacity-50">{mode==="invite"?"Activate invited learner":"Secure sign-in"}</button>
      </form>
    </> : <>
      <div className="flex justify-between items-center gap-3 flex-wrap">
        <p className="text-sm text-slate-200">Signed in: <strong>{session.displayName}</strong> · {session.role}</p>
        <button disabled={loading} onClick={signOut} className="rounded-lg border border-slate-500 px-3 py-2 text-sm flex gap-2 items-center"><LogOut size={15}/> Sign out</button>
      </div>
      {session.role==="learner" ? <>
        <p className="text-sm text-slate-300">Server copy: {server?.found?`version ${server.version} · last saved ${new Date(server.updatedAt||"").toLocaleString()}`:"none yet"}. Local progress is never overwritten automatically.</p>
        <button type="button" onClick={()=>{exportProgressJson(progress);setBackupExported(true);}} className="rounded-lg border border-cyan-500/40 px-4 py-2 text-sm flex items-center gap-2"><Download size={16}/> 1. Export current device JSON backup</button>
        <div className="flex flex-wrap gap-3">
          <button type="button" disabled={!backupExported||loading} onClick={sendDevice} className="rounded-lg bg-cyan-500 text-slate-950 font-semibold px-4 py-2 text-sm disabled:opacity-40 flex gap-2 items-center"><UploadCloud size={16}/> 2. Upload device progress</button>
          <button type="button" disabled={!backupExported||!server?.found||loading} onClick={restore} className="rounded-lg border border-slate-500 px-4 py-2 text-sm disabled:opacity-40 flex gap-2 items-center"><Database size={16}/> Restore server copy on this device</button>
        </div>
        <p className="text-xs text-slate-400">Use export/import when switching devices. Sync is manual until conflict resolution and consent processes are independently verified. Screenshot images are not required for sync.</p>
      </> : <div className="space-y-2">
        <p className="font-semibold text-sm text-cyan-200">Learner overview — your organisation only</p>
        <div className="grid gap-2 sm:grid-cols-2">{learners.map(x=><div key={x.id} className="rounded-xl border border-white/10 p-3 text-sm text-slate-200"><strong>{x.alias}</strong><p className="text-slate-400">{x.summary.completedSprints}/5 sprints · {x.summary.milestones} milestones · {x.summary.xp} XP</p></div>)}</div>
        {!learners.length && <p className="text-sm text-slate-400">No authorised learner summaries available.</p>}
        <div className="rounded-xl border border-cyan-500/30 p-4 space-y-3">
          <h4 className="font-semibold text-sm text-cyan-200">Invite a learner privately</h4>
          <p className="text-xs text-slate-300">Issue a single-use learner invitation valid for 48 hours. Do not send it to a minor before obtaining and recording appropriate guardian/institutional approval.</p>
          <label className="flex items-start gap-2 text-sm text-slate-300"><input type="checkbox" checked={guardianVerified} onChange={e=>setGuardianVerified(e.target.checked)} /> I confirm guardian/institutional approval has been checked and documented outside this prototype.</label>
          <button type="button" disabled={!guardianVerified||loading} onClick={createInvite} className="rounded-lg border border-cyan-500/50 px-3 py-2 text-sm disabled:opacity-40">Create one-time invitation</button>
          {inviteDraft&&<div className="rounded-lg bg-slate-950 p-3 text-xs"><p className="mb-2">Share this code securely; it will not be displayed again.</p><code className="break-all text-cyan-200">{inviteDraft}</code><button type="button" onClick={()=>navigator.clipboard.writeText(inviteDraft)} className="ml-3 text-cyan-300 underline">Copy</button></div>}
        </div>
      </div>}
    </>}
    {error && <p role="alert" className="flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-950/20 p-3 text-sm text-red-200"><AlertTriangle size={17}/>{error}</p>}
    {message && <p role="status" className="text-sm text-emerald-300">{message}</p>}
  </section>;
};
