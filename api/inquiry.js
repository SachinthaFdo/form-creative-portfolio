module.exports = async function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  const configured=Boolean(process.env.RESEND_API_KEY&&process.env.FORM_FROM_EMAIL&&process.env.FORM_TO_EMAIL);
  if(req.method==='GET')return res.status(200).json({configured,analytics:process.env.FORM_ANALYTICS_ENABLED==='true'});
  if(req.method!=='POST'){res.setHeader('Allow','GET, POST');return res.status(405).json({error:'Method not allowed'});}
  if(!configured)return res.status(503).json({error:'Online inquiry delivery is not configured.'});
  const origin=req.headers.origin;const host=req.headers.host;if(!origin||origin!=='https://'+host)return res.status(403).json({error:'Invalid request origin.'});
  if(!String(req.headers['content-type']||'').includes('application/json'))return res.status(415).json({error:'Expected JSON.'});
  let b=req.body;try{if(typeof b==='string')b=JSON.parse(b);}catch{return res.status(400).json({error:'Invalid inquiry.'});}
  if(!b||typeof b!=='object'||Array.isArray(b)||JSON.stringify(b).length>10000||b.WebsiteCheck)return res.status(400).json({error:'Invalid inquiry.'});
  const fields={Service:100,Description:3000,Website:500,Budget:100,Timeline:100,Name:120,Email:254,Company:160};const clean={};for(const [k,max] of Object.entries(fields)){const v=b[k]??'';if(typeof v!=='string'||v.length>max)return res.status(400).json({error:'Invalid field: '+k});clean[k]=v.trim();}
  if(!clean.Service||!clean.Description||!clean.Name||!/^\S+@[^\s@]+\.[^\s@]+$/.test(clean.Email)||/[\r\n]/.test(clean.Email))return res.status(400).json({error:'Please provide a valid name, email, service and project description.'});
  try{const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.FORM_FROM_EMAIL,to:[process.env.FORM_TO_EMAIL],reply_to:clean.Email,subject:'FORM website project inquiry',text:Object.entries(clean).map(([k,v])=>k+': '+v).join('\n\n')})});if(!r.ok)return res.status(502).json({error:'Email delivery failed.'});return res.status(200).json({sent:true});}catch{return res.status(502).json({error:'Email delivery unavailable.'});}
};
