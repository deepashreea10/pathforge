module.exports=(req,res)=>res.status(200).json({ai:!!process.env.ANTHROPIC_API_KEY});
