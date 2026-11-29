// Local zero-dependency server: serves the app and proxies AI calls (keys stay server-side).
const http=require('http'),fs=require('fs'),path=require('path'),{ask,provider}=require('./api/_llm');
const PORT=process.env.PORT||3000;
http.createServer(async(req,res)=>{
 const send=(c,o)=>{res.writeHead(c,{'Content-Type':'application/json'});res.end(JSON.stringify(o))};
 if(req.url==='/api/status')return send(200,{ai:!!provider(),provider:provider()});
 if(req.url==='/api/ai'&&req.method==='POST'){
  if(!provider())return send(503,{error:'no key'});
  let b='';for await(const c of req)b+=c;
  try{send(200,{text:await ask(JSON.parse(b))})}catch(e){send(502,{error:String(e)})}return}
 fs.readFile(path.join(__dirname,'index.html'),(e,d)=>{res.writeHead(e?500:200,{'Content-Type':'text/html'});res.end(d)});
}).listen(PORT,()=>console.log(`PathForge on http://localhost:${PORT} (AI: ${provider()||'OFF - set GEMINI_API_KEY or ANTHROPIC_API_KEY'})`));
