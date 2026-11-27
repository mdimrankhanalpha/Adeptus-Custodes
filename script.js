'use strict';
const RAW='https://raw.githubusercontent.com/mdimrankhanalpha/Adeptus-Custodes/main/';
const IMG=RAW+'file_00000000813c821196916ea95925187e.png',PURL=RAW+'Post.txt';
const $=s=>document.querySelector(s);
const h=(t,a={},...k)=>{const e=document.createElement(t);for(const x in a)x==='class'?e.className=a[x]:x==='text'?e.textContent=a[x]:e.setAttribute(x,a[x]);k.flat().forEach(c=>c!=null&&e.append(c));return e};
/* ---------- deterministic generation (string/BigInt safe) ---------- */
const norm=s=>BigInt(s).toString();
const rng=id=>{let x=2166136261;for(const c of id){x^=c.charCodeAt(0);x=Math.imul(x,16777619)}let s=x>>>0;const f=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};f();f();return f};
const A='Valdric Auriel Theron Caelus Marek Ixion Septimus Orsius Lucan Varro Tiberion Aquillus Dorian Hadrian Cassian Magnus Octavian Severin Kaeso Corvin Lysander Maximar Valerian Decimus Aurelian Praxus Soren Justinian Ravik Evander Castor'.split(' ');
const B='Aurelius Valen Thracius Dravon Ostrava Karthos Solarion Maldrake Iovan Castellan Brazen Ulthar Veyra Kassandros Hollis Ferrox Anhelm Vorthane'.split(' ');
const E='Unbroken|Ever-Watchful|Gilded|Oathbound|Sunward|Unyielding|Silent|Vigilant|Last-Gate|Thrice-Sworn'.split('|');
const RK=['Custodian Guard','Vexilarius','Vertus Praetor','Allarus Terminator','Venatari Hunter','Shield-Captain','Warden of the Gate','Tribune of the Throne'];
const HOSTS=['Dread Host','Shadowkeepers','Solar Watch','Aquilan Shield','Emissaries Imperatus',"Emperor's Chosen"];
const DU=['guards the sealed vaults beneath','patrols the Eternity Gate of','stands vigil over the Throne Room of','hunts hidden heresy within','escorts Imperial envoys through','watches the Sanctum of'];
const PL=['the Inner Palace','the Lion\'s Gate','the Golden Throne','the Hegemony Corridors','the Anathemata','the Dungeons of Terra'];
const OA=['His oath has not been broken in ten thousand years.','He speaks only when the Emperor commands it.','His spear has never left his hand.','He has never been seen to sleep.','Heretics fall silent at his name.'];
function gen(id){const r=rng(id),P=a=>a[r()*a.length|0],hi=r()*6|0,rk=P(RK),nm=P(A)+' '+P(B)+(r()<.35?' the '+P(E):'');
 const host=HOSTS[hi],bio=`${nm}, ${rk} of the ${host}, ${P(DU)} ${P(PL)}. ${P(OA)}`;
 const des='AC-'+BigInt(id).toString(36).toUpperCase().padStart(4,'0')+'-'+host.split(/\W+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
 const T=['Standing vigil at','Completed a patrol of','Sworn again before','Reported silence from','Inspected the wards of'];
 const posts=[0,1,2].map(()=>`${P(T)} ${P(PL)}. No shadow has passed.`);
 return{id,nm,rk,host,bio,des,posts}}
/* ---------- procedural SVG portrait ---------- */
let U=0;
function portrait(id,sz){const r=rng(id+'p'),P=a=>a[r()*a.length|0],u='p'+U++,hue=P([36,38,40,42,44]),L=P([50,55,60]);
 const g1=`hsl(${hue} 70% ${L+12}%)`,g2=`hsl(${hue} 65% ${L-16}%)`,pl=P(['#9D1020','#c0182b','#7a0c18','#b5121f']);
 const bgc=P([['#5a3a12','#120a05'],['#1b1214','#050405'],['#8a0f1c','#1a0306'],['#0b0a0c','#2a0910'],['#a9782a','#2a1a08'],['#17090c','#050304']]),bg=bgc.i=r()*6|0;
 const bgS=[`<rect x="8" y="40" width="14" height="200" fill="${g2}" opacity=".4"/><rect x="178" y="40" width="14" height="200" fill="${g2}" opacity=".4"/><path d="M20 90q80-90 160 0" fill="none" stroke="${g1}" opacity=".4" stroke-width="3"/>`,
 `<path d="M30 240V80l20-40 20 40v160M130 240V80l20-40 20 40v160" fill="#000" opacity=".5"/>`,`<circle cx="60" cy="60" r="40" fill="#c0182b" opacity=".25"/><path d="M0 200q50-30 100-5t100-10v55H0z" fill="#000" opacity=".5"/>`,
 `<circle cx="100" cy="90" r="70" fill="none" stroke="${g1}" opacity=".35" stroke-width="2"/><circle cx="100" cy="90" r="58" fill="none" stroke="${g2}" opacity=".4" stroke-dasharray="4 5"/>`,`<path d="M0 0h200v30H0zM20 30v210M60 30v210M140 30v210M180 30v210" stroke="${g1}" opacity=".3" stroke-width="5"/>`,`<path d="M0 240L120 0M60 240L180 0M-40 240L80 0" stroke="${g2}" opacity=".25" stroke-width="8"/>`][bg];
 const sw=28+(r()*14|0),hs=r()*4|0,sh=r()*4|0,wp=r()*4|0,rx=sw+14;
 const shp=[`<ellipse cx="${100-rx}" cy="134" rx="22" ry="17"/><ellipse cx="${100+rx}" cy="134" rx="22" ry="17"/>`,`<path d="M${100-rx-20} 150l6-34h32l4 34z"/><path d="M${100+rx+20} 150l-6-34h-32l-4 34z"/>`,`<ellipse cx="${100-rx}" cy="134" rx="20" ry="15"/><ellipse cx="${100+rx}" cy="134" rx="20" ry="15"/><path d="M${100-rx-18} 140l-8 22M${100-rx-8} 146l-4 24M${100+rx+18} 140l8 22M${100+rx+8} 146l4 24" stroke="${g1}" stroke-width="3"/>`,`<rect x="${100-rx-18}" y="116" width="36" height="38" rx="12"/><rect x="${100+rx-18}" y="116" width="36" height="38" rx="12"/>`][sh];
 const hm=['M76 100Q76 52 100 50Q124 52 124 100V108H76Z','M78 104L80 62 100 48 120 62 122 104V110H78Z','M74 106Q72 56 100 52Q128 56 126 106V112H74Z','M80 108L76 70Q100 40 124 70L120 108Z'][hs];
 const slits=[0,1,2,3,4].map(i=>`<path d="M${91+i*4.5} 90v11" stroke="#080708" stroke-width="1.6"/>`).join('');
 const plume=`<path d="M100 40C${70+r()*20|0} ${r()*14|0} ${30+r()*20|0} ${30+r()*30|0} ${34+r()*20|0} ${90+r()*30|0}C${60+r()*10|0} ${70} ${80} ${60} 100 56z" fill="${pl}"/><path d="M100 42C85 30 60 40 52 70" stroke="#e03040" stroke-width="2" fill="none" opacity=".6"/>`;
 const W=[`<path d="M34 238V30" stroke="#222" stroke-width="5"/><path d="M34 6l9 28H25z" fill="${g1}" stroke="${g2}"/>`,`<path d="M26 20h16l-2 96H28z" fill="#b9b3a6" stroke="${g2}"/><rect x="22" y="116" width="24" height="6" fill="${g1}"/><path d="M34 122v116" stroke="#222" stroke-width="5"/>`,`<path d="M34 238V40" stroke="#222" stroke-width="5"/><path d="M34 34q-34-8-28 26q16-8 28-4zM34 34q18 4 20 22q-10-6-20-6z" fill="${g1}" stroke="${g2}"/>`,`<path d="M34 238V50" stroke="#222" stroke-width="5"/><path d="M26 50h16l-3-34h-10z" fill="#e03040"/><rect x="22" y="48" width="24" height="8" fill="${g1}"/>`][wp];
 return`<svg viewBox="0 0 200 240" ${sz?`width="${sz}" `:''}role="img" aria-label="Custodian portrait ${id}"><defs><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bgc[0]}"/><stop offset="1" stop-color="${bgc[1]}"/></linearGradient><linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${g1}"/><stop offset=".5" stop-color="${g2}"/><stop offset="1" stop-color="${g1}"/></linearGradient><radialGradient id="${u}v"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
<rect width="200" height="240" fill="url(#${u}b)"/>${bgS}${plume}
<path d="M${100-sw-22} 240L${100-sw} 120Q100 100 ${100+sw} 120L${100+sw+22} 240Z" fill="#43070E"/>
<path d="M${100-sw} 130Q100 112 ${100+sw} 130L${100+sw-8} 240H${108-sw}Z" fill="url(#${u}g)" stroke="${g2}"/>
<g fill="url(#${u}g)" stroke="#2a1a08" stroke-width="1.5">${shp}</g>
<path d="M100 150l-26-8 8 14-12 6 22 4 8 16 8-16 22-4-12-6 8-14z" fill="${g2}" stroke="${g1}"/><circle cx="100" cy="160" r="4" fill="${pl}"/>
<rect x="88" y="106" width="24" height="16" fill="${g2}"/><path d="${hm}" fill="url(#${u}g)" stroke="#2a1a08" stroke-width="1.5"/>
${hs<2?`<rect x="96" y="34" width="8" height="20" fill="${g1}" stroke="${g2}"/>`:`<path d="M100 34l5 20h-10z" fill="${g1}"/>`}
<rect x="83" y="72" width="34" height="9" fill="#080708"/><circle cx="91" cy="76.5" r="3" fill="#ff2a2a"/><circle cx="109" cy="76.5" r="3" fill="#ff2a2a"/>
<rect x="85" y="84" width="30" height="20" fill="${g2}" opacity=".85"/>${slits}
${W}<circle cx="34" cy="172" r="9" fill="${g1}" stroke="${g2}"/><rect width="200" height="240" fill="url(#${u}v)"/></svg>`}
/* ---------- posts (Post.txt) ---------- */
const parse=t=>[...t.replace(/\r/g,'').matchAll(/^[ \t]*\$([\s\S]*?)\$[ \t]*$/gm)].map(m=>m[1].trim()).filter(Boolean);
const URLRE=/https?:\/\/[^\s<>"']+/g,IMGX=/\.(png|jpe?g|gif|webp|avif|svg)$/i,VIDX=/\.(mp4|webm|ogv|mov)$/i,AUDX=/\.(mp3|wav|ogg|m4a|flac|aac)$/i;
function classify(raw){raw=raw.replace(/[.,;:!?)]+$/,'');let u;try{u=new URL(raw)}catch{return null}if(!/^https?:$/.test(u.protocol))return null;
 let href=u.href,orig=null,host=u.hostname.replace(/^www\./,'');
 if(host==='github.com'&&/^\/[^/]+\/[^/]+\/blob\//.test(u.pathname)){orig=href;href='https://raw.githubusercontent.com'+u.pathname.replace('/blob/','/');host='raw.githubusercontent.com'}
 const p=new URL(href).pathname;
 if(IMGX.test(p))return{k:'img',href,orig};if(VIDX.test(p))return{k:'vid',href,orig};if(AUDX.test(p))return{k:'aud',href,orig};
 if(/(^|\.)youtube\.com$|^youtu\.be$/.test(host)){let id=u.searchParams.get('v')||(host==='youtu.be'?u.pathname.slice(1):(u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)/)||[])[1]);
  if(u.pathname==='/playlist'&&u.searchParams.get('list'))return{k:'yt',href,src:'https://www.youtube-nocookie.com/embed/videoseries?list='+encodeURIComponent(u.searchParams.get('list'))};
  if(id&&/^[\w-]{6,20}$/.test(id))return{k:'yt',href,src:'https://www.youtube-nocookie.com/embed/'+id};return{k:'link',href,label:'YouTube channel/page'}}
 const N={'facebook.com':'Facebook','fb.watch':'Facebook','instagram.com':'Instagram','tiktok.com':'TikTok','x.com':'X','twitter.com':'X','reddit.com':'Reddit','discord.gg':'Discord','discord.com':'Discord','github.com':'GitHub','raw.githubusercontent.com':'GitHub'};
 const n=Object.keys(N).find(d=>host===d||host.endsWith('.'+d));return{k:'link',href,orig,label:(n?N[n]+' · ':'')+host}}
const lnk=(href,text)=>h('a',{href,target:'_blank',rel:'noopener noreferrer nofollow',text});
function post(text,when){const body=h('p'),media=h('div',{class:'media'});let last=0;
 for(const m of text.matchAll(URLRE)){body.append(text.slice(last,m.index));const c=classify(m[0]);const clean=m[0].replace(/[.,;:!?)]+$/,'');
  if(c){body.append(lnk(c.href,clean));last=m.index+clean.length;
   if(c.k==='img')media.append(h('img',{src:c.href,loading:'lazy',decoding:'async',alt:'Archive photograph',onerror:"this.replaceWith(Object.assign(document.createElement('span'),{className:'chip',textContent:'Image unavailable'}))"}));
   else if(c.k==='vid')media.append(h('video',{src:c.href,controls:'',preload:'none',playsinline:''}));
   else if(c.k==='aud')media.append(h('audio',{src:c.href,controls:'',preload:'none'}));
   else if(c.k==='yt')media.append(h('div',{class:'yt'},h('iframe',{src:c.src,loading:'lazy',title:'YouTube',allowfullscreen:'',referrerpolicy:'strict-origin-when-cross-origin'})));
   else media.append(h('div',{class:'chip'},lnk(c.href,'◆ '+c.label)));
   if(c.orig)media.append(h('div',{class:'chip'},lnk(c.orig,'◆ Original GitHub page')))}
  else{body.append(clean);last=m.index+clean.length}}
 body.append(text.slice(last));return h('article',{class:'post frame'},when?h('time',{text:when}):null,body,media.children.length?media:null)}
/* ---------- main profile ---------- */
let posts=[],stamp=null,fail=false,lastText=null;
try{const c=localStorage.getItem('ac_posts');if(c){posts=parse(c);lastText=c}}catch{}
const cnt=k=>posts.reduce((n,t)=>n+[...t.matchAll(URLRE)].filter(m=>{const c=classify(m[0]);return c&&c.k===k}).length,0);
const stat=(v,l)=>h('div',{class:'stat'},h('b',{text:String(v)}),h('small',{text:l}));
function buildMain(){const v=$('#v-main');v.replaceChildren(
 h('div',{class:'hero frame'},h('figure',{},h('img',{src:IMG,alt:'Adeptus Custodes in golden auramite armor with a crimson plume',width:1254,height:1254,onerror:"this.alt='Primary portrait could not be loaded'"})),
 h('div',{},h('h1',{text:'ADEPTUS CUSTODES'}),h('p',{class:'tag',text:'THE EMPEROR\'S PERSONAL GUARDIANS'}),
  h('dl',{},...[['Organization','Adeptus Custodes'],['Faction','Imperium of Man'],['Allegiance','The Emperor of Mankind'],['Classification',"The Emperor's Personal Guardians"],['Homeworld','Terra'],['Primary Duty','Protection of the Emperor.']].flatMap(([a,b])=>[h('dt',{text:a}),h('dd',{text:b})])),
  h('p',{text:'Golden-armoured sentinels of the Throne, sworn to a single duty. Below, an unending host of Custodians awaits.'}),h('div',{class:'stats',id:'ms'}),h('a',{class:'btn',href:'#/infinite',text:'∞ Enter Infinite Profiles'}))),
 h('h2',{text:'ACTIVITY WALL'}),h('div',{class:'tool',id:'pt'}),h('div',{id:'wall'}))}
function renderWall(){const ms=$('#ms'),pt=$('#pt'),w=$('#wall');if(!ms)return;
 ms.replaceChildren(stat(posts.length,'POSTS'),stat(cnt('img'),'PHOTOS'),stat(cnt('vid')+cnt('yt'),'VIDEOS'),stat(cnt('aud'),'AUDIO'),stat('∞','PROFILES'));
 pt.replaceChildren(h('button',{type:'button',text:'⟳ Refresh posts',onclick:()=>load()}),h('span',{text:stamp?'Updated '+stamp.toLocaleTimeString():'Not yet updated'}),fail?h('span',{class:'warn',text:'Archive unreachable — showing last loaded posts.'}):null);
 pt.firstChild.onclick=()=>load();
 w.replaceChildren(...(posts.length?posts.map((t,i)=>post(t,'ARCHIVE ENTRY '+(posts.length-i))):[h('p',{class:'warn',text:'No posts yet. Add posts to Post.txt as $ text $ blocks.'})]))}
async function load(){try{const r=await fetch(PURL+'?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw 0;const t=await r.text();fail=false;stamp=new Date();
  if(t!==lastText){lastText=t;posts=parse(t);try{localStorage.setItem('ac_posts',t)}catch{}renderWall()}else renderWall()}catch{fail=true;renderWall()}}
/* ---------- feed ---------- */
let nextId=1n,spacer,feed,sent,io;const BATCH=10,MAXC=60;
const mk=(id,big)=>{const g=gen(id);return h('article',{class:'card frame','data-id':id},h('div',{class:'pt',html:''}),h('div',{class:'ci'},h('span',{class:'id',text:'PROFILE ID '+id}),h('h3',{text:g.nm}),h('span',{class:'tag',text:g.rk+' · '+g.des+' · '+g.host}),h('p',{text:g.bio}),h('p',{class:'act',text:g.posts[0]}),h('div',{class:'stats'},stat(id,'ID'),stat(g.posts.length,'POSTS')),h('a',{class:'btn',href:'#/profile/'+id,text:'View Profile'})))};
function addBatch(){const f=document.createDocumentFragment();for(let i=0;i<BATCH;i++){const id=nextId.toString();nextId++;const c=mk(id);c.firstChild.innerHTML=portrait(id);f.append(c)}feed.insertBefore(f,sent);
 const cards=feed.querySelectorAll('.card');if(cards.length>MAXC){let hgt=0;for(let i=0;i<20;i++){hgt+=cards[i].offsetHeight+22;cards[i].remove()}spacer.style.height=(parseFloat(spacer.style.height||0)+hgt)+'px'}}
function buildFeed(){const v=$('#v-feed');
 const inp=h('input',{type:'search',placeholder:'Search ID, name, rank, host…','aria-label':'Search profiles',autocomplete:'off',inputmode:'search'}),res=h('div',{id:'res',class:'frame',hidden:''});
 v.append(h('a',{class:'back',href:'#/',text:'← Return to Main Profile'}),h('div',{class:'search'},h('svg',{viewBox:'0 0 20 20'}),inp),res);
 v.querySelector('svg').innerHTML='<circle cx="8" cy="8" r="6" fill="none" stroke="#D5A13B" stroke-width="2"/><path d="M13 13l6 6" stroke="#D5A13B" stroke-width="2"/>';
 spacer=h('div');feed=h('div');sent=h('div',{style:'height:1px'});feed.append(sent);v.append(spacer,feed);addBatch();addBatch();
 io=new IntersectionObserver(e=>{if(e[0].isIntersecting)addBatch()},{rootMargin:'1500px'});io.observe(sent);
 if(!('IntersectionObserver' in window))addEventListener('scroll',()=>{if(innerHeight+scrollY>document.body.scrollHeight-1500)addBatch()},{passive:true});
 if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){feed.addEventListener('pointermove',e=>{const c=e.target.closest('.card');if(!c)return;const b=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*5+'deg');c.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*4+'deg')});feed.addEventListener('pointerout',e=>{const c=e.target.closest('.card');if(c){c.style.removeProperty('--rx');c.style.removeProperty('--ry')}})}
 let tok=0,tm;inp.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>search(inp.value.trim(),res,++tok,()=>tok),180)})}
const row=(g)=>{const a=h('a',{class:'res',href:'#/profile/'+g.id},h('span',{html:portrait(g.id,44)}),h('span',{},h('b',{text:g.nm}),h('small',{text:'ID '+g.id+' · '+g.rk+' · '+g.host})));return a};
function search(q,res,my,cur){res.replaceChildren();if(!q){res.hidden=true;return}res.hidden=false;
 if(/^\d+$/.test(q)){const id=norm(q);if(id!=='0'){res.append(h('small',{text:'Exact match'}),row(gen(id)))}else res.append(h('small',{text:'Profile IDs start at 1.'}));return}
 const t=q.toLowerCase().split(/\s+/);let i=1,found=0;res.append(h('small',{text:'Matches among the first 3,000 profiles'}));
 (function step(){if(my!==cur())return;for(const end=i+400;i<end&&i<=3000&&found<24;i++){const g=gen(String(i)),s=(g.nm+' '+g.rk+' '+g.des+' '+g.host+' '+g.bio).toLowerCase();if(t.every(w=>s.includes(w))){res.append(row(g));found++}}
  if(i<=3000&&found<24)setTimeout(step,0);else if(!found)res.append(h('p',{text:'No profile matches. Try a name, rank or Shield Host.'}))})()}
/* ---------- profile page ---------- */
function buildProf(id){const g=gen(id),v=$('#v-prof');
 v.replaceChildren(h('a',{class:'back',href:'#/infinite',text:'← Return to Infinite Profiles'}),
 h('div',{class:'big frame'},h('div',{class:'frame',html:portrait(id)}),h('div',{},h('span',{class:'id',text:'PROFILE ID '+id}),h('h1',{text:g.nm}),
  h('dl',{},...[['Rank',g.rk],['Designation',g.des],['Shield Host',g.host],['Faction','Imperium of Man'],['Homeworld','Terra']].flatMap(([a,b])=>[h('dt',{text:a}),h('dd',{text:b})])),h('p',{text:g.bio}),h('div',{class:'stats'},stat(id,'ID'),stat(g.posts.length,'POSTS'),stat(g.posts.length,'RECORDS'),stat(0,'MEDIA')))),
 h('h2',{text:'POSTS'}),...g.posts.map((t,i)=>post(t,'ENTRY '+(i+1))),h('h2',{text:'ACTIVITY RECORDS'}),...g.posts.map((t,i)=>h('p',{class:'act',text:'Record '+(i+1)+': '+t})),h('h2',{text:'MEDIA'}),h('p',{class:'tag',text:'No media records for this Custodian.'}))}
/* ---------- router ---------- */
history.scrollRestoration='manual';let cur='',built=false;const sc={};
function route(){sc[cur]=scrollY;const hs=location.hash||'#/',p=hs.replace(/^#\/?/,'').split('/');
 let k='main';if(p[0]==='infinite')k='feed';else if(p[0]==='profile'&&/^[1-9]\d*$/.test(p[1]||''))k='prof';
 if(k==='feed'&&!built){buildFeed();built=true}if(k==='prof')buildProf(norm(p[1]));
 $('#v-main').hidden=k!=='main';$('#v-feed').hidden=k!=='feed';$('#v-prof').hidden=k!=='prof';
 cur=hs;scrollTo(0,k==='prof'?0:(sc[hs]||0))}
buildMain();renderWall();route();addEventListener('hashchange',route);
load();setInterval(()=>{if(!document.hidden)load()},60000);
const off=()=>$('#ld').classList.add('off');setTimeout(off,900);
