import {ready,esc,text,send} from "../lib/ai001/mail-transport.js";
export default async function handler(req:any,res:any){
 if(!ready(req,res))return;
 const b=req.body||{},email=text(b.email,200),name=text(b.parentName,120);
 if(!b.privacyAccepted||!name||!/^\S+@\S+\.\S+$/.test(email))return res.status(400).json({error:"Parent contact, valid email and privacy confirmation required."});
 const html='<h2>AI Studio consultation enquiry</h2><p><strong>Parent/guardian:</strong> '+esc(name)+'</p><p><strong>Email:</strong> '+esc(email)+'</p><p><strong>Learner age:</strong> '+esc(text(b.studentAge,20))+'</p><p><strong>Track:</strong> '+esc(text(b.trackInterest,100))+'</p><p><strong>Hardware request:</strong> '+(b.hardwareSupportRequested?'Yes — subject to availability, not guaranteed':'No')+'</p><p><strong>Question:</strong> '+esc(text(b.message,2000))+'</p>';
 try{if(!await send("OnlineFirst AI Studio — Private consultation enquiry",html,email))throw Error("Not delivered");res.status(200).json({success:true,accepted:true,deliveryStatus:"accepted_by_email_provider"});}
 catch{res.status(502).json({error:"Email provider has not confirmed delivery. Your request was not marked as sent."});}
}
