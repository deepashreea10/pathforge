// Provider-agnostic LLM call. Uses Gemini (free tier) if GEMINI_API_KEY is set, else Claude if ANTHROPIC_API_KEY is set.
const E=process.env;
exports.provider=()=>E.GEMINI_API_KEY?'gemini':E.ANTHROPIC_API_KEY?'claude':null;
exports.ask=async({system,messages,max_tokens})=>{
 const max=Math.min(max_tokens||800,2000),p=exports.provider();
 if(p==='gemini'){
  const m=E.GEMINI_MODEL||'gemini-flash-latest';
  const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':E.GEMINI_API_KEY},body:JSON.stringify({systemInstruction:{parts:[{text:system||''}]},contents:messages.map(x=>({role:x.role==='assistant'?'model':'user',parts:[{text:x.content}]})),generationConfig:{maxOutputTokens:max}})});
  const j=await r.json();if(!r.ok)throw new Error(JSON.stringify(j));
  return (j.candidates?.[0]?.content?.parts||[]).map(x=>x.text||'').join('');
 }
 if(p==='claude'){
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':E.ANTHROPIC_API_KEY,'anthropic-version':'2023-06-01'},body:JSON.stringify({model:E.ANTHROPIC_MODEL||'claude-sonnet-4-6',max_tokens:max,system,messages})});
  const j=await r.json();if(!r.ok)throw new Error(JSON.stringify(j));
  return j.content.map(c=>c.text||'').join('');
 }
 throw new Error('no key');
};
