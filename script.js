'use strict';
const RAW='https://raw.githubusercontent.com/mdimrankhanalpha/Adeptus-Custodes/main/';
const IMG=RAW+'file_00000000813c821196916ea95925187e.png',PURL=RAW+'Post.txt';
const $=s=>document.querySelector(s);
const h=(t,a={},...k)=>{const e=document.createElement(t);for(const x in a)x==='class'?e.className=a[x]:x==='text'?e.textContent=a[x]:x==='html'?e.innerHTML=a[x]:e.setAttribute(x,a[x]);k.flat().forEach(c=>c!=null&&e.append(c));return e};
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
 return{id,nm,rk,host,bio,des,n:count(id)}}
const TIER=[[3,12],[13,60],[61,300],[301,1500],[1501,5000]];
function count(id){const r=rng(id+'n'),x=r(),y=r(),t=TIER[x<.4?0:x<.68?1:x<.88?2:x<.97?3:4];return t[0]+Math.floor(y*(t[1]-t[0]+1))}
const ACT=['Stood vigil at','Completed a patrol of','Renewed the oath before','Reported silence from','Inspected the wards of','Escorted an envoy through','Purged a rumour of heresy in','Kept the long watch over'];
const END=['No shadow has passed.','The Emperor protects.','Nothing stirred.','The watch continues.','All oaths held.','The Golden Legion endures.'];
function comp(id,k){const r=rng(id+':'+k),x=r(),y=r(),n=(a,b)=>a+Math.floor(y*(b-a+1));
 return x<.30?[0,0,0]:x<.48?[1,0,0]:x<.62?[n(2,5),0,0]:x<.71?[0,1,0]:x<.76?[0,n(2,3),0]:x<.84?[n(1,2),1,0]:x<.90?[n(2,4),n(2,3),0]:x<.95?[0,0,1]:x<.98?[n(1,3),0,1]:[n(2,3),1,1]}
const attach=c=>{const a=[];c[0]&&a.push(c[0]+(c[0]>1?' photographs':' photograph'));c[1]&&a.push(c[1]+(c[1]>1?' recordings':' recording'));c[2]&&a.push('a vox-record');return a.length?' Attached: '+a.join(', ')+'.':''};
function postAt(id,k){const r=rng(id+':'+k+'t');r();const P=a=>a[r()*a.length|0],c=comp(id,k);
 return{c,when:'CYCLE M41.'+String(999-(k*7%1000)).padStart(3,'0')+' · RECORD '+(k+1),text:`${P(ACT)} ${P(PL)}. ${P(END)}${r()<.5?' '+P(OA):''}${attach(c)}`}}
let AC,playing;
function chant(box,btn,seed){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 if(playing){const p=playing;playing=null;p.g.gain.value=0;p.o.forEach(o=>{try{o.stop()}catch{}});p.box.classList.remove('on');p.btn.textContent='▶';if(p.box===box)return}
 AC=AC||new C();AC.resume&&AC.resume();const g=AC.createGain(),t=AC.currentTime,r=rng(seed),b=110+(r()*5|0)*14,
 o=[1,1.5,2,2.25].map((m,i)=>{const x=AC.createOscillator();x.type=i%2?'triangle':'sine';x.frequency.value=b*m*(1+(r()-.5)*.01);x.connect(g);x.start(t);x.stop(t+8);return x});
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+1.5);g.gain.linearRampToValueAtTime(0,t+8);g.connect(AC.destination);
 box.classList.add('on');btn.textContent='❚❚';const me={g,o,box,btn};playing=me;o[0].onended=()=>{if(playing===me)playing=null;box.classList.remove('on');btn.textContent='▶'}}
const CAPS=[['Nebula survey, Segmentum Solar','Warp-lit nebula, Ultima','Stellar cartography record'],['Battle-barge squadron','Fleet muster above Terra','Imperial Navy convoy'],['Terra at dusk','Palace spires, Himalazia','Orbital view of Terra'],['Corridor of the Inner Palace','Gallery of Oaths','Eternity Gate approach'],['Purge in progress','Burning hive-ruins','Field report'],['The Golden Throne','Throne-room vigil','Sanctum watch'],['Armoury of Spears','Banner hall','Relic gallery'],['Aquila relic','Oathseal of the Host','Ceremonial emblem'],['Warp storm sighting','Webway threshold','Immaterium disturbance'],['Personal portrait','Ceremonial armour study','Guard on duty']];
const stars=(r,n,h=160)=>[...Array(n)].map(()=>`<circle cx="${r()*240|0}" cy="${r()*h|0}" r="${(.2+r()*.9).toFixed(1)}" fill="#fff" opacity="${(.3+r()*.7).toFixed(2)}"/>`).join('');
const cl=(r,u,n)=>[...Array(n)].map(()=>`<ellipse cx="${r()*240|0}" cy="${r()*160|0}" rx="${40+r()*70|0}" ry="${20+r()*40|0}" fill="url(#${u}n${r()*3|0})" transform="rotate(${r()*180|0} 120 80)"/>`).join('');
const ship=(r,u,x,y,s)=>`<g transform="translate(${x} ${y}) rotate(${r()*16-8|0}) scale(${s.toFixed(2)})"><path d="M-30 0L-22-5-8-6 18-3 30 0 18 3-8 6-22 5Z" fill="#14090b" stroke="#d5a13b" stroke-width=".6"/><path d="M-12-6L-10-15-8-6M2-6L4-17 6-6M12-4L14-11 16-4" fill="#14090b" stroke="#d5a13b" stroke-width=".5"/><path d="M-22-5L18-3" stroke="#ffd477" stroke-width=".6" opacity=".7"/><circle cx="-31" r="5" fill="url(#${u}c)"/><circle cx="-30" r="1.6" fill="#ffb347"/></g>`;
const wings=(y,len,k)=>fth(120,y,k,len,-1,'#2a1a08',3.2)+fth(120,y,k,len,1,'#2a1a08',3.2)+fth(120,y,k,len,-1,'#ffd477',1.7)+fth(120,y,k,len,1,'#ffd477',1.7);
const DF=u=>`<defs>${[['a','#ffd477','#ffd477',.9],['c','#ff3040','#9D1020',.8],['n0','#c0182b','#c0182b',.9],['n1','#d5a13b','#d5a13b',.8],['n2','#7a2aa0','#7a2aa0',.8]].map(([i,a,b,o])=>`<radialGradient id="${u}${i}"><stop offset="0" stop-color="${a}" stop-opacity="${o}"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient>`).join('')}<radialGradient id="${u}p" cx=".35" cy=".3"><stop offset="0" stop-color="#6a2a1a"/><stop offset="1" stop-color="#0a0305"/></radialGradient><linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd477"/><stop offset=".5" stop-color="#d5a13b"/><stop offset="1" stop-color="#69421F"/></linearGradient><linearGradient id="${u}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0306"/><stop offset="1" stop-color="#b01a28"/></linearGradient><radialGradient id="${u}v"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient><g id="${u}G"><path d="M-5 0L-6-20H6L5 0Z" fill="#d5a13b"/><path d="M-9-18Q0-22 9-18L7-12H-7Z" fill="#b8892c"/><circle cy="-25" r="5" fill="#e6b84e"/><path d="M-1-30Q-8-40-14-28Q-6-32-1-26Z" fill="#9D1020"/><rect x="-2.6" y="-26" width="5.2" height="1.4" fill="#ff3030"/><path d="M9 4V-44" stroke="#8a6a3a" stroke-width="1.6"/><path d="M9-44l-2.4-6h4.8z" fill="#ffd477"/></g></defs>`;
const SC=[
 (r,u)=>`<rect width="240" height="160" fill="#05030a"/>${cl(r,u,7)}${stars(r,110)}<circle cx="${60+r()*120|0}" cy="${40+r()*80|0}" r="16" fill="url(#${u}a)"/>`,
 (r,u)=>`<rect width="240" height="160" fill="#05030a"/>${cl(r,u,4)}${stars(r,70)}<circle cx="${r()*240|0}" cy="190" r="95" fill="url(#${u}p)" stroke="#d5a13b" stroke-opacity=".5"/>${[...Array(3+(r()*3|0))].map(()=>ship(r,u,20+r()*200|0,20+r()*90|0,.5+r()*.9)).join('')}`,
 (r,u)=>`<rect width="240" height="160" fill="#07030a"/><rect y="60" width="240" height="100" fill="#3a0a12" opacity=".5"/>${stars(r,60,70)}<circle cx="120" cy="120" r="70" fill="url(#${u}a)" opacity=".5"/><circle cx="120" cy="250" r="140" fill="url(#${u}p)" stroke="#ff8a3a" stroke-opacity=".6" stroke-width="2"/>${[...Array(70)].map(()=>`<circle cx="${r()*240|0}" cy="${118+r()*40|0}" r=".6" fill="#ffd477" opacity=".7"/>`).join('')}${[...Array(9)].map((_,i)=>{const x=60+i*15+r()*6|0,h=12+r()*34|0;return`<path d="M${x} 134V${134-h}l2-8 2 8V134" fill="#07040a" stroke="#d5a13b" stroke-width=".3"/>`}).join('')}`,
 (r,u)=>`<rect width="240" height="160" fill="#120805"/><path d="M0 160H240L150 92H90Z" fill="#2a1608"/><path d="M0 0L120 70M240 0L120 70" stroke="#d5a13b" stroke-opacity=".25"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${i*40} 160L120 90" stroke="#d5a13b" stroke-opacity=".15"/>`).join('')}${[4,3,2,1,0].map(k=>{const w=16-k*2.6,x=14+k*20,y0=4+k*10,y1=160-k*14,o=(.95-k*.08).toFixed(2);return`<rect x="${x}" y="${y0}" width="${w}" height="${y1-y0}" fill="url(#${u}g)" opacity="${o}"/><rect x="${240-x-w}" y="${y0}" width="${w}" height="${y1-y0}" fill="url(#${u}g)" opacity="${o}"/>`}).join('')}<ellipse cx="120" cy="88" rx="34" ry="30" fill="url(#${u}a)"/>${[0,1,2,3].map(k=>{const q=(.55-k*.1).toFixed(2);return`<use href="#${u}G" transform="translate(${66+k*11} ${150-k*15}) scale(${q})"/><use href="#${u}G" transform="translate(${174-k*11} ${150-k*15}) scale(-${q} ${q})"/>`}).join('')}`,
 (r,u)=>`<rect width="240" height="160" fill="url(#${u}k)"/><circle cx="${60+r()*120|0}" cy="100" r="60" fill="url(#${u}c)"/>${[...Array(6)].map(()=>`<ellipse cx="${r()*240|0}" cy="${10+r()*70|0}" rx="${30+r()*40|0}" ry="${10+r()*16|0}" fill="#000" opacity=".35"/>`).join('')}${[...Array(8)].map((_,i)=>{const x=i*32+r()*14|0,y=70+r()*40|0;return`<path d="M${x} 130V${y}l5-12 5 12V130" fill="#050203"/>`}).join('')}${[0,1].map(()=>`<circle cx="${30+r()*180|0}" cy="${90+r()*30|0}" r="22" fill="url(#${u}a)"/>`).join('')}<rect y="128" width="240" height="32" fill="#050203"/>${[...Array(6)].map((_,i)=>`<use href="#${u}G" transform="translate(${20+i*38+r()*10|0} ${152+i%2*4}) scale(.9)"/>`).join('')}${[...Array(24)].map(()=>`<circle cx="${r()*240|0}" cy="${r()*150|0}" r=".8" fill="#ffb347" opacity=".7"/>`).join('')}`,
 (r,u)=>`<rect width="240" height="160" fill="#0b0508"/><circle cx="120" cy="70" r="62" fill="url(#${u}a)" opacity=".7"/><circle cx="120" cy="70" r="56" fill="none" stroke="#d5a13b" stroke-opacity=".5" stroke-dasharray="2 4" stroke-width="2"/>${wings(62,78,9)}<path d="M98 150L102 70Q120 40 138 70L142 150Z" fill="url(#${u}g)" stroke="#2a1a08"/><path d="M110 150V80Q120 62 130 80V150" fill="#43070E"/><path d="M80 150h80v6H80zM70 156h100v4H70z" fill="#d5a13b"/><use href="#${u}G" transform="translate(62 150) scale(1.1)"/><use href="#${u}G" transform="translate(178 150) scale(-1.1 1.1)"/>${[...Array(14)].map(()=>`<circle cx="${r()*240|0}" cy="${100+r()*55|0}" r="1" fill="#ffb347" opacity=".7"/>`).join('')}`,
 (r,u)=>`<rect width="240" height="160" fill="#150a08"/><rect width="240" height="160" fill="url(#${u}k)" opacity=".25"/>${[0,1,2,3,4].map(i=>{const x=14+i*46;return`<path d="M${x} 0h30v100l-15-14-15 14z" fill="#7a0c18" stroke="#d5a13b" stroke-width="1.2"/>${fth(x+15,36,4,10,-1,'#ffd477',1.2)}${fth(x+15,36,4,10,1,'#ffd477',1.2)}<circle cx="${x+15}" cy="34" r="3" fill="#ffd477"/>`}).join('')}<rect y="130" width="240" height="30" fill="url(#${u}g)" opacity=".35"/>${[...Array(12)].map((_,i)=>`<path d="M${12+i*20} 150V70" stroke="#8a6a3a" stroke-width="1.4"/><path d="M${12+i*20} 70l-2.4 8h4.8z" fill="#ffd477"/>`).join('')}`,
 (r,u)=>`<rect width="240" height="160" fill="#14040a"/><circle cx="120" cy="80" r="90" fill="url(#${u}c)"/><g fill="#d5a13b" opacity=".12">${[...Array(10)].map((_,i)=>{const a=i*.63;return`<path d="M120 80L${(120+260*Math.cos(a)).toFixed(0)} ${(80+260*Math.sin(a)).toFixed(0)}L${(120+260*Math.cos(a+.1)).toFixed(0)} ${(80+260*Math.sin(a+.1)).toFixed(0)}Z"/>`}).join('')}</g><circle cx="120" cy="80" r="56" fill="none" stroke="#ffd477" stroke-width="3" stroke-dasharray="3 2.4"/>${wings(74,70,10)}<path d="M120 52l8 18-5 36h-6l-5-36z" fill="url(#${u}g)" stroke="#2a1a08"/><circle cx="120" cy="50" r="6" fill="url(#${u}g)" stroke="#2a1a08"/><circle cx="120" cy="82" r="3.4" fill="#ff3040"/>`,
 (r,u)=>`<rect width="240" height="160" fill="#08030c"/>${cl(r,u,5)}${[...Array(10)].map((_,i)=>`<ellipse cx="120" cy="80" rx="${20+i*12}" ry="${10+i*6}" transform="rotate(${i*17+r()*30|0} 120 80)" fill="none" stroke="${i%2?'#a02a9a':'#e0203a'}" stroke-opacity=".4" stroke-width="1.4"/>`).join('')}<circle cx="120" cy="80" r="22" fill="url(#${u}a)"/>${[0,1].map(()=>{let x=r()*240|0,y=0,d='M'+x+' 0';while(y<160){y+=14+r()*16;x+=r()*30-15;d+='L'+(x|0)+' '+(y|0)}return`<path d="${d}" stroke="#ffe0f0" stroke-width=".8" fill="none" opacity=".7"/>`}).join('')}${stars(r,40)}`];
function shot(seed){const r=rng(seed+'z'),P=a=>a[r()*a.length|0],k=r()<.22?9:r()*9|0,cap=P(CAPS[k]);
 if(k===9){const vb=P(['0 0 200 240','55 22 90 108','28 84 144 156','60 100 80 96']);return{cap,svg:portrait(seed).replace('<svg viewBox="0 0 200 240"','<svg preserveAspectRatio="xMidYMid slice" viewBox="'+vb+'"')}}
 const u='s'+U++;return{cap,svg:`<svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 240 160" role="img" aria-label="${cap}">${DF(u)}${SC[k](r,u)}<rect width="240" height="160" fill="url(#${u}v)"/></svg>`}}
const pic=seed=>shot(seed).svg;
function vidEl(s){const b=h('button',{type:'button',class:'pb','aria-label':'Play archive recording',text:'▶'}),v=h('div',{class:'vid'},h('div',{html:pic(s)}),b,h('small',{text:'ARCHIVE RECORDING · 0:12'}),h('div',{class:'bar'},h('i')));
 b.onclick=()=>{const on=v.classList.toggle('on');b.textContent=on?'❚❚':'▶';if(on)setTimeout(()=>{v.classList.remove('on');b.textContent='▶'},12000)};return v}
function audEl(s){const r=rng(s+'a'),b=h('button',{type:'button',class:'pb','aria-label':'Play vox-record',text:'▶'}),n=44,
 bars=[...Array(n)].map((_,i)=>{const e=Math.pow(Math.sin(Math.PI*(i+.5)/n),.6),q=Math.max(3,(.25+r()*.75)*e*30);return`<rect x="${(i*2.9).toFixed(1)}" y="${(16-q/2).toFixed(1)}" width="1.9" height="${q.toFixed(1)}" rx=".95" fill="#D5A13B"/>`}).join(''),
 a=h('div',{class:'aud'},b,h('span',{class:'wave',html:`<svg viewBox="0 0 128 32" preserveAspectRatio="none">${bars}</svg>`}),h('small',{text:'VOX-RECORD · 0:08'}),h('div',{class:'bar'},h('i')));b.onclick=()=>chant(a,b,s);return a}
function gmedia(o,id,k){const[p,v,a]=o.c;if(!p&&!v&&!a)return null;const d=h('div',{class:'media'}),s=id+'#'+k,it=[];
 for(let i=0;i<p;i++){const o=shot(s+'.'+i);it.push(h('div',{class:'ph',html:o.svg,title:o.cap},h('small',{class:'cap',text:o.cap})))};for(let i=0;i<v;i++)it.push(vidEl(s+'v'+i));if(rng(s+'o')()<.5)it.reverse();
 if(it.length>1)d.append(h('div',{class:'mos'+(it.length%2?' odd':'')},...it));else if(it.length)d.append(it[0]);
 if(a)d.append(audEl(s));return d}
function gpost(id,k){const o=postAt(id,k),e=post(o.text,o.when),m=gmedia(o,id,k);if(m)e.append(m);return e}

/* ---------- procedural SVG portrait ---------- */
let U=0;
const fth=(cx,cy,n,len,d,c,w)=>{let s='';for(let i=0;i<n;i++)s+=`<path d="M${cx} ${cy+i*2}Q${cx+d*len*.45} ${cy-9+i*2.4} ${cx+d*(6+i*len/n)} ${cy-5+i*3.4}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;return s};
const BGC=[['#6a4414','#140b05'],['#241216','#050405'],['#9a1020','#1a0306'],['#12090d','#340c14'],['#b88530','#2a1a08'],['#1d0a0e','#060304']];
function portrait(id,sz){const r=rng(id+'p'),P=a=>a[r()*a.length|0],u='p'+U++,hue=P([37,39,41,43,45]),L=P([52,56,60]),
 g1=`hsl(${hue} 78% ${L+16}%)`,g2=`hsl(${hue} 68% ${L}%)`,g3=`hsl(${hue} 60% ${L-22}%)`,pl=P(['#9D1020','#c0182b','#7a0c18','#b5121f']),gem=P(['#d4142a','#ff3b30','#b50d22']),
 bg=r()*6|0,sw=28+(r()*12|0),rx=sw+14,hs=r()*4|0,sh=r()*4|0,wp=r()*4|0,pst=r()*3|0,flip=r()<.5,F=`url(#${u}g)`,H=`url(#${u}h)`,N=`url(#${u}n)`,K='#2a1a08',cx=100-rx,wx=cx-4,FT=flip?'translate(200 0) scale(-1 1)':'';
 const S=`url(#${u}d)`,tp=`M${100-sw} 126Q100 106 ${100+sw} 126L${108-sw} 190L${114-sw} 240H${86+sw}L${92+sw} 190Z`;
 const rays=`<g fill="${g1}" opacity=".13">${[...Array(9)].map((_,i)=>{const a=i*.7,f=t=>(100+240*Math.cos(t)).toFixed(0)+' '+(92+240*Math.sin(t)).toFixed(0);return`<path d="M100 92L${f(a)}L${f(a+.1)}Z"/>`}).join('')}</g>`;
 const laurel=`<g fill="${g1}" opacity=".85">${[0,1,2,3,4,5].map(i=>{const x=79+i*1.1,y=60+i*6.5,a=-28+i*7;return`<ellipse cx="${x}" cy="${y}" rx="1.4" ry="3.6" transform="rotate(${a} ${x} ${y})"/><ellipse cx="${200-x}" cy="${y}" rx="1.4" ry="3.6" transform="rotate(${-a} ${200-x} ${y})"/>`}).join('')}</g>`;
 const D=[`<rect x="6" y="36" width="16" height="204" fill="${g3}" opacity=".5"/><rect x="178" y="36" width="16" height="204" fill="${g3}" opacity=".5"/><path d="M6 36h16M178 36h16" stroke="${g1}" stroke-width="4"/><path d="M22 70Q100-20 178 70" fill="none" stroke="${g1}" opacity=".4" stroke-width="3"/>`,
 `<path d="M20 240V90l12-48 12 48v150M156 240V90l12-48 12 48v150M60 240V120l10-34 10 34v120" fill="#000" opacity=".55"/>`,
 `<circle cx="50" cy="50" r="46" fill="#ff3040" opacity=".18"/><path d="M0 196Q50 164 100 190T200 180V240H0z" fill="#000" opacity=".55"/><path d="M130 200l8-60 8 60M165 200l6-44 6 44" stroke="#000" stroke-width="5" opacity=".6"/>`,
 `<path d="M0 200L100 150L200 200M0 224L100 170L200 224" stroke="${g1}" opacity=".25" fill="none"/><path d="M100 0V240M50 0L90 240M150 0L110 240" stroke="${g1}" opacity=".12"/>`,
 `<path d="M14 0v240M46 0v240M154 0v240M186 0v240" stroke="${g1}" opacity=".25" stroke-width="6"/><path d="M0 40h200" stroke="${g1}" opacity=".3" stroke-width="4"/>`,
 `<path d="M0 240L120 0M60 240L180 0M-40 240L80 0" stroke="${g3}" opacity=".3" stroke-width="9"/><path d="M12 0h22v70l-11-12-11 12zM166 0h22v70l-11-12-11 12z" fill="${pl}" opacity=".6"/>`][bg];
 const emb=[...Array(7)].map(()=>`<circle cx="${r()*200|0}" cy="${60+r()*170|0}" r="${(.6+r()*1.2).toFixed(1)}" fill="#ffb347" opacity=".6"/>`).join('');
 const pb=`<path d="M100 36C58-4 18 30 26 104C38 72 58 56 92 50Z" fill="#43070E"/><path d="M100 36C68 2 34 32 38 94C50 72 66 58 96 48Z" fill="${pl}"/><path d="M100 36C80 10 52 36 50 78C60 62 76 52 98 46Z" fill="#e03a48" opacity=".75"/>`+[...Array(8)].map(()=>`<path d="M${94+r()*6|0} 44Q${60+r()*20|0} ${10+r()*30|0} ${22+r()*34|0} ${50+r()*60|0}" stroke="#ff5060" stroke-width=".7" fill="none" opacity=".6"/>`).join('');
 const up=`<path d="M100 40C76-14 46 4 54 44C68 26 86 30 96 50Z" fill="${pl}"/><path d="M100 40C124-14 154 4 146 44C132 26 114 30 104 50Z" fill="#7a0c18"/><path d="M100 38C86-10 114-10 100 38Z" fill="#e03a48" opacity=".8"/>`;
 const plume=`<g class="pl">${pst==2?up:`<g transform="${pst==1?'translate(200 0) scale(-1 1)':''}">${pb}</g>`}</g>`;
 const pd=[`M${cx-26} 152Q${cx-30} 110 ${cx} 110Q${cx+24} 110 ${cx+22} 154Z`,`M${cx-28} 154L${cx-20} 114L${cx+8} 106L${cx+24} 154Z`,`M${cx-26} 152Q${cx-30} 108 ${cx} 108Q${cx+24} 108 ${cx+22} 154Z`,`M${cx-24} 156Q${cx-36} 116 ${cx-6} 102Q${cx+24} 106 ${cx+22} 156Z`][sh];
 const pauld=`<path d="${pd}" fill="${H}" stroke="${K}" stroke-width="1.5"/><path d="${pd}" fill="${N}" opacity=".55"/><path d="${pd}" fill="${S}"/><path d="${pd}" fill="none" stroke="${g1}" stroke-width="1.2" opacity=".8"/>${[0,1,2,3].map(i=>`<circle cx="${cx-17+i*9}" cy="${151-(i%3?0:2)}" r="1" fill="${g1}"/>`).join('')}${sh==2?`<path d="M${cx-24} 170Q${cx-26} 146 ${cx} 146Q${cx+22} 146 ${cx+20} 172Z" fill="${H}" stroke="${K}"/>`:''}${fth(cx+6,126,6,20,-1,K,3.4)}${fth(cx+6,126,6,20,-1,g1,1.8)}<circle cx="${cx-2}" cy="140" r="11" fill="${pl}" stroke="${g1}" stroke-width="1.6"/><circle cx="${cx-2}" cy="140" r="9" fill="none" stroke="${g1}" stroke-width="1.6" stroke-dasharray="1.6 1.2"/><use href="#${u}k" transform="translate(${cx-2} 140) scale(.46)"/><circle cx="${cx+8}" cy="118" r="3" fill="${gem}" stroke="${g1}"/><path d="M${cx+14} 152v28" stroke="${g1}"/><rect x="${cx+8}" y="160" width="12" height="17" fill="#e9dfc8" stroke="${K}" stroke-width=".6"/><path d="M${cx+10} 164h8M${cx+10} 168h8M${cx+10} 172h5" stroke="#8a6a3a" stroke-width=".6"/><circle cx="${cx+14}" cy="179" r="3.4" fill="${pl}" stroke="${g1}"/>`;
 const bands=[62,100,140,190,226].map(y=>`<rect x="29" y="${y}" width="10" height="4" rx="1" fill="${F}" stroke="${K}" stroke-width=".5"/>`).join('');
 const shaft=`<rect x="31.5" y="40" width="5" height="200" fill="#1c1c20" stroke="#000" stroke-width=".5"/><rect x="33" y="40" width="1.2" height="200" fill="#fff" opacity=".15"/>${bands}<circle cx="34" cy="80" r="6.5" fill="${F}" stroke="${K}"/><use href="#${u}k" transform="translate(34 80) scale(.3)"/>`;
 const W=[`${shaft}<path d="M34 2Q46 24 40 46H28Q22 24 34 2Z" fill="url(#${u}s)" stroke="#222"/><path d="M34 8V44" stroke="${g1}"/>${fth(34,48,5,16,-1,g1,2)}${fth(34,48,5,16,1,g1,2)}<circle cx="34" cy="51" r="6.5" fill="${F}" stroke="${K}"/><use href="#${u}k" transform="translate(34 51) scale(.3)"/>`,
 `${shaft}<path d="M22 56L20 8L30-2L46 8L42 56Z" fill="url(#${u}s)" stroke="${g1}" stroke-width="1.6"/><path d="M34 0V56" stroke="${g3}"/><path d="M21 22l-4 4 4 4M43 22l4 4-4 4" stroke="${g2}" fill="none"/><rect x="24" y="56" width="20" height="7" rx="2" fill="${F}" stroke="${K}"/><circle cx="34" cy="59.5" r="2.6" fill="${gem}"/>`,
 `${shaft}<path d="M32 30Q8 20 12 66Q22 54 32 58Z" fill="url(#${u}s)" stroke="${g1}" stroke-width="1.4"/><path d="M36 30Q60 20 56 66Q46 54 36 58Z" fill="url(#${u}s)" stroke="${g1}" stroke-width="1.4"/><path d="M34 6L40 34H28Z" fill="${g1}"/><circle cx="34" cy="46" r="5" fill="${gem}" stroke="${g1}" stroke-width="1.5"/>`,
 `${shaft}<circle cx="34" cy="22" r="26" fill="url(#${u}e)" opacity=".5" class="eye"/><path d="M34 0L52 20L44 42L34 38L24 42L16 20Z" fill="url(#${u}s)" stroke="${g1}"/><path d="M34 0L52 20L44 42L34 38L24 42L16 20Z" fill="none" stroke="#ff3040" stroke-width="1.2" class="eye"/><rect x="26" y="42" width="16" height="7" rx="2" fill="${F}" stroke="${K}"/><circle cx="34" cy="26" r="3" fill="${gem}"/>`][wp];
 const arm=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}Q${x2} ${y1+6} ${x2} ${y2}" stroke="${K}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M${x1} ${y1}Q${x2} ${y1+6} ${x2} ${y2}" stroke="${H}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M${x2-6} ${y2-14}h12M${x2-6} ${y2-8}h12" stroke="${g1}" opacity=".8"/>`;
 const fist=(x,y)=>`<rect x="${x-11}" y="${y-10}" width="22" height="20" rx="5" fill="${F}" stroke="${K}" stroke-width="1.5"/><path d="M${x-11} ${y-3}h22M${x-11} ${y+3}h22" stroke="${K}" opacity=".7"/><rect x="${x-11}" y="${y-10}" width="22" height="20" rx="5" fill="${S}"/><rect x="${x-9}" y="${y-18}" width="18" height="8" rx="2" fill="${H}" stroke="${K}"/><path d="M${x-9} ${y-14}h18" stroke="${g1}" opacity=".8"/>`;
 const eagle=`${fth(100,150,8,sw-6,-1,K,3.4)}${fth(100,150,8,sw-6,1,K,3.4)}${fth(100,150,8,sw-6,-1,g1,1.8)}${fth(100,150,8,sw-6,1,g1,1.8)}${fth(100,160,6,sw-18,-1,g2,1.5)}${fth(100,160,6,sw-18,1,g2,1.5)}<path d="M100 138l7 12-4 24h-6l-4-24z" fill="${F}" stroke="${K}"/><circle cx="100" cy="137" r="4.5" fill="${F}" stroke="${K}"/><path d="M104 137l5 2-5 2" fill="${g1}"/><path d="M96 176l-4 10M100 176v12M104 176l4 10" stroke="${g1}" stroke-width="2"/><circle cx="100" cy="156" r="3.2" fill="${gem}" stroke="${g1}"/>`;
 const hm=['M75 104Q73 52 100 49Q127 52 125 104L121 110H79Z','M77 106L78 64L100 46L122 64L123 106L119 111H81Z','M73 108Q70 58 100 52Q130 58 127 108L122 113H78Z','M79 109L75 72Q100 38 125 72L121 109L117 112H83Z'][hs];
 const crest=hs%2?`<path d="M95 48L100 12L105 48Z" fill="${F}" stroke="${K}"/><path d="M100 18V46" stroke="${pl}" stroke-width="1.6"/>`:`<path d="M93 50h14l-2-10H95z" fill="${F}" stroke="${K}"/><path d="M100 22l-5 18h10z" fill="${g1}" stroke="${K}"/>`;
 const slits=[0,1,2,3,4,5].map(i=>`<path d="M${88+i*4.8} 93v11" stroke="#050203" stroke-width="1.4"/>`).join('');
 return`<svg viewBox="0 0 200 240" ${sz?`width="${sz}" `:''}role="img" aria-label="Custodian portrait ${id}"><defs>
<linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${BGC[bg][0]}"/><stop offset="1" stop-color="${BGC[bg][1]}"/></linearGradient>
<linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g1}"/><stop offset=".35" stop-color="${g2}"/><stop offset=".62" stop-color="${g3}"/><stop offset="1" stop-color="${g2}"/></linearGradient>
<linearGradient id="${u}h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${g3}"/><stop offset=".3" stop-color="${g1}"/><stop offset=".6" stop-color="${g2}"/><stop offset="1" stop-color="${g3}"/></linearGradient>
<linearGradient id="${u}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#55555c"/><stop offset=".4" stop-color="#d8d4ca"/><stop offset="1" stop-color="#3a3a40"/></linearGradient>
<radialGradient id="${u}e"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#ff4040"/><stop offset="1" stop-color="#f00" stop-opacity="0"/></radialGradient>
<radialGradient id="${u}r" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="${pl}" stop-opacity=".6"/><stop offset="1" stop-color="${pl}" stop-opacity="0"/></radialGradient>
<radialGradient id="${u}v"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient>
<pattern id="${u}n" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 3.5Q1.7 0 3.5 3.5T7 3.5M3.5 0v7" stroke="#1a0d04" stroke-width=".5" fill="none"/></pattern>
<linearGradient id="${u}d" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
<pattern id="${u}m" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 2.5h5M2.5 0v5M0 0l5 5" stroke="#fff3c0" stroke-width=".25"/></pattern>
<g id="${u}k"><path d="M-9 -2C-10 -12 -5 -14.5 0 -14.5C5 -14.5 10 -12 9 -2C9 2 7 4 6 6V9H-6V6C-7 4-9 2-9 -2Z" fill="#eadfc4" stroke="#3a2a14" stroke-width=".8"/><path d="M9 -2C10 -12 5 -14.5 0 -14.5V9H6V6C7 4 9 2 9 -2Z" fill="#6b5330" opacity=".3"/><path d="M-8 -6Q-4 -9 -1 -6M1 -6Q4 -9 8 -6" stroke="#3a2a14" stroke-width=".7" fill="none"/><ellipse cx="-4" cy="-1" rx="3.3" ry="3.7" fill="#100804"/><ellipse cx="4" cy="-1" rx="3.3" ry="3.7" fill="#100804"/><circle cx="-4" cy="-1" r=".9" fill="#c0182b"/><circle cx="4" cy="-1" r=".9" fill="#c0182b"/><path d="M0 2.4L-2 6.4H2Z" fill="#100804"/><path d="M-8.5 3Q-7.5 6.5 -5 7.5M8.5 3Q7.5 6.5 5 7.5" stroke="#8a7650" stroke-width=".8" fill="none"/><path d="M3 -14l-1 4 2 2" stroke="#3a2a14" stroke-width=".5" fill="none"/><rect x="-5.5" y="9" width="11" height="5" rx="1.2" fill="#eadfc4" stroke="#3a2a14" stroke-width=".6"/><path d="M-2.7 9v5M0 9v5M2.7 9v5M-5.5 11.5h11" stroke="#3a2a14" stroke-width=".5"/><path d="M-5 14Q0 17 5 14" stroke="#3a2a14" stroke-width=".7" fill="none"/></g><g id="${u}pd">${pauld}</g></defs>
<rect width="200" height="240" fill="url(#${u}b)"/><circle cx="100" cy="100" r="95" fill="url(#${u}r)"/>${D}${rays}
<circle cx="100" cy="92" r="76" fill="none" stroke="${g1}" opacity=".3" stroke-width="2"/><circle cx="100" cy="92" r="68" fill="none" stroke="${g2}" opacity=".35" stroke-dasharray="2 5" stroke-width="3"/>
<g opacity=".4">${fth(100,16,7,40,-1,g1,2)}${fth(100,16,7,40,1,g1,2)}</g>${emb}${plume}
<path d="M${100-sw-26} 240L${100-sw-6} 118Q100 98 ${100+sw+6} 118L${100+sw+26} 240Z" fill="#43070E"/><path d="M${100-sw-12} 240L${100-sw+2} 130M${100+sw+12} 240L${100+sw-2} 130M${100-sw-20} 230L${100-sw-4} 140" stroke="#7a0c18" stroke-width="2" opacity=".7"/><path d="M${100-sw-6} 200L${100-sw+6} 150M${100+sw+6} 200L${100+sw-6} 150" stroke="#c01c30" stroke-width="1.2" opacity=".35"/>
<g transform="${FT}">${arm(100+rx-2,150,152,198)}${fist(152,204)}</g>
<path d="M${100-sw} 126Q100 106 ${100+sw} 126L${108-sw} 190L${114-sw} 240H${86+sw}L${92+sw} 190Z" fill="${F}" stroke="${K}" stroke-width="1.5"/><path d="M${100-sw} 126Q100 106 ${100+sw} 126L${108-sw} 190L${114-sw} 240H${86+sw}L${92+sw} 190Z" fill="${N}" opacity=".5"/><path d="${tp}" fill="url(#${u}m)" opacity=".22"/><path d="${tp}" fill="${S}"/><path d="${tp}" fill="none" stroke="#fff3c0" stroke-width=".8" opacity=".35" transform="translate(-.8 -.8)"/>
${eagle}
${[200,212,224].map(y=>`<rect x="${112-sw}" y="${y}" width="${2*sw-24}" height="9" rx="3" fill="${F}" stroke="${K}"/>`).join('')}
<rect x="${106-sw}" y="188" width="${2*sw-12}" height="8" fill="${F}" stroke="${K}"/><circle cx="100" cy="196" r="13" fill="${g3}" stroke="${g1}" stroke-width="1.5"/><circle cx="100" cy="196" r="10.5" fill="none" stroke="${g1}" stroke-width="2.6" stroke-dasharray="2 1.6"/><use href="#${u}k" transform="translate(100 196) scale(.6)"/>
<path d="M90 214h20l-4 26h-12z" fill="${pl}" stroke="${K}"/>
<use href="#${u}pd"/><use href="#${u}pd" transform="translate(200 0) scale(-1 1)"/>
<g transform="${FT}"><g transform="translate(${wx-34} 0)">${W}</g>${arm(cx,152,wx,172)}${fist(wx,172)}</g>
<path d="M82 112Q100 103 118 112L124 128Q100 119 76 128Z" fill="${H}" stroke="${K}"/><circle cx="100" cy="119" r="3" fill="${gem}" stroke="${g1}"/>
<path d="${hm}" fill="${H}" stroke="${K}" stroke-width="1.5"/><path d="${hm}" fill="${N}" opacity=".6"/><path d="${hm}" fill="${S}"/><path d="${hm}" fill="none" stroke="#fff3c0" stroke-width=".8" opacity=".4" transform="translate(-.8 -.8)"/>${laurel}<path d="M100 49V80M88 58Q82 76 83 98" stroke="${g1}" stroke-width="1.6" fill="none" opacity=".8"/>${crest}
<path d="M76 74Q100 67 124 74V81Q100 76 76 81Z" fill="${F}" stroke="${K}"/><circle cx="100" cy="72" r="2.6" fill="${gem}" stroke="${g1}"/>
<path d="M80 81Q100 76 120 81L118 89Q100 85 82 89Z" fill="#050203"/>
<circle cx="91" cy="84" r="9" fill="url(#${u}e)" class="eye"/><circle cx="109" cy="84" r="9" fill="url(#${u}e)" class="eye"/><ellipse cx="91" cy="84" rx="4" ry="1.7" fill="#ff5050"/><ellipse cx="109" cy="84" rx="4" ry="1.7" fill="#ff5050"/><path d="M62 84h76" stroke="#ff4040" opacity=".3" stroke-width=".8" class="eye"/>
<path d="M76 84L82 90L85 109L79 107Z" fill="${g3}" stroke="${K}"/><path d="M124 84L118 90L115 109L121 107Z" fill="${g3}" stroke="${K}"/>
<path d="M82 90Q100 86 118 90L115 106Q100 112 85 106Z" fill="${F}" stroke="${K}"/><path d="M82 90Q100 86 118 90L115 106Q100 112 85 106Z" fill="${S}"/>${slits}
<circle cx="76" cy="92" r="4.2" fill="${F}" stroke="${K}"/><circle cx="124" cy="92" r="4.2" fill="${F}" stroke="${K}"/><circle cx="76" cy="92" r="1.6" fill="${gem}"/><circle cx="124" cy="92" r="1.6" fill="${gem}"/>
<ellipse cx="40" cy="236" rx="70" ry="14" fill="${pl}" opacity=".35"/><ellipse cx="170" cy="238" rx="60" ry="12" fill="#ff5060" opacity=".15"/><rect width="200" height="240" fill="url(#${u}v)"/></svg>`}
/* ---------- posts (Post.txt) ---------- */
const parse=t=>{t=t.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').replace(/[\uFF04\uFE69]/g,'$').replace(/\u200B/g,'').replace(/[\u00A0\u2028\u2029]/g,' ');
 return t.split('\n').map(l=>l.replace(/^\s*\$(?!\d)/,'\u0001').replace(/(^|\D)\$\s*$/,'$1\u0001').replace(/(\s)\$(\s)/g,'$1\u0001$2')).join('\n').split('\u0001').map(x=>x.trim()).filter(Boolean)};
const URLRE=/https?:\/\/[^\s<>"']+/g,IMGX=/\.(png|jpe?g|gif|webp|avif|svg)$/i,VIDX=/\.(mp4|webm|ogv|mov)$/i,AUDX=/\.(mp3|wav|ogg|m4a|flac|aac)$/i;
const REL=/(^|\s)((?!https?:)[^\s<>"']+\.(?:png|jpe?g|gif|webp|avif|svg|mp4|webm|ogv|mov|mp3|wav|ogg|m4a|flac|aac))(?=$|[\s.,;:!?)])/gi,rel=t=>t.replace(REL,(m,p,f)=>p+RAW+encodeURI(f.replace(/^\.?\//,'')));
function classify(raw){raw=raw.replace(/[.,;:!?)]+$/,'');let u;try{u=new URL(raw)}catch{return null}if(!/^https?:$/.test(u.protocol))return null;
 let href=u.href,orig=null,host=u.hostname.replace(/^www\./,'');
 if(host==='github.com'&&/^\/[^/]+\/[^/]+\/blob\//.test(u.pathname)){orig=href;href='https://raw.githubusercontent.com'+u.pathname.replace('/blob/','/');host='raw.githubusercontent.com'}
 if(host==='dropbox.com'){u.searchParams.delete('dl');u.searchParams.set('raw','1');href=u.href}
 let m;const EM=(src,tall)=>({k:'yt',href,src,tall});
 if(/(^|\.)vimeo\.com$/.test(host)&&(m=u.pathname.match(/\/(\d+)/)))return EM('https://player.vimeo.com/video/'+m[1]);
 if(host==='drive.google.com'&&(m=u.pathname.match(/\/file\/d\/([\w-]+)/)))return EM('https://drive.google.com/file/d/'+m[1]+'/preview');
 if((/(^|\.)facebook\.com$/.test(host)&&/\/(videos?|reel|watch)\b/.test(u.pathname))||host==='fb.watch')return EM('https://www.facebook.com/plugins/video.php?show_text=false&href='+encodeURIComponent(href));
 if(host==='instagram.com'&&(m=u.pathname.match(/^\/(p|reel|tv)\/([\w-]+)/)))return EM('https://www.instagram.com/'+m[1]+'/'+m[2]+'/embed',1);
 if(host==='tiktok.com'&&(m=u.pathname.match(/\/video\/(\d+)/)))return EM('https://www.tiktok.com/embed/v2/'+m[1],1);
 const p=new URL(href).pathname;
 if(IMGX.test(p))return{k:'img',href,orig};if(VIDX.test(p))return{k:'vid',href,orig};if(AUDX.test(p))return{k:'aud',href,orig};
 if(/(^|\.)youtube\.com$|^youtu\.be$/.test(host)){let id=u.searchParams.get('v')||(host==='youtu.be'?u.pathname.slice(1):(u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)/)||[])[1]);
  if(u.pathname==='/playlist'&&u.searchParams.get('list'))return{k:'yt',href,src:'https://www.youtube-nocookie.com/embed/videoseries?list='+encodeURIComponent(u.searchParams.get('list'))};
  if(id&&/^[\w-]{6,20}$/.test(id))return{k:'yt',href,src:'https://www.youtube-nocookie.com/embed/'+id};return{k:'link',href,plat:true,label:'YouTube channel/page'}}
 const N={'facebook.com':'Facebook','fb.watch':'Facebook','instagram.com':'Instagram','tiktok.com':'TikTok','x.com':'X','twitter.com':'X','reddit.com':'Reddit','discord.gg':'Discord','discord.com':'Discord','github.com':'GitHub','raw.githubusercontent.com':'GitHub'};
 const n=Object.keys(N).find(d=>host===d||host.endsWith('.'+d));return{k:'link',href,orig,plat:!!n,label:(n?N[n]+' · ':'')+host}}
const lnk=(href,text)=>h('a',{href,target:'_blank',rel:'noopener noreferrer nofollow',text});
function addMedia(media,c){
 if(c.k==='img')media.append(h('img',{src:c.href,loading:'lazy',decoding:'async',alt:'Archive photograph',onerror:"this.replaceWith(Object.assign(document.createElement('span'),{className:'chip',textContent:'Image unavailable'}))"}));
 else if(c.k==='vid')media.append(h('video',{src:c.href,controls:'',preload:'metadata',playsinline:''}));
 else if(c.k==='aud')media.append(h('audio',{src:c.href,controls:'',preload:'none'}));
 else if(c.k==='yt')media.append(h('div',{class:'yt'+(c.tall?' tall':'')},h('iframe',{src:c.src,loading:'lazy',title:'Embedded video',allowfullscreen:'',referrerpolicy:'strict-origin-when-cross-origin'})));
 else media.append(h('div',{class:'chip'},lnk(c.href,'◆ '+c.label)));
 if(c.orig)media.append(h('div',{class:'chip'},lnk(c.orig,'◆ Original GitHub page')))}
/* media/platform links are shown as media and removed from the text; only ordinary links stay as text */
function post(text,when){text=rel(text);const media=h('div',{class:'media'});
 const t=text.replace(URLRE,m=>{const c=classify(m);if(!c||(c.k==='link'&&!c.plat))return m;addMedia(media,c);return m.slice(m.replace(/[.,;:!?)]+$/,'').length)}).replace(/[ \t]+\n/g,'\n').replace(/[ \t]{2,}/g,' ').replace(/\n{3,}/g,'\n\n').trim();
 const body=h('p');let last=0;for(const m of t.matchAll(URLRE)){const raw=m[0].replace(/[.,;:!?)]+$/,''),c=classify(raw);body.append(t.slice(last,m.index));body.append(c?lnk(c.href,raw):raw);last=m.index+raw.length}body.append(t.slice(last));
 return h('article',{class:'post frame'},when?h('time',{text:when}):null,t?body:null,media.children.length?media:null)}
/* ---------- main profile ---------- */
let posts=[],stamp=null,fail=false,lastText=null;
try{const c=localStorage.getItem('ac_posts');if(c){posts=parse(c);lastText=c}}catch{}
const cnt=k=>posts.reduce((n,t)=>n+[...rel(t).matchAll(URLRE)].filter(m=>{const c=classify(m[0]);return c&&c.k===k}).length,0);
const stat=(v,l)=>h('div',{class:'stat'},h('b',{text:String(v)}),h('small',{text:l}));
function buildMain(){const v=$('#v-main');v.replaceChildren(
 h('div',{class:'hero frame spin'},h('figure',{class:'tilt'},h('img',{src:IMG,alt:'Adeptus Custodes in golden auramite armor with a crimson plume',width:1254,height:1254,onerror:"this.alt='Primary portrait could not be loaded'"})),
 h('div',{},h('h1',{text:'ADEPTUS CUSTODES'}),h('p',{class:'tag',text:'THE EMPEROR\'S PERSONAL GUARDIANS'}),
  h('dl',{},...[['Organization','Adeptus Custodes'],['Faction','Imperium of Man'],['Allegiance','The Emperor of Mankind'],['Classification',"The Emperor's Personal Guardians"],['Homeworld','Terra'],['Primary Duty','Protection of the Emperor.']].flatMap(([a,b])=>[h('dt',{text:a}),h('dd',{text:b})])),
  h('p',{text:'Golden-armoured sentinels of the Throne, sworn to a single duty. Below, an unending host of Custodians awaits.'}),h('div',{class:'stats',id:'ms'}),h('a',{class:'btn',href:'#/infinite',text:'∞ Enter Infinite Profiles'}))),
 h('h2',{text:'ACTIVITY WALL'}),h('div',{class:'tool',id:'pt'}),h('div',{id:'wall'}))}
function renderWall(){const ms=$('#ms'),pt=$('#pt'),w=$('#wall');if(!ms)return;
 ms.replaceChildren(stat(posts.length,'POSTS'),stat(cnt('img'),'PHOTOS'),stat(cnt('vid')+cnt('yt'),'VIDEOS'),stat(cnt('aud'),'AUDIO'),stat('∞','PROFILES'));
 pt.replaceChildren(h('button',{type:'button',text:'⟳ Refresh posts',onclick:()=>load()}),h('span',{text:posts.length+' posts · '+(stamp?'Updated '+stamp.toLocaleTimeString():'Not yet updated')}),fail?h('span',{class:'warn',text:'Post.txt unreachable ('+fail+') — showing last loaded posts.'}):null);
 pt.firstChild.onclick=()=>load(true);
 w.replaceChildren(...(posts.length?posts.map((t,i)=>post(t,'ARCHIVE ENTRY '+(posts.length-i))):[h('p',{class:'warn',text:'No posts yet. Add posts to Post.txt as $ text $ blocks.'})]))}
const API='https://api.github.com/repos/mdimrankhanalpha/Adeptus-Custodes/contents/Post.txt?ref=main',CDN='https://cdn.jsdelivr.net/gh/mdimrankhanalpha/Adeptus-Custodes@main/Post.txt';
async function load(manual){const T=Date.now(),src=[[PURL+'?t='+T],[API+'&t='+T,{headers:{Accept:'application/vnd.github.raw+json'}}],[CDN+'?t='+T]];if(manual)src.unshift(src.splice(1,1)[0]);
 let t=null,why='';for(const[u,o]of src){try{const r=await fetch(u,Object.assign({cache:'no-store'},o));if(!r.ok){why='HTTP '+r.status;continue}t=await r.text();why='';break}catch(e){why='network'}}
 if(t==null){fail=why||'error';renderWall();return}fail=false;stamp=new Date();
 if(t!==lastText){lastText=t;posts=parse(t);try{localStorage.setItem('ac_posts',t)}catch{}}renderWall()}
/* ---------- feed ---------- */
let nextId=1n,spacer,feed,sent,io;const BATCH=10,MAXC=40;
const mk=(id,big)=>{const g=gen(id);return h('article',{class:'card frame tilt','data-id':id},h('div',{class:'pt',html:''}),h('div',{class:'ci'},h('span',{class:'id',text:'PROFILE ID '+id}),h('h3',{text:g.nm}),h('span',{class:'tag',text:g.rk+' · '+g.des+' · '+g.host}),h('p',{text:g.bio}),h('p',{class:'act',text:postAt(id,0).text}),h('div',{class:'stats'},stat(g.n,'POSTS')),h('a',{class:'btn',href:'#/profile/'+id,text:'View Profile'})))};
function addBatch(){const f=document.createDocumentFragment();for(let i=0;i<BATCH;i++){const id=nextId.toString();nextId++;const c=mk(id);c.firstChild.innerHTML=portrait(id);f.append(c)}feed.insertBefore(f,sent);
 const cards=feed.querySelectorAll('.card');if(cards.length>MAXC){let hgt=0;for(let i=0;i<16;i++){hgt+=cards[i].offsetHeight+22;cards[i].remove()}spacer.style.height=(parseFloat(spacer.style.height||0)+hgt)+'px'}}
function buildFeed(){const v=$('#v-feed');
 const inp=h('input',{type:'search',placeholder:'Search ID, name, rank, host…','aria-label':'Search profiles',autocomplete:'off',inputmode:'search'}),res=h('div',{id:'res',class:'frame',hidden:''});
 v.append(h('a',{class:'back',href:'#/',text:'← Return to Main Profile'}),h('div',{class:'search'},h('svg',{viewBox:'0 0 20 20'}),inp),res);
 v.querySelector('svg').innerHTML='<circle cx="8" cy="8" r="6" fill="none" stroke="#D5A13B" stroke-width="2"/><path d="M13 13l6 6" stroke="#D5A13B" stroke-width="2"/>';
 spacer=h('div');feed=h('div');sent=h('div',{style:'height:1px'});feed.append(sent);v.append(spacer,feed);addBatch();addBatch();
 io=new IntersectionObserver(e=>{if(e[0].isIntersecting)addBatch()},{rootMargin:'1500px'});io.observe(sent);
 if(!('IntersectionObserver' in window))addEventListener('scroll',()=>{if(innerHeight+scrollY>document.body.scrollHeight-1500)addBatch()},{passive:true});
 let tok=0,tm;inp.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>search(inp.value.trim(),res,++tok,()=>tok),180)})}
const row=(g)=>{const a=h('a',{class:'res',href:'#/profile/'+g.id},h('span',{html:portrait(g.id,44)}),h('span',{},h('b',{text:g.nm}),h('small',{text:'ID '+g.id+' · '+g.rk+' · '+g.host})));return a};
function search(q,res,my,cur){res.replaceChildren();if(!q){res.hidden=true;return}res.hidden=false;
 if(/^\d+$/.test(q)){const id=norm(q);if(id!=='0'){res.append(h('small',{text:'Exact match'}),row(gen(id)))}else res.append(h('small',{text:'Profile IDs start at 1.'}));return}
 const t=q.toLowerCase().split(/\s+/);let i=1,found=0;res.append(h('small',{text:'Matches among the first 3,000 profiles'}));
 (function step(){if(my!==cur())return;for(const end=i+400;i<end&&i<=3000&&found<24;i++){const g=gen(String(i)),s=(g.nm+' '+g.rk+' '+g.des+' '+g.host+' '+g.bio).toLowerCase();if(t.every(w=>s.includes(w))){res.append(row(g));found++}}
  if(i<=3000&&found<24)setTimeout(step,0);else if(!found)res.append(h('p',{text:'No profile matches. Try a name, rank or Shield Host.'}))})()}
/* ---------- profile page ---------- */
let pio;
function buildProf(id){const g=gen(id),v=$('#v-prof');pio&&pio.disconnect();let ph=0,vd=0,au=0;
 for(let i=0;i<g.n;i++){const c=comp(id,i);ph+=c[0];vd+=c[1];au+=c[2]}
 const list=h('div'),sp=h('div'),sent=h('div',{style:'height:1px'});let n=0;
 const more=()=>{const f=document.createDocumentFragment();for(let i=0;i<12&&n<g.n;i++)f.append(gpost(id,n++));list.append(f);const c=list.children;if(c.length>48){let hh=0;for(let i=0;i<16;i++){hh+=c[0].offsetHeight+14;c[0].remove()}sp.style.height=(parseFloat(sp.style.height||0)+hh)+'px'}if(n>=g.n)pio.disconnect()};
 v.replaceChildren(h('a',{class:'back',href:'#/infinite',text:'← Return to Infinite Profiles'}),
 h('div',{class:'big frame spin'},h('div',{class:'frame',html:portrait(id)}),h('div',{},h('span',{class:'id',text:'PROFILE ID '+id}),h('h1',{text:g.nm}),
  h('dl',{},...[['Rank',g.rk],['Designation',g.des],['Shield Host',g.host],['Faction','Imperium of Man'],['Homeworld','Terra']].flatMap(([a,b])=>[h('dt',{text:a}),h('dd',{text:b})])),h('p',{text:g.bio}),h('div',{class:'stats'},stat(g.n,'POSTS'),stat(ph,'PHOTOS'),stat(vd,'VIDEOS'),stat(au,'AUDIO')))),
 h('h2',{text:'POSTS · ACTIVITY · MEDIA'}),sp,list,sent);
 pio=new IntersectionObserver(e=>{if(e[0].isIntersecting&&n<g.n)more()},{rootMargin:'1500px'});more();more();pio.observe(sent)}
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

/* ---------- atmosphere, tilt, parallax ---------- */
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches,lite=reduced||(navigator.hardwareConcurrency||8)<=3||(navigator.deviceMemory||4)<=2;
if(lite)document.body.classList.add('lite');
const bgl=h('div',{id:'bg'},h('div',{id:'sm'}));document.body.prepend(bgl);
if(!lite){const e=h('div',{id:'em'});for(let i=0;i<(innerWidth<700?6:16);i++){const x=h('span');x.style.cssText=`left:${Math.random()*100}%;--s:${2+Math.random()*3}px;--d:${9+Math.random()*10}s;--l:-${Math.random()*14}s;--x:${(Math.random()-.5)*120}px`;e.append(x)}bgl.append(e);
 let tk=0;addEventListener('scroll',()=>{if(tk)return;tk=1;requestAnimationFrame(()=>{bgl.style.setProperty('--sy',scrollY);tk=0})},{passive:true})}
if(fine&&!reduced){document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.tilt');if(!c)return;const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;c.style.setProperty('--ry',(x-.5)*10+'deg');c.style.setProperty('--rx',(.5-y)*8+'deg');c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%')});
 document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.tilt');if(c&&!c.contains(e.relatedTarget)){c.style.removeProperty('--rx');c.style.removeProperty('--ry')}})}
