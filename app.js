const ME={name:"V SS Karthik",bio:"Low-level logic, high-level curiosity.",
about:"B.Tech Computer Science student (AI/ML) at VIT-AP University. I build the parts of software most people never look at: write-ahead logs, skip lists, wire protocols, and models that can explain their own failures.",
focus:["Database internals","Systems design","ML interpretability"],
links:[["GitHub","https://github.com/Hogwarts-coder10"],["LinkedIn","https://www.linkedin.com/in/vsskarthik/"],["LeetCode","https://leetcode.com/TheAncientCoder7079"],["Email","mailto:vsskartheek@gmail.com"]]};
const P=[
{id:"kedis-python",name:"kedis-python",tags:["python","systems"],short:"A Redis-inspired in-memory store built from scratch.",repo:"https://github.com/Hogwarts-coder10/kedis-python",
 desc:"An in-memory data store built to explore system design, concurrency and real-world backend architecture.",
 pts:["KESP, a custom binary wire protocol","asyncio networking","Master-replica replication","Optimistic-locking transactions with WATCH and UNWATCH","Storage layer moving onto CDSA through a CPython extension"]},
{id:"cdsa",name:"CDSA",tags:["c","systems"],short:"A zero-dependency, memory-safe data structures library in C.",repo:"https://github.com/Hogwarts-coder10/CDSA",
 desc:"The foundation the rest of my systems work sits on.",
 pts:["Vector, HashMap, SkipList, ART, RingBuffer and more","Zero dependencies, memory-safe design","Powers a CPython extension for kedis-python"]},
{id:"anchor-med",name:"Anchor-Med",tags:["python","systems","electron"],short:"Offline-first medical inventory on a custom B-Tree engine.",repo:"https://github.com/Hogwarts-coder10/Anchor-Med",
 desc:"An offline-first, P2P medical inventory system with its own storage engine.",
 pts:["Custom Python B-Tree engine","WAL-based crash recovery","Electron and React frontend"]},
{id:"glassbox-ml",name:"GlassBox-ML",tags:["python","ml"],short:"A NumPy-only ML library that shows why a model behaves as it does.",repo:"https://github.com/Hogwarts-coder10/GlassBox-ML",
 desc:"Core algorithms implemented from scratch, with emphasis on intuition, failure modes and learning theory. Published on PyPI as glassboxml.",
 pts:["Loss history, gradients and assumption checks","Failure modes and generalization estimates","Basis of a paper in progress for Scientific Reports"]},
{id:"glassbox-dl",name:"GlassBoxDL",tags:["python","ml"],short:"Model-agnostic interpretability for deep learning.",repo:"https://github.com/Hogwarts-coder10/GlassBox-DL",
 desc:"Extends GlassBox-ML's philosophy to neural networks, built from scratch on NumPy for transparency and experimentation.",
 pts:["Saliency maps","Grad-CAM","Activation probing"]}];
const $=s=>document.querySelector(s),list=$("#projects"),detail=$("#detail"),split=$("#split");
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const tags=t=>`<ul class="tags">${t.map(x=>`<li class="tag">${esc(x)}</li>`).join("")}</ul>`;
list.innerHTML=P.map((p,i)=>`<li><a class="row" href="#${p.id}" data-id="${p.id}"><span class="rank">${i+1}</span><h2>${esc(p.name)}</h2><p>${esc(p.short)}</p>${tags(p.tags)}</a></li>`).join("");
const linkBox=ls=>`<div class="links">${ls.map(([n,u])=>`<a href="${esc(u)}"${u.startsWith("http")?' target="_blank" rel="noopener"':""}><span>${esc(n)}</span><span aria-hidden="true">↗</span></a>`).join("")}</div>`;
function render(){
 const id=location.hash.slice(1),p=P.find(x=>x.id===id);
 document.querySelectorAll(".row").forEach(r=>r.setAttribute("aria-current",r.dataset.id===id));
 split.classList.toggle("open",!!p||id==="about");
 const back='<button class="back" onclick="location.hash=\'\'">Back to projects</button>';
 if(p){document.title=p.name+" — Karthik";detail.innerHTML=`${back}<h1>${esc(p.name)}</h1>${tags(p.tags)}<p class="lede" style="margin-top:1.25rem">${esc(p.desc)}</p><h3>What it does</h3><ul class="pts">${p.pts.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${linkBox([["View repository",p.repo]])}`;}
 else{document.title="Karthik — Systems & ML";detail.innerHTML=`<h1>${esc(ME.name)}</h1><p class="lede">${esc(ME.bio)}</p><p class="lede">${esc(ME.about)}</p><h3>Focus</h3><ul class="pts">${ME.focus.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><h3>Find me</h3>${linkBox(ME.links)}`;
  if(window.matchMedia("(max-width:760px)").matches)split.classList.remove("open");}
 if(p)detail.scrollTop=0;
}
addEventListener("hashchange",render);render();
document.querySelectorAll("[data-home]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();history.pushState("",document.title,location.pathname);render();}));
const tb=$("#theme"),root=document.documentElement;
function setTheme(t){root.dataset.theme=t;tb.textContent=t==="dark"?"Alabaster":"Ink";try{localStorage.setItem("theme",t)}catch(e){}}
let saved=null;try{saved=localStorage.getItem("theme")}catch(e){}
setTheme(saved||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"));
tb.addEventListener("click",()=>setTheme(root.dataset.theme==="dark"?"light":"dark"));
