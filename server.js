const express=require("express");
const cors=require("cors");
const app=express();
const PORT=process.env.PORT||3000;
const API_KEY="key_a2149bf76d96f785ad85b8daa2de";
const AGENT_ID="agent_7b3fdf5f2d00c955a0be2a4541";
app.use(cors());app.use(express.json());app.use(express.static("public"));
app.post("/create-call",async(req,res)=>{
  try{
    const r=await fetch("https://api.retellai.com/v2/create-web-call",{method:"POST",headers:{"Authorization":"Bearer "+API_KEY,"Content-Type":"application/json"},body:JSON.stringify({agent_id:AGENT_ID})});
    const d=await r.json();
    if(!r.ok)return res.status(r.status).json({error:d?.message||"Error"});
    console.log("Call created:",d.call_id);
    res.json(d);
  }catch(e){res.status(500).json({error:e.message});}
});
app.listen(PORT,()=>console.log("Running at http://localhost:"+PORT));
