(() => {
"use strict";
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
const HOSTS = [
 ["Dread Host","An uncompromising force of annihilation, deployed where overwhelming violence is required."],
 ["Shadowkeepers","Wardens of the Dark Cells, charged with containing the Imperium's most terrible secrets."],
 ["Solar Watch","Vigilant guardians who range far from Terra to defend the Emperor's wider domains."],
 ["Aquilan Shield","Protectors assigned to individuals whose survival may shape the Imperium's future."],
 ["Emissaries Imperatus","Bearers of the Emperor's will, carrying His authority across the stars."],
 ["Emperor's Chosen","An elite designation associated with the most exceptional of the Ten Thousand."]
];
const RANKS=["Custodian Guard","Sentinel Guard","Allarus Custodian","Vexilus Praetor","Custodian Warder","Aquilon Terminator","Shield-Captain"];
const FIRST=["Acastian","Valerian","Achallor","Trajann","Amon","Constantin","Magnar","Aurellian","Caecaltus","Hectoran","Mithridan","Ra Endymion","Tiberian","Narathec","Gathalamor","Thaleus","Orpheon","Decian","Solomon","Aquila","Castor","Mordian","Luceran","Asterion"];
const LAST=["Kastor","Vardian","Thrice-Bound","Aurum","Helios","Drakon","Vigilant","Mordane","Valdor","Castrum","Pyraeus","Throneward","Aurelian","Dominatus","Imperius","Caldoran","Ferrum","Invictus","Sable","Tarragon","Vindex","Cineris","Praetor"];
const TITLES=["The Unyielding","Throne's Vigil","Oathkeeper","The Gilded Spear","Last Sentinel","Bearer of Dawn","The Redoubt","Palace-Bound","The Silent Verdict","Shield of Terra"];
const BIOS=["Sworn to the innermost defense of the Imperial Palace, this warrior has devoted every waking moment to the unbroken vigilance demanded by the Throne.","A master of measured aggression and exacting discipline, this Custodian carries the weight of ten thousand years of duty without faltering.","Forged for the defense of mankind's immortal sovereign, this guardian serves with absolute precision and unshakable resolve.","A veteran of distant campaigns, this warrior has returned to the Sol System bearing an oath renewed in fire and blood."];
const $raw="https://raw.githubusercontent.com/mdimrankhanalpha/Adeptus-Custodes/main/";
const state={view:"home",next:1,loaded:0,batch:24,loading:false,posts:[],lastScroll:0,scrolls:{},searchTimer:null};
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function pick(a,n,offset=0){return a[(n+offset)%a.length]}
function profile(id){
 const h=hash(id),n=Number(BigInt(id)%BigInt(2147483647));
 const host=pick(HOSTS,n,Math.floor(h%6));
 const rank=pick(RANKS,n,Math.floor(h/7%7));
 const name=pick(FIRST,n,Math.floor(h/11%FIRST.length))+" "+pick(LAST,n,Math.floor(h/13%LAST.length));
 return {id,name,rank,host:host[0],designation:pick(TITLES,n,Math.floor(h/17%TITLES.length)),bio:pick(BIOS,n,Math.floor(h/19%BIOS.length)),h};
}
function svgPortrait(p){
 const h=p.h, gold=["#e6b84e","#d39a31","#f1cc72","#a87528"][h%4],red=["#7b0d19","#b51d29","#4c0710","#9e2630"][h%4];
 const plume=h%3===0,wing=h%2===0,axe=h%4===0,crest=h%5===0;
 const id="g"+p.id.replace(/\D/g,"").slice(-8);
 return `<svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Procedural Custodian portrait">
 <defs><linearGradient id="${id}g" x2="1" y2="1"><stop stop-color="#fff0b4"/><stop offset=".25" stop-color="${gold}"/><stop offset=".62" stop-color="#573711"/><stop offset="1" stop-color="#170e0b"/></linearGradient>
 <linearGradient id="${id}r" x2="0" y2="1"><stop stop-color="#ef4b4d"/><stop offset="1" stop-color="${red}"/></linearGradient>
 <radialGradient id="${id}bg"><stop stop-color="#5a1716"/><stop offset=".65" stop-color="#21090d"/><stop offset="1" stop-color="#080708"/></radialGradient>
 <filter id="${id}gl"><feGaussianBlur stdDeviation="5"/></filter></defs>
 <rect width="240" height="300" fill="url(#${id}bg)"/><circle cx="120" cy="100" r="88" fill="none" stroke="#b77c2c" opacity=".3" stroke-width="2"/><circle cx="120" cy="100" r="72" fill="none" stroke="#e4b755" opacity=".15" stroke-dasharray="3 7"/>
 <path d="M0 245L45 150 65 300H0M240 245L195 150 175 300H240" fill="#120b0a" stroke="#8d6227" opacity=".8"/>
 ${wing?`<path d="M110 140Q45 60 15 125Q65 112 90 168M130 140Q195 60 225 125Q175 112 150 168" fill="url(#${id}g)" stroke="#f1ca70" stroke-width="2"/>`:""}
 ${plume?`<path d="M119 63Q64 15 90 0Q106 25 119 43Q130 4 153 7Q148 36 132 66" fill="url(#${id}r)" stroke="#ef9b53" stroke-width="2"/>`:crest?`<path d="M120 64L93 13 112 25 123 0 137 29 158 12 138 69" fill="url(#${id}g)"/>`:""}
 <path d="M44 300Q43 218 73 178L97 160H143L167 178Q197 218 196 300Z" fill="url(#${id}g)" stroke="#f1cb78" stroke-width="3"/>
 <path d="M69 205L120 177 171 205 159 280H81Z" fill="#4a2c12" stroke="#f1cb78" stroke-width="3"/>
 <path d="M91 202L120 190 149 202 140 252 120 264 100 252Z" fill="url(#${id}g)" stroke="#f8d88c" stroke-width="2"/>
 <path d="M120 196L132 215 120 234 108 215Z" fill="#7c0c18" stroke="#ffd477" stroke-width="2"/>
 <path d="M55 185L25 207 41 268 81 245 90 205ZM185 185L215 207 199 268 159 245 150 205Z" fill="url(#${id}g)" stroke="#e7b957" stroke-width="4"/>
 <path d="M80 106Q80 64 120 61Q160 64 160 106L151 160 120 180 89 160Z" fill="url(#${id}g)" stroke="#ffe19a" stroke-width="3"/>
 <path d="M85 113L120 96 155 113 150 154 120 169 90 154Z" fill="#26170f" stroke="#9a6929" stroke-width="3"/>
 <path d="M91 120L115 116 112 128 91 132ZM149 120L125 116 128 128 149 132Z" fill="#e21c2d" filter="url(#${id}gl)" opacity=".7"/>
 <path d="M91 120L115 116 112 128 91 132ZM149 120L125 116 128 128 149 132Z" fill="#ff554b"/>
 <path d="M120 128L109 149 120 154 131 149Z" fill="#100b0a" stroke="#e6b84e" stroke-width="2"/>
 <path d="M100 91L120 76 140 91" fill="none" stroke="#fff0b8" stroke-width="3"/>
 ${axe?`<path d="M207 75L218 70 225 228 214 233Z" fill="#b6a078" stroke="#f3d28b" stroke-width="2"/><path d="M206 76Q165 57 177 30Q215 28 224 71Z" fill="url(#${id}g)" stroke="#ffd477" stroke-width="3"/>`:`<path d="M205 95L214 88 220 285 211 292Z" fill="url(#${id}g)" stroke="#ffd477" stroke-width="2"/>`}
 <path d="M74 225L120 238 166 225M83 263L120 276 157 263" stroke="#f8d98d" stroke-width="2" fill="none"/>
 <circle cx="120" cy="216" r="9" fill="#8f0d19" stroke="#f2c76a" stroke-width="3"/>
 <path d="M20 290H220" stroke="#d5a13b" opacity=".5"/><text x="120" y="292" text-anchor="middle" fill="#f1cb78" font-size="7" letter-spacing="2">CUSTODES // ${p.id.slice(-6)}</text>
 </svg>`;
}
function card(p){const el=document.createElement("article");el.className="profile-card";el.dataset.id=p.id;el.innerHTML=`<div class="profile-art">${svgPortrait(p)}</div><div class="profile-info"><span class="profile-id">PERSONNEL ID // ${p.id}</span><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.rank)} · ${escapeHtml(p.designation)}</p><p class="profile-host">${escapeHtml(p.host)}</p><span class="profile-open">OPEN DOSSIER ↗</span></div>`;el.addEventListener("click",()=>openDetail(p.id));return el}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function initBatch(count=24){const feed=$("#profileFeed"),frag=document.createDocumentFragment();for(let i=0;i<count;i++){const id=String(state.next++);frag.append(card(profile(id)));state.loaded++}feed.append(frag);$("#generatedCount").textContent=state.loaded.toLocaleString();state.loading=false}
function addBatch(){if(state.loading||state.view!=="infinite")return;state.loading=true;requestAnimationFrame(()=>initBatch(state.batch))}
function switchView(name,updateHistory=true){if(updateHistory)state.scrolls[state.view]=window.scrollY;state.view=name;$$(".view").forEach(v=>v.classList.remove("active"));$("#"+({home:"homeView",infinite:"infiniteView",detail:"detailView"}[name])).classList.add("active");if(updateHistory)history.pushState({view:name}, "",name==="home"?"#home":name==="infinite"?"#infinite":"#profile");window.scrollTo({top:0,behavior:"instant"});if(name==="infinite"&&!state.loaded)initBatch(300)}
function openDetail(id){const p=profile(id);$("#detailContent").innerHTML=`<div class="detail-hero"><div class="detail-art">${svgPortrait(p)}</div><div class="detail-content"><div class="eyebrow">IMPERIAL PERSONNEL RECORD // VERIFIED ID ${p.id}</div><h1>${escapeHtml(p.name)}</h1><div class="hero-sub">${escapeHtml(p.designation)}</div><p>${escapeHtml(p.bio)}</p><div class="detail-facts"><div><small>PROFILE ID</small><b>${p.id}</b></div><div><small>RANK</small><b>${escapeHtml(p.rank)}</b></div><div><small>SHIELD HOST</small><b>${escapeHtml(p.host)}</b></div><div><small>ALLEGIANCE</small><b>The Emperor</b></div><div><small>STATUS</small><b>Active · Terra</b></div><div><small>CLASSIFICATION</small><b>Custodian Guard</b></div></div></div></div><div class="detail-section"><h2>Service Biography</h2><p>${escapeHtml(p.bio)} ${escapeHtml(p.name)} has been entrusted with a duty that admits no compromise. This generated archive entry is a fictional personnel record, not an official canon character.</p></div><div class="detail-section"><h2>Service Distinctions</h2><p>• Vigil of the Inner Sanctum<br>• Oath of the Golden Throne<br>• Shield Host deployment commendation</p><span class="record-tag">CUSTOM GENERATED PROFILE — NON-CANON</span></div><div class="detail-section"><h2>Activity Records</h2><p>Archive entry established. No independently sourced activity records are attached to this generated identity.</p></div>`;
 switchView("detail");
}
function searchProfiles(q){const box=$("#searchResults");box.innerHTML="";if(!q.trim()){box.classList.remove("visible");return}const s=q.trim();let found=[];
 if(/^\d+$/.test(s)){const id=s.replace(/^0+(?=\d)/,"");if(id!=="0")found=[profile(id)]}
 else{const low=s.toLowerCase();for(let i=1;i<=state.loaded&&found.length<18;i++){const p=profile(String(i));if([p.name,p.rank,p.host,p.designation,p.bio].some(x=>x.toLowerCase().includes(low)))found.push(p)}}
 box.classList.add("visible");const h=document.createElement("h3");h.textContent=found.length?`ARCHIVE MATCHES // ${found.length}`:"NO MATCHES IN CURRENT INDEX";box.append(h);if(found.length){const list=document.createElement("div");list.className="search-result-list";found.forEach(p=>list.append(card(p)));box.append(list)}else{const p=document.createElement("p");p.textContent="Try an exact positive numerical ID, Custodian name, rank or Shield Host.";p.style.color="#b6a58a";p.style.fontSize="11px";box.append(p)}}
function renderHosts(){const el=$("#shieldHosts");HOSTS.forEach((h,i)=>{const d=document.createElement("article");d.className="host-card";d.innerHTML=`<span class="host-mark">${["✦","◈","☼","⬡","✧","⚔"][i]}</span><b>${h[0]}</b><p>${h[1]}</p>`;el.append(d)})}
function parsePosts(raw){const text=raw.replace(/\r\n/g,"\n");const pieces=text.split(/^\s*\$\s*$/m);return pieces.map(x=>x.trim()).filter(Boolean)}
function safeUrl(u){try{const x=new URL(u);return ["http:","https:"].includes(x.protocol)?x:null}catch{return null}}
function renderPost(text,index){const el=document.createElement("article");el.className="post-card";const meta=document.createElement("div");meta.className="post-meta";meta.textContent=`IMPERIAL TRANSMISSION // ${String(index+1).padStart(3,"0")}`;el.append(meta);const body=document.createElement("p");body.textContent=text;el.append(body);
 const urls=[...text.matchAll(/https?:\/\/[^\s<>"']+/g)].map(m=>m[0].replace(/[),.;!?]+$/,""));const links=document.createElement("div");links.className="post-links";
 urls.forEach(u=>{const parsed=safeUrl(u);if(!parsed)return;let target=u;if(parsed.hostname==="github.com"){const m=parsed.pathname.match(/^\/([^/]+)\/([^/]+)\/blob\/([^/]+)\/(.+)$/);if(m)target=`https://raw.githubusercontent.com/${m[1]}/${m[2]}/${m[3]}/${m[4]}`}
 const a=document.createElement("a");a.href=target;a.target="_blank";a.rel="noopener noreferrer";a.textContent=parsed.hostname+(target!==u?" · RAW FILE":" ↗");links.append(a);
 if(/\.(png|jpe?g|gif|webp)(\?.*)?$/i.test(u)){const img=document.createElement("img");img.loading="lazy";img.src=u;img.alt="Attached media";img.className="post-media";img.onerror=()=>img.remove();el.append(img)}
 else if(/\.(mp4|webm|ogg)(\?.*)?$/i.test(u)){const v=document.createElement("video");v.controls=true;v.preload="none";v.src=u;v.className="post-media";el.append(v)}
 else if(/\.(mp3|wav|m4a|ogg)(\?.*)?$/i.test(u)){const a2=document.createElement("audio");a2.controls=true;a2.preload="none";a2.src=u;a2.className="post-media";el.append(a2)}
 });if(links.childNodes.length)el.append(links);return el}
async function loadPosts(){const status=$("#postStatus"),feed=$("#postFeed");status.textContent="SYNCING POST.TXT…";try{const res=await fetch($raw+"Post.txt?"+Date.now(),{cache:"no-store"});if(!res.ok)throw Error("HTTP "+res.status);const txt=await res.text();const posts=parsePosts(txt);if(!posts.length)throw Error("No delimited posts found");state.posts=posts;feed.replaceChildren(...posts.map(renderPost));status.textContent=`ARCHIVE ONLINE · ${posts.length} TRANSMISSIONS`;$("#lastUpdated").textContent="UPDATED "+new Date().toLocaleString()}catch(e){if(!state.posts.length){const fallback=["The Emperor protects. The Golden Legion endures. No shadow shall pass.","This is the local archive fallback. Add transmissions to Post.txt using $ delimiters to publish them here."];feed.replaceChildren(...fallback.map(renderPost))}status.textContent="REMOTE ARCHIVE UNAVAILABLE · SHOWING PRESERVED RECORDS";$("#lastUpdated").textContent="CHECK REPOSITORY Post.txt"}}
function setup(){renderHosts();loadPosts();setInterval(loadPosts,60000);$("#refreshPosts").addEventListener("click",loadPosts);$("#infiniteBtn").addEventListener("click",()=>switchView("infinite"));$("#backHome").addEventListener("click",()=>switchView("home"));$("#detailBack").addEventListener("click",()=>history.back());$("#scrollPosts").addEventListener("click",()=>$("#activity").scrollIntoView({behavior:"smooth"}));$("#searchForm").addEventListener("submit",e=>{e.preventDefault();searchProfiles($("#profileSearch").value)});$("#profileSearch").addEventListener("input",()=>{clearTimeout(state.searchTimer);state.searchTimer=setTimeout(()=>searchProfiles($("#profileSearch").value),220)});
 const sentinel=$("#sentinel");if("IntersectionObserver"in window){const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))addBatch()},{rootMargin:"900px"});io.observe(sentinel)}else{window.addEventListener("scroll",()=>{if(state.view==="infinite"&&window.innerHeight+window.scrollY>document.body.offsetHeight-1000)addBatch()},{passive:true})}
 window.addEventListener("popstate",e=>{const v=e.state?.view||"home";switchView(v,false);requestAnimationFrame(()=>window.scrollTo({top:state.scrolls[v]||0,behavior:"instant"}))});$("#intro").classList.add("done");setTimeout(()=>$("#intro").remove(),500);
}
setup();
})();