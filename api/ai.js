const {ask,provider}=require('./_llm');
module.exports=async(req,res)=>{
 if(req.method!=='POST')return res.status(405).json({error:'POST only'});
 if(!provider())return res.status(503).json({error:'no key'});
 try{res.status(200).json({text:await ask(req.body||{})})}catch(e){res.status(502).json({error:String(e)})}
};
