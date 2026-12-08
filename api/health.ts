export default function handler(req:any,res:any) {
  res.setHeader("Cache-Control","no-store");
  res.setHeader("X-Content-Type-Options","nosniff");
  if(req.method!=="GET")return res.status(405).json({error:"GET required"});
  const accountsConfigured=process.env.AI001_ACCOUNTS_ACTIVE==="true"
    && Boolean(process.env.AI001_DATABASE_URL && process.env.AI001_AUTH_PEPPER);
  res.status(200).json({
    status:"online",
    privateAccountsActive:accountsConfigured,
    aiAvailable:accountsConfigured && Boolean(process.env.GEMINI_API_KEY),
    consultationEnabled:process.env.CONTACT_ENABLED==="true" && Boolean(process.env.RESEND_API_KEY&&process.env.CONTACT_FROM),
    existingBrowserProgress:"preserved; manual export/restore only",
    version:"ai001-phase2-preview"
  });
}
