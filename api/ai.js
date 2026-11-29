// Vercel serverless function: proxies AI calls so the API key stays server-side.
module.exports=async(req,res)=>{
 const KEY=process.env.ANTHROPIC_API_KEY,MODEL=process.env.ANTHROPIC_MODEL||'claude-sonnet-4-6';
 if(req.method!=='POST')return res.status(405).json({error:'POST only'});
 if(!KEY)return res.status(503).json({error:'no key'});
 try{
  const {system,messages,max_tokens}=req.body||{};
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':KEY,'anthropic-version':'2023-06-01'},body:JSON.stringify({model:MODEL,max_tokens:Math.min(max_tokens||800,2000),system,messages})});
  const j=await r.json();
  if(!r.ok)return res.status(502).json(j);
  res.status(200).json({text:j.content.map(c=>c.text||'').join('')});
 }catch(e){res.status(500).json({error:String(e)})}
};
