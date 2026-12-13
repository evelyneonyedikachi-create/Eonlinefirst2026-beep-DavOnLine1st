import {prepare,text,generate,failure} from "../../lib/ai001/ai-transport.js";
const styles=new Set(["kanye","cyberpunk","insult","villain"]);
export default async function handler(req:any,res:any){
 if(!(await prepare(req,res)))return;
 const style=text(req.body?.style,30),topic=text(req.body?.topic,220),temperature=Number(req.body?.temperature);
 if(!styles.has(style))return res.status(400).json({error:"Choose a listed training style."});
 try{
  const result=await generate("You are a teen-safe educational creative-writing sandbox. Create an original short piece under 80 words using the style category "+style+" and topic "+(topic||"AI and coding")+". Never quote copyrighted song lyrics, imitate a living artist, use threats, targeted insults or hateful content. For roast style, keep it playful and non-targeted. Return original text only.",{tokens:300});
  res.status(200).json({output:result,isFallback:false,modelConfigured:true});
 }catch(e){failure(res,e)}
}
