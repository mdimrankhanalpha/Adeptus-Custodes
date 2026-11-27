(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s);
const h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const REPO='https://github.com/mdimrankhanalpha/Adeptus-Custodes';
const IMG_BLOB=REPO+'/blob/main/file_00000000813c821196916ea95925187e.png';
const POST_BLOB=REPO+'/blob/main/Post.txt';
const REFRESH_MS=60000;

/* ---------- GitHub blob -> raw ---------- */
function toRaw(u){const m=String(u).match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/([^/]+)\/([^?#]+)/);return m?`https://raw.githubusercontent.com/${m[1]}/${m[2]}/${m[3]}/${m[4]}`:null}

/* ---------- Main picture ---------- */
const mainImg=$('#mainImg');
mainImg.addEventListener('error',()=>{if(!mainImg.dataset.fb){mainImg.dataset.fb=1;mainImg.src='file_00000000813c821196916ea95925187e.png'}});
mainImg.src=toRaw(IMG_BLOB);

/* ---------- Post parsing ---------- */
function parsePosts(txt){
  const out=[];let seen=false,cur=[];
  const flush=()=>{const b=cur.join('\n').trim();if(b)out.push(b);cur=[]};
  for(const line of txt.replace(/^\uFEFF/,'').split(/\r?\n/)){
    if(line.trim()==='$'){if(seen)flush();seen=true;cur=[];continue}
    if(seen)cur.push(line);
  }
  if(seen)flush();
  return out.map((t,i)=>({t,no:i+1,items:mediaOf(t)})).reverse(); // newest first
}
const URL_RE=/https?:\/\/[^\s<>"']+/g;
function cleanUrl(m){return m.replace(/[)\].,;:!?]+$/,'')}
function mediaOf(t){const seen=new Set(),out=[];for(const m of t.match(URL_RE)||[]){const u=cleanUrl(m);if(seen.has(u))continue;seen.add(u);const c=classify(u);if(c)out.push(c)}return out}
function linkify(text,box){let last=0;text.replace(URL_RE,(m,i)=>{const u=cleanUrl(m);box.append(text.slice(last,i));const a=h('a','lnk',u);a.href=u;a.target='_blank';a.rel='noopener noreferrer nofollow';box.append(a);last=i+u.length;return m});box.append(text.slice(last))}

const IMG=['jpg','jpeg','png','gif','webp','avif','svg','bmp'],VID=['mp4','webm','ogv','mov','m4v'],AUD=['mp3','wav','ogg','oga','m4a','aac','flac','opus'];
const SOCIAL=[['instagram.com','Instagram'],['twitter.com','X / Twitter'],['x.com','X / Twitter'],['tiktok.com','TikTok'],['reddit.com','Reddit'],['redd.it','Reddit'],['discord.gg','Discord invite'],['discord.com','Discord'],['t.me','Telegram'],['twitch.tv','Twitch'],['linkedin.com','LinkedIn'],['pinterest.com','Pinterest'],['threads.net','Threads'],['spotify.com','Spotify'],['soundcloud.com','SoundCloud'],['wa.me','WhatsApp'],['whatsapp.com','WhatsApp'],['steamcommunity.com','Steam']];
function mk(k,o){return Object.assign({k},o)}
function classify(u){
  let x;try{x=new URL(u)}catch{return null}
  if(!/^https?:$/.test(x.protocol))return null;
  const host=x.hostname.toLowerCase().replace(/^(www|m|mobile|web)\./,''),p=x.pathname,ext=((p.match(/\.([a-z0-9]+)$/i)||[])[1]||'').toLowerCase();
  const isGH=host==='github.com',raw=isGH?toRaw(u):null,src=raw||u,
        e2=raw?((raw.match(/\.([a-z0-9]+)$/i)||[])[1]||'').toLowerCase():ext;
  if(IMG.includes(e2))return mk('image',{src,label:'Image'});
  if(VID.includes(e2))return mk('video',{src,label:'Video'});
  if(AUD.includes(e2))return mk('audio',{src,label:'Audio'});
  if(isGH){
    if(raw)return mk('card',{label:'GitHub file',sub:raw.replace('https://raw.githubusercontent.com/',''),links:[['Raw file',raw],['Original',u]]});
    return mk('card',{label:'GitHub',sub:host+p,links:[['Open',u]]});
  }
  if(host==='raw.githubusercontent.com')return mk('card',{label:'GitHub raw file',sub:p,links:[['Open',u]]});
  if(host==='youtu.be'||host.endsWith('youtube.com')||host==='youtube-nocookie.com'){
    const id=/^[\w-]{6,15}$/;let v=null;
    if(host==='youtu.be')v=p.slice(1).split('/')[0];
    else if(p==='/watch')v=x.searchParams.get('v');
    else{const m=p.match(/^\/(shorts|embed|live|v)\/([\w-]+)/);if(m)v=m[2]}
    const list=x.searchParams.get('list');
    const yt=(s,l,vid)=>mk('embed',{src:s,label:l,video:vid,sub:u,links:[['Open on YouTube',u]]});
    if(p==='/playlist'&&list)return yt('https://www.youtube-nocookie.com/embed/videoseries?list='+encodeURIComponent(list),'YouTube playlist',true);
    if(v&&id.test(v))return yt('https://www.youtube-nocookie.com/embed/'+v+(list?'?list='+encodeURIComponent(list):''),/shorts/.test(p)?'YouTube Short':'YouTube video',true);
    if(/^\/(channel|c|user|@)/.test(p))return mk('card',{label:'YouTube channel',sub:host+p,links:[['Open channel',u]]});
    return mk('card',{label:'YouTube',sub:host+p,links:[['Open',u]]});
  }
  if(host.endsWith('facebook.com')||host==='fb.watch'||host==='fb.com'){
    const enc=encodeURIComponent(u);
    if(host==='fb.watch'||/\/(videos?|reel|watch)\b/.test(p))return mk('embed',{src:'https://www.facebook.com/plugins/video.php?show_text=false&width=500&href='+enc,label:'Facebook video',video:true,tall:true,links:[['Open on Facebook',u]]});
    if(/\/(posts|permalink|photo|photos)\b|story\.php/.test(p+x.search))return mk('embed',{src:'https://www.facebook.com/plugins/post.php?width=500&href='+enc,label:'Facebook post',tall:true,links:[['Open on Facebook',u]]});
    return mk('card',{label:/\/(profile\.php|people)/.test(p)?'Facebook profile':'Facebook page / profile',sub:host+p,links:[['Open on Facebook',u]]});
  }
  for(const[d,l]of SOCIAL)if(host===d||host.endsWith('.'+d))return mk('card',{label:l,sub:host+p,links:[['Open',u]]});
  return mk('card',{label:'Link',sub:host+(p.length>1?p:''),links:[['Open',u]]});
}

/* ---------- Media rendering ---------- */
function cardEl(c){const d=h('div','m card');d.append(h('b','',c.label));if(c.sub)d.append(h('small','',c.sub));for(const[l,u]of c.links||[]){const a=h('a','',l);a.href=u;a.target='_blank';a.rel='noopener noreferrer';d.append(a)}return d}
function mediaEl(c){
  if(c.k==='image'){const f=h('figure','m');const im=new Image();im.loading='lazy';im.decoding='async';im.referrerPolicy='no-referrer';im.alt='Archive photograph';im.src=c.src;im.addEventListener('error',()=>f.replaceWith(cardEl({label:'Image unavailable',sub:c.src,links:[['Open link',c.src]]})));f.append(im);return f}
  if(c.k==='video'){const f=h('div','m');const v=document.createElement('video');v.controls=true;v.preload='metadata';v.playsInline=true;v.src=c.src;f.append(v);return f}
  if(c.k==='audio'){const f=h('div','m card');f.append(h('b','','Audio record'));const a=document.createElement('audio');a.controls=true;a.preload='none';a.src=c.src;f.append(a);return f}
  if(c.k==='embed'){const f=h('div','m embed'+(c.tall?' tall':''));const i=document.createElement('iframe');i.loading='lazy';i.src=c.src;i.title=c.label;i.allowFullscreen=true;i.referrerPolicy='strict-origin-when-cross-origin';i.setAttribute('allow','encrypted-media; picture-in-picture; fullscreen');i.sandbox='allow-scripts allow-same-origin allow-popups allow-presentation';f.append(i);return f}
  return cardEl(c);
}
function postEl(p,i){
  const a=h('article','rec v'+(i%4)),hd=h('header','rec-h');
  hd.append(h('span','','Record '+String(p.no).padStart(3,'0')),h('span','tag','Sealed'));
  const b=h('div','rec-b');linkify(p.t,b);a.append(hd,b);
  if(p.items.length){
    const m=h('div','rec-m'),imgs=p.items.filter(c=>c.k==='image'),rest=p.items.filter(c=>c.k!=='image');
    if(imgs.length>1){const g=h('div','gal');imgs.forEach(c=>g.append(mediaEl(c)));m.append(g)}else imgs.forEach(c=>m.append(mediaEl(c)));
    rest.forEach(c=>m.append(mediaEl(c)));a.append(m);
  }
  return a;
}

/* ---------- Post wall + auto refresh ---------- */
const W={posts:[],shown:12,sig:null,ok:null,busy:false};
function appendWall(from){const box=$('#wall'),to=Math.min(W.shown,W.posts.length),f=document.createDocumentFragment();for(let i=from;i<to;i++){try{f.append(postEl(W.posts[i],i))}catch(e){}}box.append(f)}
function renderWall(){
  const box=$('#wall');box.replaceChildren();
  if(!W.posts.length){box.append(h('p','empty',W.ok?'No sealed records yet. Add a post to Post.txt and it will appear here.':'Fetching sealed records…'));return}
  appendWall(0);
}
async function loadPosts(manual){
  if(W.busy)return;W.busy=true;const btn=$('#wRefresh');btn.classList.add('spin');
  try{
    let r;
    try{r=await fetch(toRaw(POST_BLOB)+'?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw 0}
    catch{r=await fetch('Post.txt?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status)}
    const posts=parsePosts(await r.text()),sig=posts.map(p=>p.t).join('\u0001');
    W.ok=new Date();$('#wErr').hidden=true;
    if(sig!==W.sig){W.sig=sig;W.posts=posts;renderWall()}else if(manual&&!W.posts.length)renderWall();
  }catch(e){const x=$('#wErr');x.hidden=false;x.title='Could not refresh Post.txt ('+(e&&e.message||'network')+'). Showing the last loaded records.'}
  finally{W.busy=false;btn.classList.remove('spin');paintMain()}
}
new IntersectionObserver(es=>{if(es[0].isIntersecting&&W.shown<W.posts.length){const f=W.shown;W.shown+=12;appendWall(f)}},{rootMargin:'900px'}).observe($('#wallMore'));
$('#wRefresh').addEventListener('click',()=>loadPosts(true));
setInterval(()=>{if(!document.hidden)loadPosts()},REFRESH_MS);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadPosts()});
addEventListener('online',()=>loadPosts());

/* ---------- Main stats / achievements ---------- */
const ACH=[
 ['Eternal Guardians of the Emperor','Created by the Emperor himself, the Custodes watch over the Golden Throne and the Imperial Palace on Terra.',1],
 ['Defence of the Imperial Palace','During the Horus Heresy the Custodes held the Palace on Terra against the forces of Horus.',1],
 ['Allarus Terminator armour','The Allarus Custodians wear Terminator-class armour and serve as the closest bodyguards of the Emperor.',1],
 ['The Shield Hosts','Custodian formations are Shield Hosts, among them the Dread Host, Shadowkeepers, Solar Watch, Aquilan Shield, Emissaries Imperatus and Emperor\u2019s Chosen.',1],
 ['Archive vigil',null,0],
 ['The endless roll','The Infinite Profiles archive builds a sequential, never-skipping record of Custodians from Profile 1 onward, with no upper limit.',0]
];
function fmt(d){return d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',second:'2-digit'})}
function paintMain(){
  const c={i:0,v:0,a:0};W.posts.forEach(p=>p.items.forEach(m=>{if(m.k==='image')c.i++;else if(m.k==='video'||m.video)c.v++;else if(m.k==='audio')c.a++}));
  const gen=(F.end-1n).toString();
  const S=[['Total posts',W.posts.length],['Photographs',c.i],['Videos',c.v],['Audio records',c.a],['Achievements',ACH.length],['Profile ID','Prime file'],['Generated profiles','\u221E ('+gen+' built this visit)']];
  const box=$('#stats');box.replaceChildren(...S.map(([l,v])=>{const d=h('div','stat');d.append(h('b','',v),h('span','',l));return d}));
  $('#achList').replaceChildren(...ACH.map(([t,d,canon],i)=>{
    const a=h('article','acard'+(canon?'':' cu'));
    a.append(h('span','chip '+(canon?'canon':'custom'),canon?'Canon':'Archive'),h('h3','',t),h('p','',d||`The post wall currently holds ${W.posts.length} sealed record${W.posts.length===1?'':'s'}, read from Post.txt.`));return a}));
  const act=[['Archive source','Post.txt in the Adeptus-Custodes repository'],['Records loaded',W.posts.length+' posts'],['Last updated',W.ok?fmt(W.ok):'Waiting for first sync'],['Auto refresh','Every '+REFRESH_MS/1000+' seconds and when the tab regains focus'],['Archive status',$('#wErr').hidden?'Linked':'Sync problem; showing last known records']];
  $('#activity').replaceChildren(...act.map(([k,v])=>{const d=h('div');d.append(h('dt','',k),h('dd','',v));return d}));
  $('#wStatus').textContent=W.ok?'Updated '+fmt(W.ok):'Loading records…';
}
const SOC=[['GitHub repository',REPO],['Post.txt (raw)',toRaw(POST_BLOB)],['Infinite Profiles','#/infinite']];
$('#social').append(...SOC.map(([l,u])=>{const a=h('a','btn',l);a.href=u;if(u[0]!=='#'){a.target='_blank';a.rel='noopener noreferrer'}return a}));
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){const t=document.getElementById(b.dataset.go);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}});

/* ---------- Deterministic generator ---------- */
function rng(s){let a=2166136261;for(let i=0;i<s.length;i++){a^=s.charCodeAt(i);a=Math.imul(a,16777619)}let t=a>>>0;return()=>{t=(t+0x6D2B79F5)>>>0;let x=t;x=Math.imul(x^x>>>15,x|1);x^=x+Math.imul(x^x>>>7,x|61);return((x^x>>>14)>>>0)/4294967296}}
const roman=n=>{let s='';for(const[v,c]of[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])while(n>=v){s+=c;n-=v}return s};
const FN='Aurelian Cassian Titus Marcian Lucan Septimus Valerian Corvin Decimus Octavian Severin Leontes Justinian Maximin Aquilon Tiberon Corvane Thalor Varro Cato Remion Galenus Hadrian Livian Nerus Orestan Pallan Quintar Rufian Silvan Tarquin Ulpian Vesper Xanthor Argent Brontus Caldor Dorian Evander Fabian'.split(' ');
const SN='Vael Draxen Orsius Kalthar Thane Auric Solvane Helvic Maran Nerion Valtor Caldus Ostrix Brannic Iveron Zephan Morvane Ardent Lysandor Kestrane Dravik Aquila Hestor Imperion Jovanic Kaldric Lorcan Mordane Novaric Ostian Praxis Quorrin Rhaedon Sarvane Tyberian Umbric Valdane Westrin Yorvane Zenthar'.split(' ');
const HOSTS=[['Dread Host','DH'],['Shadowkeepers','SK'],['Solar Watch','SW'],['Aquilan Shield','AS'],['Emissaries Imperatus','EI'],['Emperor\u2019s Chosen','EC']];
const RK={'Dread Host':['Allarus Custodian','Custodian Guard','Shield-Captain'],'Shadowkeepers':['Warden','Custodian Guard','Shield-Captain'],'Solar Watch':['Sentinel Guard','Custodian Guard','Warden'],'Aquilan Shield':['Custodian Guard','Allarus Custodian','Sentinel Guard'],'Emissaries Imperatus':['Warden','Custodian Guard','Shield-Captain'],'Emperor\u2019s Chosen':['Custodian Guard','Allarus Custodian','Shield-Captain']};
const PLACE=['the Lion\u2019s Gate','the Sanctum Imperialis','the Eternity Gate','the Hall of Vigil','the Palace undercrofts','the approaches to the Throne Room','the Anti-Sanctum','the Emperor\u2019s Gallery'];
const DEED=['Stood unbroken watch at {p} through the long centuries.','Hunted unseen threats in the shadowed corridors around {p}.','Escorted Imperial envoys from {p} to the farthest edges of the Palace.','Drilled in the war-halls beside {p} until no blade could find a gap.','Keeps the oath at {p}, where no stranger passes unquestioned.'];
const VOW=['The oath is renewed each dawn.','No rest has ever been recorded.','Serves in silence, as the Throne requires.','Has never left the Emperor\u2019s service.'];
const ACHP=[['Unbroken vigil','Kept watch for {n} years without a lapse.'],['Duel record','Won {n} sanctioned duels in the war-halls.'],['Gate warden','Held {p} against {n} recorded intrusions.'],['Silent escort','Escorted {n} high-ranking envoys within the Palace.'],['Sanctum guard','Marked {n} nights at the foot of the Throne.'],['Oath of renewal','Renewed the Custodian oath {n} times.'],['Lance master','Mastered {n} patterns of the guardian spear.'],['Vox discipline','Logged {n} vox-reports without error.']];
const LOGP=['Sworn watch at {p}','Rotated to {h}','Completed arms drill with the guardian spear','Inspected the armour of the watch','Reported a quiet vigil at {p}','Escorted a sealed delegation','Renewed the oath before the Throne'];
function gen(id){
  const i=id-1n,A=BigInt(FN.length),P=A*BigInt(SN.length),cyc=i/P,j=(i%P)*7919n%P;
  const r=rng('cus:'+id),n=k=>Math.floor(r()*k),ids=id.toString();
  let name=FN[Number(j%A)]+' '+SN[Number(j/A)];if(cyc>0n)name+=' '+(cyc<3998n?roman(Number(cyc)+1):String(cyc+1n));
  const hs=HOSTS[n(6)],q=r(),rank=RK[hs[0]][q<.55?0:q<.9?1:2],place=PLACE[n(PLACE.length)],rc=rank.split(/[ -]/).map(w=>w[0]).join('');
  const bio=`${name} serves the ${hs[0]} as ${/^[AEIOU]/.test(rank)?'an':'a'} ${rank}. ${DEED[n(DEED.length)].replace('{p}',place)} ${VOW[n(VOW.length)]}`;
  const fill=s=>s.replace('{p}',place).replace('{h}',hs[0]).replace('{n}',String(20+n(980)));
  const pool=[...ACHP],ach=[];while(ach.length<3){const a=pool.splice(n(pool.length),1)[0];ach.push([a[0],fill(a[1])])}
  const lp=[...LOGP],log=[];while(log.length<5){const l=lp.splice(n(lp.length),1)[0];log.push([n(1000),fill(l)])}
  log.sort((a,b)=>b[0]-a[0]);
  return{id:ids,name,hs:hs[0],hc:hs[1],rank,desig:`${hs[1]}-${rc}-${ids}`,bio,
    stats:[['Years of vigil',800+n(9200)],['Duels won',40+n(960)],['Vigils kept',100+n(9000)],['Threats ended',5+n(300)]],
    ach,log:log.map(([d,t])=>[`${String(d).padStart(3,'0')}.M41`,t]),
    posts:[`Vigil complete at ${place}. The Throne endures.`,`${rank} ${name.split(' ')[0]} reports: all quiet in the ${hs[0]}.`],
    media:[['Vox-logs',n(40)],['Pict-captures',n(90)],['Rite recordings',n(12)]]};
}

/* ---------- Procedural portraits (SVG, no external images) ---------- */
const PAL=[['#fff3c0','#e8bd4e','#9a6d22','#3b290d'],['#ffe9a0','#d4a843','#7f5a1c','#2c1d08'],['#f6e7bd','#c99a3a','#8a6a2f','#2a1f0b'],['#fff8d8','#f0c866','#a67c28','#4a3410']];
const CR=['#e0252d','#b3121f','#8c0f1b','#c4161f'];
const HELM=['M72 112V70Q72 36 100 34Q128 36 128 70V112Q114 124 100 126Q86 124 72 112Z','M68 108L74 66Q78 38 100 34Q122 38 126 66L132 108Q116 128 100 128Q84 128 68 108Z','M70 114V62L82 38H118L130 62V114L114 128H86Z','M76 112V74Q78 44 100 30Q122 44 124 74V112Q112 124 100 126Q88 124 76 112Z','M70 110V68Q74 40 100 36Q126 40 130 68V110L114 126H86Z'];
function portrait(p){
  const r=rng('art:'+p.id),n=k=>Math.floor(r()*k),f=(a,b)=>a+r()*(b-a);
  const pal=PAL[n(4)],cr=CR[n(4)],bg=n(4),hm=n(5),vz=n(4),cs=n(6),sh=n(4),wp=n(5),sd=n(2)?1:-1,cloak=r()<.7,lx=Math.round(f(20,80)),eye=n(3),g='g'+p.id,G=`url(#${g}a)`,ST='#1b1105',wx=sd>0?172:28;
  let s=`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Portrait of ${p.name}"><defs><linearGradient id="${g}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${pal[0]}"/><stop offset=".35" stop-color="${pal[1]}"/><stop offset=".75" stop-color="${pal[2]}"/><stop offset="1" stop-color="${pal[3]}"/></linearGradient><radialGradient id="${g}b" cx="${lx}%" cy="${Math.round(f(15,45))}%" r="80%"><stop offset="0" stop-color="${cr}" stop-opacity=".6"/><stop offset="1" stop-color="#050507"/></radialGradient><radialGradient id="${g}c" cx="${lx}%" cy="8%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><filter id="${g}f"><feGaussianBlur stdDeviation="2.4"/></filter></defs><rect width="200" height="200" fill="url(#${g}b)"/>`;
  if(bg===0)s+=`<circle cx="100" cy="86" r="${f(70,84).toFixed(1)}" fill="none" stroke="${pal[1]}" stroke-opacity=".4" stroke-width="2"/><circle cx="100" cy="86" r="${f(50,62).toFixed(1)}" fill="none" stroke="${cr}" stroke-opacity=".6" stroke-dasharray="3 5"/>`;
  if(bg===1)for(let i=0;i<5;i++)s+=`<rect x="${10+i*41}" y="${f(0,30).toFixed(1)}" width="14" height="200" fill="#000" fill-opacity=".5" stroke="${pal[2]}" stroke-opacity=".45"/>`;
  if(bg===2)s+=`<path d="M100 62Q40 ${Math.round(f(20,48))} 4 ${Math.round(f(50,80))}Q60 62 100 92ZM100 62Q160 ${Math.round(f(20,48))} 196 ${Math.round(f(50,80))}Q140 62 100 92Z" fill="${pal[2]}" fill-opacity=".5"/>`;
  if(bg===3){for(let i=0;i<9;i++)s+=`<path d="M${i*25} 200L100 70" stroke="${pal[1]}" stroke-opacity=".2"/>`;for(let y=110;y<200;y+=18)s+=`<path d="M0 ${y}H200" stroke="${cr}" stroke-opacity=".35"/>`}
  for(let i=0;i<7;i++)s+=`<circle cx="${n(200)}" cy="${n(200)}" r="${f(.6,1.8).toFixed(1)}" fill="${pal[0]}" opacity=".6"/>`;
  // weapon
  const x=wx;
  if(wp===0)s+=`<rect x="${x-2}" y="14" width="4" height="190" fill="${G}" stroke="${ST}"/><path d="M${x} 0l8 26-8 10-8-10z" fill="${G}" stroke="${ST}"/>`;
  if(wp===1)s+=`<path d="M${x-9} 16L${x} 0l9 16V130l-9 14-9-14z" fill="${G}" stroke="${ST}"/><rect x="${x-14}" y="132" width="28" height="6" fill="${pal[2]}"/><rect x="${x-3}" y="138" width="6" height="64" fill="${ST}"/>`;
  if(wp===2)s+=`<rect x="${x-2}" y="14" width="4" height="190" fill="${ST}"/><path d="M${x} 14Q${x+sd*-38} 22 ${x+sd*-34} 70Q${x+sd*-10} 56 ${x} 52Z" fill="${G}" stroke="${ST}"/>`;
  if(wp===3)s+=`<path d="M${x-5} 90L${x+5} 90 ${x+sd*-14} 200 ${x+sd*-24} 200Z" fill="${G}" stroke="${ST}"/>`;
  if(wp===4)s+=`<rect x="${x-2}" y="6" width="4" height="196" fill="${G}"/><path d="M${x} 10h${sd*-34}v70l${sd*17}-13 ${sd*17} 13z" fill="${cr}" stroke="${pal[1]}"/><circle cx="${x+sd*-17}" cy="38" r="6" fill="none" stroke="${pal[0]}" stroke-width="2"/>`;
  if(cloak)s+=`<path d="M14 200L36 118Q100 84 164 118L186 200Z" fill="${cr}"/><path d="M60 200L70 128M140 200L130 128" stroke="#000" stroke-opacity=".35" stroke-width="3"/>`;
  // crest (behind helmet)
  if(cs===0)s+=`<path d="M93 40Q100 10 107 40Z" fill="${G}" stroke="${ST}"/>`;
  if(cs===1){const c=f(-26,26);s+=`<path d="M100 44C${100+c} 2 ${100+c*2} 0 ${100+c*3} 34C${100+c*1.5} 24 ${100+c*.6} 32 100 54Z" fill="${cr}"/>`}
  if(cs===2){const k=6+n(5);for(let i=0;i<k;i++)s+=`<path d="M100 44Q${70+i*(60/k)} ${f(0,14).toFixed(1)} ${58+i*(84/k)} ${f(6,30).toFixed(1)}" fill="none" stroke="${cr}" stroke-width="3.4" stroke-linecap="round"/>`}
  if(cs===3)s+=`<path d="M86 50Q56 20 62 0Q78 26 94 44ZM114 50Q144 20 138 0Q122 26 106 44Z" fill="${cr}"/>`;
  if(cs===4)s+=`<path d="M95 44L100 2l5 42z" fill="${G}" stroke="${ST}"/><rect x="92" y="38" width="16" height="5" fill="${cr}"/>`;
  if(cs===5)for(let i=0;i<9;i++){const a=Math.PI*(1.12+i*.095);s+=`<ellipse cx="${(100+30*Math.cos(a)).toFixed(1)}" cy="${(70+34*Math.sin(a)).toFixed(1)}" rx="6" ry="2.6" transform="rotate(${Math.round(a*57.3+90)} ${(100+30*Math.cos(a)).toFixed(1)} ${(70+34*Math.sin(a)).toFixed(1)})" fill="${pal[1]}"/>`}
  // body
  const paul=m=>{let d=['M22 190V140Q30 106 70 104Q98 110 100 140V190Z','M24 190V132L44 106L84 112L98 138V190Z','M20 190V138Q28 104 72 102Q96 108 98 136V190Z','M22 190V150Q28 118 98 134V190Z'][sh];
    let t=`<g transform="translate(100 0) scale(${m} 1)"><path d="${d}" fill="${G}" stroke="${ST}" stroke-width="1.5"/>`;
    if(sh===2)for(let i=0;i<4;i++)t+=`<path d="M${30+i*14} 112Q${34+i*14} 150 ${26+i*14} 188" fill="none" stroke="${ST}" stroke-opacity=".6"/>`;
    if(sh===3)t+=`<path d="M24 160Q60 130 98 150M26 178Q60 150 98 168" fill="none" stroke="${ST}"/>`;
    return t+`<circle cx="${62-sh*3}" cy="150" r="5" fill="${cr}" stroke="${pal[0]}"/></g>`};
  s+=paul(1)+paul(-1);
  s+=`<path d="M64 120H136L150 200H50Z" fill="${G}" stroke="${ST}"/><path d="M100 160l-24-10 8 14-8 8 24-4 24 4-8-8 8-14z" fill="${cr}" stroke="${pal[0]}" stroke-width="1.2"/><path d="M74 106H126L132 128H68Z" fill="${G}" stroke="${ST}"/>`;
  // helmet
  if(hm===4)s+=`<path d="M70 80L50 66l12 36zM130 80l20-14-12 36z" fill="${G}" stroke="${ST}"/>`;
  s+=`<path d="${HELM[hm]}" fill="${G}" stroke="${ST}" stroke-width="1.6"/>`;
  if(vz===0)for(let i=0;i<5;i++)s+=`<path d="M${86+i*7} 102v18" stroke="${ST}" stroke-width="2.2"/>`;
  if(vz===1)for(let i=0;i<4;i++)s+=`<path d="M84 ${102+i*6}H116" stroke="${ST}" stroke-width="2.2"/>`;
  if(vz===2){for(let i=0;i<4;i++)s+=`<path d="M${88+i*8} 100l8 18M${96+i*8} 100l-8 18" stroke="${ST}" stroke-width="1.4"/>`}
  if(vz===3)s+=`<path d="M78 76Q100 66 122 76" fill="none" stroke="${ST}" stroke-width="2.4"/>`;
  const ev=eye===0?'<rect x="81" y="82" width="15" height="5" rx="2.5"/><rect x="104" y="82" width="15" height="5" rx="2.5"/>':eye===1?'<rect x="80" y="82" width="40" height="5" rx="2"/><rect x="97" y="86" width="6" height="12" rx="2"/>':'<rect x="80" y="80" width="40" height="9" rx="4"/>';
  s+=`<g fill="#ff3b30" filter="url(#${g}f)" opacity=".95">${ev}</g><g fill="#ffd0c8">${ev}</g>`;
  s+=`<rect width="200" height="200" fill="url(#${g}c)"/></svg>`;
  return s;
}

/* ---------- Cards, feed, virtualization ---------- */
function cardOf(p,row){
  const a=h('a',row?'rrow':'pc');a.href='#/p/'+p.id;
  const pic=h('div','pic');pic.innerHTML=portrait(p);
  const i=h('div','pi');i.append(h('b','',p.name),h('span','id'+(p.id.length>12?' long':''),'\u2116 '+p.id),h('small','',p.rank+' · '+p.hs));
  if(!row)i.append(h('p','',p.bio));
  a.append(pic,i);return a;
}
const F={start:1n,end:1n,list:$('#flist'),top:$('#topSp'),bot:$('#botS'),sp:0};
function setSp(v){F.sp=Math.max(0,v);F.top.style.height=F.sp+'px'}
function addBottom(k){const f=document.createDocumentFragment();for(let i=0;i<k;i++){try{f.append(cardOf(gen(F.end)))}catch(e){const d=h('div','pc','Record unavailable');f.append(d)}F.end++}F.list.append(f);trimTop()}
function trimTop(){const MAX=240,CUT=60,L=F.list;if(L.children.length<=MAX)return;const keep=L.children[CUT],y0=keep.getBoundingClientRect().top;for(let i=0;i<CUT;i++)L.firstElementChild.remove();F.start+=BigInt(CUT);setSp(F.sp+(y0-keep.getBoundingClientRect().top))}
function addTop(){
  if(F.start<=1n)return;const k=F.start>30n?30:Number(F.start-1n),L=F.list,first=L.firstElementChild,y0=first.getBoundingClientRect().top,f=document.createDocumentFragment();
  for(let i=k;i>=1;i--)f.append(cardOf(gen(F.start-BigInt(i))));
  L.prepend(f);F.start-=BigInt(k);
  setSp(F.start===1n?0:F.sp-(first.getBoundingClientRect().top-y0));
  if(L.children.length>300){for(let i=0;i<60;i++){L.lastElementChild.remove();F.end--}}
}
let pumping=false;
function pump(){
  if($('#vInf').hidden||pumping)return;pumping=true;
  try{
    let g=0;while(F.bot.getBoundingClientRect().top<innerHeight+1600&&g++<12)addBottom(12);
    g=0;while(F.sp>0&&F.top.getBoundingClientRect().bottom>-700&&g++<6)addTop();
    paintStatsSoon();
  }finally{pumping=false}
}
let raf=0;const sched=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;pump()})};
let st=0;function paintStatsSoon(){if(!st)st=setTimeout(()=>{st=0;paintMain()},1200)}
new IntersectionObserver(sched,{rootMargin:'1600px 0px'}).observe(F.bot);
new IntersectionObserver(sched,{rootMargin:'700px 0px'}).observe(F.top);
addEventListener('scroll',sched,{passive:true});addEventListener('resize',sched);
addBottom(24); // initial profiles immediately

/* ---------- Search ---------- */
const qEl=$('#q'),res=$('#res');let qt=0;
function sim(a,b){const g=s=>{const o=new Set();s=' '+s+' ';for(let i=0;i<s.length-2;i++)o.add(s.slice(i,i+3));return o},A=g(a),B=g(b);let c=0;A.forEach(x=>B.has(x)&&c++);return c/Math.max(1,Math.min(A.size,B.size))}
function section(t,list){const d=document.createDocumentFragment();d.append(h('h3','',t));list.forEach(p=>d.append(cardOf(p,true)));return d}
function doSearch(){
  const q=qEl.value.trim();$('#qc').hidden=!q;res.replaceChildren();
  if(!q){res.hidden=true;return}
  const m=q.match(/^(?:profile|id|no\.?|\u2116|#)?\s*(\d+)$/i);
  if(m){
    const s=m[1].replace(/^0+/,'');
    if(!s){res.append(h('p','','Profile numbers start at 1.'))}
    else if(s.length>1000){res.append(h('p','','That number is too long to index. Use up to 1000 digits.'))}
    else{const id=BigInt(s),adj=[];res.append(section('Exact match',[gen(id)]));if(id>1n)adj.push(gen(id-1n));adj.push(gen(id+1n));res.append(section('Adjacent records',adj))}
  }else{
    const ql=q.toLowerCase(),toks=ql.split(/\s+/),hits=[],N=4000;let more=false;
    for(let i=1n;i<=BigInt(N);i++){const p=gen(i),hay=`${p.name} ${p.rank} ${p.hs} ${p.desig} ${p.bio}`.toLowerCase();if(toks.every(t=>hay.includes(t))){if(hits.length>=30){more=true;break}hits.push(p)}}
    if(hits.length){res.append(section(hits.length+(more?'+':'')+' matching records',hits));if(more)res.append(h('p','','Showing the earliest 30. Add more words to narrow the search.'))}
    else{
      const sc=[];for(let i=1n;i<=1600n;i++){const p=gen(i);sc.push([sim(ql,p.name.toLowerCase()),p])}
      sc.sort((a,b)=>b[0]-a[0]);const top=sc.slice(0,8).filter(x=>x[0]>0).map(x=>x[1]);
      res.append(h('p','','No exact match for \u201C'+q+'\u201D.'));
      if(top.length)res.append(section('Closest records',top));else res.append(h('p','','Try a profile number, a Custodian name, a rank such as Warden, or a Shield Host such as Solar Watch.'));
    }
  }
  res.hidden=false;
}
qEl.addEventListener('input',()=>{clearTimeout(qt);qt=setTimeout(doSearch,180)});
$('#sf').addEventListener('submit',e=>{e.preventDefault();clearTimeout(qt);doSearch()});
$('#qc').addEventListener('click',()=>{qEl.value='';doSearch();qEl.focus()});

/* ---------- Detail view ---------- */
function showProfile(ids){
  const p=gen(BigInt(ids)),v=$('#vProf'),id=BigInt(ids);
  const nav=h('div','pnav');
  const mk2=(t,href)=>{const a=h('a','btn',t);a.href=href;return a};
  nav.append(mk2('Return to main profile','#/'),mk2('Infinite Profiles','#/infinite'));
  if(id>1n)nav.append(mk2('Previous','#/p/'+(id-1n)));
  nav.append(mk2('Next','#/p/'+(id+1n)));
  const art=h('article','panel pdet'),big=h('div','big');big.innerHTML=portrait(p);
  const info=h('div');
  info.append(h('p','kicker','Custodian personnel record'),h('h1','',p.name),h('p','bigid','\u2116 '+p.id));
  const dl=h('dl','facts');[['Rank',p.rank],['Shield Host',p.hs],['Designation',p.desig],['Homeworld','Terra']].forEach(([k,x])=>{const d=h('div');d.append(h('dt','',k),h('dd','',x));dl.append(d)});
  info.append(dl,h('p','lore',p.bio));art.append(big,info);
  const sec=(t,el)=>{const s=h('section','sec');s.append(h('h2','',t),el);return s};
  const stats=h('div','stats');[...p.stats,...p.media].forEach(([l,x])=>{const d=h('div','stat');d.append(h('b','',x),h('span','',l));stats.append(d)});
  const ach=h('div','ach');p.ach.forEach(([t,d])=>{const a=h('article','acard cu');a.append(h('span','chip custom','Archive'),h('h3','',t),h('p','',d));ach.append(a)});
  const log=h('ul','log');p.log.forEach(([d,t])=>{const li=h('li');li.append(h('time','',d),t);log.append(li)});
  const posts=h('div','ach');p.posts.forEach(t=>{const a=h('article','acard');a.append(h('p','',t));posts.append(a)});
  v.replaceChildren(nav,art,sec('Statistics and media records',stats),sec('Achievements',ach),sec('Activity records',log),sec('Generated posts',posts));
  document.title=p.name+' · \u2116 '+p.id+' — The Golden Legion';
}

/* ---------- Routing (main profile is always the entry point) ---------- */
const scrolls={};let cur='main';
function route(){
  scrolls[cur]=scrollY;
  const hs=location.hash,m=hs.match(/^#\/p\/(\d{1,1000})$/);let view='main';
  if(m){const s=m[1].replace(/^0+/,'');if(s){showProfile(s);view='prof'}}
  else if(hs==='#/infinite')view='inf';
  $('#vMain').hidden=view!=='main';$('#vInf').hidden=view!=='inf';$('#vProf').hidden=view!=='prof';
  if(view!=='prof')document.title='Adeptus Custodes — The Golden Legion Archive';
  const y=view==='prof'?0:(scrolls[view]||0);cur=view;
  requestAnimationFrame(()=>{scrollTo(0,y);if(view==='inf')pump()});
}
if(location.hash==='#/infinite')history.replaceState(null,'',location.pathname+location.search); // refresh returns to main profile
addEventListener('hashchange',route);
route();paintMain();loadPosts();

/* ---------- Ember canvas (light, paused when hidden or reduced motion) ---------- */
(()=>{
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const cv=$('#embers'),cx=cv.getContext('2d');if(!cx)return;let w,hh,ps=[];
  const size=()=>{w=cv.width=innerWidth;hh=cv.height=innerHeight};size();addEventListener('resize',size);
  const N=innerWidth<700?18:36;
  for(let i=0;i<N;i++)ps.push({x:Math.random()*w,y:Math.random()*hh,r:Math.random()*1.6+.4,v:Math.random()*.5+.15,d:Math.random()*6,c:Math.random()<.7?'212,168,67':'179,18,31'});
  let t=0;(function loop(){requestAnimationFrame(loop);if(document.hidden)return;t++;if(t%2)return;cx.clearRect(0,0,w,hh);
    for(const p of ps){p.y-=p.v;p.x+=Math.sin((p.y+p.d*50)/40)*.35;if(p.y<-5){p.y=hh+5;p.x=Math.random()*w}
      cx.fillStyle=`rgba(${p.c},${.15+.35*(p.y/hh)})`;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill()}})();
})();
})();
