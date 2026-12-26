
"use strict";
const $=s=>document.querySelector(s);
function money(v){v=+v||0;if(v>=1e6)return"$"+(v/1e6).toFixed(2)+"M";if(v>=1e3)return"$"+(v/1e3).toFixed(1)+"K";return"$"+v.toFixed(0)}
async function dossier(){
 const el=$("#liveSignals"); if(!el)return;
 try{
  let d=null; const cache=JSON.parse(localStorage.getItem("noir_feed")||"null");
  if(cache&&Date.now()-cache.at<3*3600*1000)d=cache.d;
  if(!d){const r=await fetch("https://agentmarket-api.houseartbase.workers.dev/api/discover");d=await r.json();
   localStorage.setItem("noir_feed",JSON.stringify({at:Date.now(),d:{pools:(d.pools||[]).slice(0,900),count:d.count,updatedAt:d.updatedAt}}));}
  const pools=d.pools||[]; if(!pools.length)throw 0;
  const tick={}; pools.forEach(p=>{const t=(p.ticker||"").toUpperCase();if(t)tick[t]=(tick[t]||0)+1});
  const clones=Object.entries(tick).filter(([,n])=>n>2).sort((a,b)=>b[1]-a[1])[0]||["NONE",0];
  const thin=pools.filter(p=>(+p.volume24h||0)>5000&&(+p.liquidity||0)<3000).length;
  const vol=pools.reduce((a,p)=>a+(+p.volume24h||0),0);
  const top=[...pools].sort((a,b)=>(+b.volume24h||0)-(+a.volume24h||0))[0];
  $("#statPools").textContent=(d.count||pools.length).toLocaleString();
  $("#statVol").textContent=money(vol);
  $("#statClone").textContent=clones[1]+"x $"+clones[0];
  $("#sigClone").textContent=clones[1]+" launches share ticker $"+clones[0]+" inside current Ink snapshot. Verify contract address before any trade.";
  $("#sigThin").textContent=thin+" pools show volume beyond $5K with liquidity under $3K. Headline volume can hide a narrow exit.";
  $("#sigTop").textContent="Highest 24h volume now reads "+money(top.volume24h)+" on $"+(top.ticker||"?")+". Attention is concentrated, not evenly spread.";
  $("#liveStamp").textContent="DEMO DOSSIER · REAL INK SNAPSHOT · CACHED 3 HOURS";
 }catch(e){$("#liveStamp").textContent="DEMO DOSSIER · FEED RESTING · RETRY SOON"}
}
document.addEventListener("DOMContentLoaded",()=>{
 const btn=$("#declassify"),memo=$("#memo");
 if(btn)btn.addEventListener("click",()=>{
  memo.classList.add("open");btn.textContent="DOSSIER DECLASSIFIED";
  const today=new Date().toISOString().slice(0,10);
  let s=JSON.parse(localStorage.getItem("noir_stamps")||"[]");
  if(!s.includes(today)){s.push(today);localStorage.setItem("noir_stamps",JSON.stringify(s))}
  const c=$("#stampCount"); if(c)c.textContent=s.length;
 });
 const c=$("#stampCount"); if(c)c.textContent=JSON.parse(localStorage.getItem("noir_stamps")||"[]").length;
 dossier();
});
