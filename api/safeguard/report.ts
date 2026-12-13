import {ready,esc,text,send} from "../../lib/ai001/mail-transport.js";
export default async function handler(req:any,res:any){
 if(!ready(req,res))return;
 const b=req.body||{},description=text(b.description,3000),category=text(b.category,60),email=text(b.email,200);
 if(description.length<10)return res.status(400).json({error:"Please describe your concern."});
 if(email&&!/^\S+@\S+\.\S+$/.test(email))return res.status(400).json({error:"Please correct the contact email or leave it blank."});
 const html='<h2>AI Studio safeguarding or feedback report</h2><p><strong>Category:</strong> '+esc(category)+'</p><p><strong>Description:</strong> '+esc(description)+'</p><p><strong>Optional contact:</strong> '+esc(email||"Not supplied")+'</p><p><strong>Optional AI context:</strong> '+esc(text(b.contextSnippet,900))+'</p>';
 try{if(!await send("OnlineFirst AI Studio — Review concern",html,email||undefined))throw Error("Not delivered");res.status(200).json({success:true,accepted:true,deliveryStatus:"accepted_by_email_provider"});}
 catch{res.status(502).json({error:"Delivery could not be confirmed. Please contact onlinefirst2026@gmail.com directly."});}
}
