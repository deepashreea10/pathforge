// Zero-dependency server: serves the app and proxies AI calls so the API key stays server-side.
const http=require('http'),fs=require('fs'),path=require('path');
const KEY=process.env.ANTHROPIC_API_KEY,MODEL=process.env.ANTHROPIC_MODEL||'claude-sonnet-4-6',PORT=process.env.PORT||3000;
http.createServer(async(req,res)=>{
 const send=(c,o)=>{res.writeHead(c,{'Content-Type':'application/json'});res.end(JSON.stringify(o))};
 if(req.url==='/api/status')return send(200,{ai:!!KEY});
 if(req.url==='/api/ai'&&req.method==='POST'){
  if(!KEY)return send(503,{error:'no key'});
  let b='';for await(const c of req)b+=c;
  try{const {system,messages,max_tokens}=JSON.parse(b);
   const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':KEY,'anthropic-version':'2023-06-01'},body:JSON.stringify({model:MODEL,max_tokens:Math.min(max_tokens||800,2000),system,messages})});
   const j=await r.json();if(!r.ok)return send(502,j);send(200,{text:j.content.map(c=>c.text||'').join('')});
  }catch(e){send(500,{error:String(e)})}return}
 fs.readFile(path.join(__dirname,'index.html'),(e,d)=>{res.writeHead(e?500:200,{'Content-Type':'text/html'});res.end(d)});
}).listen(PORT,()=>console.log(`PathForge on http://localhost:${PORT} (AI ${KEY?'ON':'OFF – set ANTHROPIC_API_KEY'})`));
