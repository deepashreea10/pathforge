const {provider}=require('./_llm');
module.exports=(req,res)=>res.status(200).json({ai:!!provider(),provider:provider()});
