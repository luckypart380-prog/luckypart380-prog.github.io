"use strict";
const FALLBACK = {
  videos: [
    {title:"Video 01",description:"මේ වීඩියෝ එකේ විස්තරය මෙතනට දාන්න.",videoUrl:"",thumbnailUrl:""},
    {title:"Video 02",description:"දෙවැනි වීඩියෝ එකේ විස්තරය මෙතනට දාන්න.",videoUrl:"",thumbnailUrl:""}
  ],
  contacts:{whatsapp:"",youtube:"",telegram:"",facebookGroup:""},
  appDownload:""
};
function safeUrl(u){ try{ const x=new URL(u); return x.protocol==="https:"?x.href:""; }catch(e){ return ""; } }
function embedUrl(u){
  const url=safeUrl(u); if(!url) return "";
  const x=new URL(url);
  if(x.hostname==="youtu.be") return "https://www.youtube.com/embed/"+encodeURIComponent(x.pathname.slice(1))+"?autoplay=1&rel=0";
  if(x.hostname.endsWith("youtube.com")){
    if(x.pathname==="/watch"&&x.searchParams.get("v")) return "https://www.youtube.com/embed/"+encodeURIComponent(x.searchParams.get("v"))+"?autoplay=1&rel=0";
    if(x.pathname.startsWith("/embed/")) return url;
    if(x.pathname.startsWith("/shorts/")) return "https://www.youtube.com/embed/"+encodeURIComponent(x.pathname.split("/")[2])+"?autoplay=1&rel=0";
  }
  return url;
}
function el(tag,cls,text){ const e=document.createElement(tag); if(cls)e.className=cls; if(text!=null)e.textContent=text; return e; }
function openVideo(video){
  const modal=document.getElementById("modal"), box=document.getElementById("modalBox");
  box.querySelectorAll("iframe,video,.notice").forEach(n=>n.remove());
  const src=embedUrl(video.videoUrl||"");
  if(!src){ box.appendChild(el("div","notice","වීඩියෝ link එක තවම දාලා නැහැ.")); }
  else if(/\.mp4($|\?)/i.test(src)){ const v=document.createElement("video"); v.src=src; v.controls=true; v.autoplay=true; box.appendChild(v); }
  else{ const f=document.createElement("iframe"); f.src=src; f.title=video.title||"Video"; f.allow="autoplay; fullscreen; picture-in-picture"; f.allowFullscreen=true; f.referrerPolicy="strict-origin-when-cross-origin"; box.appendChild(f); }
  modal.classList.add("open");
}
function closeVideo(){ const m=document.getElementById("modal"); m.classList.remove("open"); document.getElementById("modalBox").querySelectorAll("iframe,video").forEach(n=>n.remove()); }
function render(cfg){
  const wrap=document.getElementById("videos"); wrap.textContent="";
  (cfg.videos||[]).slice(0,2).forEach((video,i)=>{
    const card=el("section","card");
    card.appendChild(el("h3",null,"🎥 "+(video.title||("Video 0"+(i+1)))));
    const thumb=el("button","thumb"); thumb.type="button"; thumb.setAttribute("aria-label",(video.title||"Video")+" බලන්න");
    const t=safeUrl(video.thumbnailUrl||"");
    if(t){ const img=document.createElement("img"); img.src=t; img.alt=video.title||""; img.loading="lazy"; thumb.appendChild(img); }
    thumb.appendChild(el("span","play","▶"));
    thumb.addEventListener("click",()=>openVideo(video));
    card.appendChild(thumb);
    card.appendChild(el("p","watch","▶ Click thumbnail to watch"));
    card.appendChild(el("div","desc",video.description||""));
    wrap.appendChild(card);
  });
  const dl=document.getElementById("download"), dlUrl=safeUrl(cfg.appDownload||"");
  if(dlUrl){ dl.href=dlUrl; dl.classList.remove("disabled"); } else { dl.removeAttribute("href"); dl.classList.add("disabled"); }
  const map={whatsapp:"btnWhatsapp",youtube:"btnYoutube",telegram:"btnTelegram",facebookGroup:"btnFacebook"};
  Object.keys(map).forEach(k=>{ const a=document.getElementById(map[k]); const u=safeUrl((cfg.contacts||{})[k]||""); if(u){a.href=u;a.classList.remove("disabled");}else{a.removeAttribute("href");a.classList.add("disabled");} });
}
async function load(){
  try{
    const r=await fetch("config.json?v="+Date.now(),{cache:"no-store"});
    if(!r.ok) throw new Error(r.status);
    render(await r.json());
  }catch(e){ render(FALLBACK); }
}
function snow(){
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c=document.getElementById("snow"); if(!c) return;
  const ctx=c.getContext("2d"); let w,h,flakes=[];
  function resize(){ w=c.width=innerWidth; h=c.height=innerHeight;
    const n=Math.min(90,Math.max(45,Math.floor(w/14)));
    flakes=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,r:1+Math.random()*3,s:.4+Math.random()*1.1,p:Math.random()*Math.PI*2}));
  }
  resize(); addEventListener("resize",resize);
  (function tick(){
    if(!document.hidden){
      ctx.clearRect(0,0,w,h); ctx.fillStyle="rgba(255,255,255,.9)";
      flakes.forEach(f=>{ f.y+=f.s; f.p+=.01; f.x+=Math.sin(f.p)*.5; if(f.y>h+5){f.y=-5;f.x=Math.random()*w;}
        ctx.globalAlpha=.35+((f.r-1)/3)*.6; ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,Math.PI*2); ctx.fill(); });
      ctx.globalAlpha=1;
    }
    requestAnimationFrame(tick);
  })();
}
document.addEventListener("DOMContentLoaded",()=>{
  load(); snow();
  document.getElementById("closeModal").addEventListener("click",closeVideo);
  document.getElementById("modal").addEventListener("click",e=>{ if(e.target.id==="modal") closeVideo(); });
});
