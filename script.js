:root{--gold:#d5a13b;--bright:#ffd477;--antique:#94702d;--crimson:#9d1020;--deep:#43070e;--black:#080708;--burgundy:#21070c;--bronze:#69421f;--ivory:#e9dfc8;--ember:#ff4a32;
--display:Cinzel,"Trajan Pro",Georgia,serif;--body:"Cormorant Garamond",Georgia,"Times New Roman",serif;
--cut:polygon(14px 0,calc(100% - 14px) 0,100% 14px,100% calc(100% - 14px),calc(100% - 14px) 100%,14px 100%,0 calc(100% - 14px),0 14px)}
*{box-sizing:border-box;margin:0;padding:0}
[hidden]{display:none!important}
html{-webkit-text-size-adjust:100%;color-scheme:dark}
body{background:var(--black);color:var(--ivory);font:500 18px/1.55 var(--body);overflow-x:hidden;overflow-wrap:break-word;min-height:100vh}
a{color:var(--bright)}
button,input{font:inherit;color:inherit}
button{cursor:pointer}
:focus-visible{outline:2px solid var(--bright);outline-offset:3px}
main:focus{outline:0}
img,video,iframe{max-width:100%;display:block}
h1,h2,h3,.btn,nav,.flag,dt,.inf,.tag{font-family:var(--display)}
.skip{position:absolute;left:-999px}.skip:focus{left:8px;top:8px;z-index:60;background:var(--black);padding:8px}

#bg{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none;background:radial-gradient(ellipse 80% 55% at 75% 12%,rgba(157,16,32,.34),transparent 70%),radial-gradient(ellipse 70% 60% at 5% 85%,rgba(67,7,14,.75),transparent 70%),radial-gradient(circle at 50% -10%,rgba(213,161,59,.14),transparent 45%),var(--black)}
#bg .grid{position:absolute;inset:-60px;background:linear-gradient(rgba(213,161,59,.06) 1px,transparent 1px) 0 0/60px 60px,linear-gradient(90deg,rgba(213,161,59,.06) 1px,transparent 1px) 0 0/60px 60px;animation:grid 30s linear infinite}
#bg .ring{position:absolute;width:min(120vw,900px);aspect-ratio:1;right:-25%;top:-12%;border-radius:50%;border:1px solid rgba(213,161,59,.18);box-shadow:0 0 0 40px transparent,inset 0 0 0 34px rgba(213,161,59,.025),inset 0 0 0 35px rgba(213,161,59,.14)}
#bg .ring:after{content:"";position:absolute;inset:12%;border:2px dashed rgba(213,161,59,.13);border-radius:50%;animation:spin 140s linear infinite}
#bg .sky{position:absolute;left:0;right:0;bottom:0;height:26vh;opacity:.8;background:#030203;clip-path:polygon(0 100%,0 62%,4% 62%,5% 30%,6% 62%,11% 62%,11% 44%,14% 20%,17% 44%,17% 70%,26% 70%,27% 48%,29% 48%,30% 8%,31% 48%,33% 48%,33% 74%,45% 74%,46% 58%,54% 58%,55% 74%,66% 74%,66% 40%,68% 40%,69% 4%,70% 40%,72% 40%,72% 66%,82% 66%,84% 30%,86% 50%,88% 24%,90% 66%,95% 66%,96% 42%,97% 66%,100% 66%,100% 100%)}
#embers i{position:absolute;bottom:-8px;width:3px;height:3px;border-radius:50%;background:var(--ember);box-shadow:0 0 6px var(--ember);opacity:0;animation:rise 14s linear infinite}
@keyframes grid{to{transform:translate3d(60px,60px,0)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes rise{10%{opacity:.8}90%{opacity:0}to{transform:translate3d(40px,-90vh,0);opacity:0}}

#loader{position:fixed;inset:0;z-index:100;display:grid;place-content:center;justify-items:center;gap:20px;background:radial-gradient(circle,var(--deep),var(--black) 65%);font-family:var(--display);letter-spacing:.2em;font-size:.75rem;color:var(--bright);text-align:center;transition:opacity .35s,visibility .35s;animation:bye .3s 3s forwards}
#loader.done{opacity:0;visibility:hidden}
@keyframes bye{to{opacity:0;visibility:hidden}}
.seal,.sigil{display:inline-block;background:conic-gradient(from 0deg,var(--bright),var(--bronze),var(--gold),var(--bronze),var(--bright),var(--bronze),var(--gold),var(--bronze),var(--bright));clip-path:polygon(50% 0,61% 32%,98% 25%,70% 50%,98% 75%,61% 68%,50% 100%,39% 68%,2% 75%,30% 50%,2% 25%,39% 32%)}
.seal{width:96px;height:96px;animation:spin 5s linear infinite}
.sigil{width:34px;height:34px;flex:none}
.bar{width:210px;height:3px;background:var(--burgundy);overflow:hidden}.bar i{display:block;height:100%;width:40%;background:linear-gradient(90deg,transparent,var(--bright),var(--ember));animation:load .9s ease-in-out infinite}
@keyframes load{from{transform:translateX(-100%)}to{transform:translateX(260%)}}

.top{position:sticky;top:0;z-index:20;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 12px;align-items:center;padding:10px max(16px,calc((100% - 1200px)/2)) 0;background:linear-gradient(rgba(8,7,8,.98),rgba(33,7,12,.95));border-bottom:1px solid var(--antique);box-shadow:0 8px 24px rgba(0,0,0,.6)}
.brand{display:flex;gap:10px;align-items:center;text-decoration:none;min-width:0}
.brand b{display:block;font:800 clamp(.82rem,3.6vw,1.2rem)/1.2 var(--display);letter-spacing:.08em}
.brand small{display:block;font-size:.8rem;color:var(--ivory);opacity:.75;line-height:1.2}
.inf{display:flex;align-items:center;gap:8px;min-height:44px;padding:4px 14px;text-decoration:none;font-size:.78rem;font-weight:800;color:#1a0b02;background:linear-gradient(135deg,var(--bright),var(--gold) 45%,var(--antique) 70%,var(--bright));border:1px solid var(--bright);box-shadow:0 0 16px rgba(157,16,32,.85);transition:transform .2s,box-shadow .2s}
.inf:hover{transform:translateY(-2px);box-shadow:0 0 28px var(--ember)}
.inf .sym{font-size:1.8rem;line-height:1}
nav{grid-column:1/-1;display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;min-width:0}
nav a,nav button{flex:none;padding:10px 11px;background:none;border:0;border-bottom:2px solid transparent;text-decoration:none;color:var(--ivory);font:600 .74rem var(--display);letter-spacing:.06em}
nav a[aria-current]{color:var(--bright);border-color:var(--ember);background:linear-gradient(transparent,rgba(157,16,32,.4))}
nav button{margin-left:auto;color:var(--gold)}

main{width:min(1200px,100%);margin:0 auto;padding:24px 16px 48px;min-height:80vh}
.view{animation:in .35s ease both}
@keyframes in{from{opacity:0}to{opacity:1}}
.hero{display:grid;gap:28px;align-items:center}
.holo{perspective:900px;max-width:620px;width:100%;margin:0 auto}
.frame{position:relative;padding:9px;background:linear-gradient(135deg,var(--bright),var(--bronze) 22%,var(--gold) 45%,#3b2410 60%,var(--bright) 80%,var(--bronze));clip-path:polygon(28px 0,calc(100% - 28px) 0,100% 28px,100% calc(100% - 28px),calc(100% - 28px) 100%,28px 100%,0 calc(100% - 28px),0 28px);transition:transform .25s ease-out;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))}
.frame img{width:100%;height:auto;aspect-ratio:1;object-fit:contain;background:var(--burgundy);clip-path:polygon(22px 0,calc(100% - 22px) 0,100% 22px,100% calc(100% - 22px),calc(100% - 22px) 100%,22px 100%,0 calc(100% - 22px),0 22px)}
.holo{position:relative;isolation:isolate}
.holo:before{content:"";position:absolute;inset:-7% -6% 0;z-index:-1;background:radial-gradient(closest-side,rgba(255,50,35,.5),transparent);animation:breathe 7s ease-in-out infinite}
.holo figcaption{margin:18px auto 0;width:max-content;max-width:100%;padding:5px 20px;border-block:1px solid var(--antique);font:600 .72rem var(--display);letter-spacing:.12em;color:var(--gold);box-shadow:0 14px 22px -8px #000;text-align:center}
@keyframes breathe{50%{opacity:.55}}
.imgfail{position:absolute;inset:0;display:grid;place-content:center;gap:10px;text-align:center;padding:24px}
.flag{display:inline-block;font-size:.7rem;letter-spacing:.14em;padding:5px 12px;background:var(--deep);border-left:3px solid var(--ember)}
h1{font-size:clamp(2.1rem,9vw,4.6rem);line-height:1.04;font-weight:800;letter-spacing:.04em;margin:12px 0;color:var(--bright);background:linear-gradient(170deg,#fff0c4 10%,var(--bright) 35%,var(--gold) 55%,var(--antique) 72%,var(--bright));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 3px 0 #2a0407)}
.lead{font-size:1.2rem;max-width:52ch;margin-bottom:18px}
.panel,.card,.post{position:relative;background:linear-gradient(150deg,rgba(45,12,17,.94),rgba(11,8,9,.96) 55%,rgba(33,7,12,.94));border:1px solid rgba(148,112,45,.65);box-shadow:inset 0 1px 0 rgba(255,212,119,.18),0 14px 30px rgba(0,0,0,.5)}
.panel:before,.card:before,.post:before{content:"";position:absolute;top:-1px;left:-1px;width:38px;height:38px;border-top:3px solid var(--bright);border-left:3px solid var(--bright);pointer-events:none}
.panel:after,.card:after,.post:after{content:"";position:absolute;right:-1px;bottom:-1px;width:38px;height:38px;border-right:3px solid var(--crimson);border-bottom:3px solid var(--crimson);pointer-events:none}
.data{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));padding:8px 16px;column-gap:20px}
.data>div{padding:9px 0;border-bottom:1px solid rgba(148,112,45,.3);min-width:0}
.data .wide{grid-column:1/-1;border:0}
dt{font-size:.68rem;color:var(--gold);letter-spacing:.06em}
dd{font-size:1.12rem;font-weight:700;line-height:1.3}
.actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:8px 18px;font:600 .76rem var(--display);letter-spacing:.07em;text-decoration:none;color:#fff2cf;background:linear-gradient(#a91426,var(--deep));border:1px solid var(--gold);clip-path:var(--cut);transition:filter .2s}
.btn:hover{filter:brightness(1.3)}
.btn.ghost{background:linear-gradient(#25100f,#0d090a);color:var(--bright)}
.btn.small{min-height:40px;padding:6px 14px;font-size:.7rem}
.rule{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin:48px 0 18px;font-size:1.15rem;letter-spacing:.1em;color:var(--bright)}
.rule:after{content:"";flex:1 1 40px;height:3px;background:linear-gradient(90deg,var(--gold),var(--crimson) 35%,transparent)}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:10px}
.stat{padding:14px;text-align:center}
.stat b{display:block;font:800 1.9rem var(--display);color:var(--bright);transition:transform .3s,color .3s}
.stat b.bump{transform:scale(1.15);color:var(--ember)}
.stat span{font-size:.95rem}
.links{display:flex;flex-wrap:wrap;gap:10px}

.feedbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:12px 16px;margin-bottom:18px}
.feedbar p{flex:1 1 220px}
.posts{display:grid;gap:18px;max-width:820px;margin:0 auto}
.post{padding:16px;content-visibility:auto;contain-intrinsic-size:auto 320px;min-width:0}
.post.textonly{border-left:4px solid var(--crimson)}
.post header{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;font:600 .68rem var(--display);letter-spacing:.09em;color:var(--gold);padding-bottom:9px;margin-bottom:12px;border-bottom:1px solid rgba(148,112,45,.35)}
.body{white-space:pre-wrap;font-size:1.15rem}
.body.clamp{max-height:21em;overflow:hidden;-webkit-mask-image:linear-gradient(#000 70%,transparent);mask-image:linear-gradient(#000 70%,transparent)}
.more{margin-top:10px}
.media{display:grid;gap:10px;margin-top:14px;min-width:0}
.gallery{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}
.shot{display:block;padding:4px;background:linear-gradient(135deg,var(--bright),var(--bronze),var(--crimson));min-width:0}
.shot img{width:100%;aspect-ratio:4/3;object-fit:cover;background:var(--burgundy)}
.shot:only-child img{aspect-ratio:auto;max-height:620px;object-fit:contain}
.screen{position:relative;aspect-ratio:16/9;border:2px solid var(--gold);background:radial-gradient(circle,var(--deep),#050304);overflow:hidden}
.screen.tall{aspect-ratio:9/16;width:min(100%,340px);margin:0 auto}
.screen iframe,.screen video,.screen>img{position:absolute;inset:0;width:100%;height:100%;border:0}
.screen>img{object-fit:cover;opacity:.75}
.screen video{object-fit:contain}
.play{position:absolute;inset:0;width:100%;background:none;border:0;display:grid;place-content:center;justify-items:center;gap:10px;font:600 .72rem var(--display);text-shadow:0 1px 5px #000}
.play i,.audio button{display:grid;place-content:center;width:62px;height:62px;border-radius:50%;background:linear-gradient(#b3172a,var(--deep));border:2px solid var(--bright);box-shadow:0 0 20px var(--crimson);font-style:normal;color:var(--bright)}
.audio{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 14px;align-items:center;padding:12px;border:1px solid var(--gold);background:linear-gradient(90deg,var(--deep),#0b0809)}
.audio button{grid-row:span 3;width:52px;height:52px}
.audio input{width:100%;accent-color:var(--gold);min-height:28px}
.audio span{font-size:.95rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.linkcard{display:grid;gap:2px;padding:10px 14px;border:1px solid var(--bronze);border-left:4px solid var(--gold);background:rgba(0,0,0,.4);min-width:0}
.linkcard b{font:600 .72rem var(--display);color:var(--bright);letter-spacing:.05em}
.linkcard a{overflow-wrap:anywhere;font-size:.95rem}
.fail{padding:12px;border:1px dashed var(--crimson)}
.filters{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}
.filters [aria-pressed=true]{background:linear-gradient(var(--bright),var(--gold));color:#1a0b02}
.mediagrid{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr));align-items:start}
.mediagrid .media{margin:0}.mediagrid .post{content-visibility:visible}

.viewhead{margin-bottom:24px}.viewhead h1{font-size:clamp(1.8rem,7vw,3rem)}.viewhead p{max-width:64ch}
.cards{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr))}
.card{padding:20px}
.card h3{color:var(--bright);font-size:1.05rem;margin:8px 0}
.card small{font:600 .66rem var(--display);color:var(--gold);letter-spacing:.1em}
.tag{display:inline-block;font-size:.62rem;letter-spacing:.08em;padding:3px 9px;border:1px solid}
.tag.lore{color:var(--bright)}.tag.fan{color:#ff9c8c;background:var(--deep)}
.timeline{list-style:none;max-width:780px;border-left:3px solid var(--antique);margin-left:8px}
.timeline li{position:relative;padding:0 0 22px 24px}
.timeline li:before{content:"";position:absolute;left:-10px;top:14px;width:13px;height:13px;transform:rotate(45deg);background:var(--crimson);border:2px solid var(--bright)}
.hosts .card{border-top:4px solid var(--h);background:linear-gradient(165deg,var(--hd),#0b0809 65%)}
.hosts .emblem{width:92px;height:110px;float:right;margin:0 0 8px 12px}
.hosts ul{list-style:none;margin:12px 0;clear:both}.hosts li a{display:block;padding:5px 0;border-bottom:1px solid rgba(148,112,45,.25)}

.terminal{display:flex;align-items:center;gap:10px;padding:8px 8px 8px 14px;max-width:720px;border:1px solid var(--antique);background:linear-gradient(#1b1214,#070506);transition:box-shadow .2s,border-color .2s}
.terminal:focus-within{border-color:var(--ember);box-shadow:0 0 20px rgba(157,16,32,.8)}
.terminal input{flex:1;min-width:0;min-height:40px;background:none;border:0;outline:0;font-size:16px}
.mag{width:18px;height:18px;flex:none;border:2px solid var(--bright);border-radius:50%;position:relative}.mag:after{content:"";position:absolute;width:8px;height:2px;background:var(--bright);right:-7px;bottom:-2px;transform:rotate(45deg)}
#results{margin-top:14px;padding:12px;border:1px solid var(--bronze);background:rgba(8,7,8,.9);max-width:920px}
.reshead{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px}.reshead p{flex:1 1 200px}
.reslist{display:grid;gap:8px;grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr));max-height:55vh;overflow:auto}
.res{display:flex;gap:12px;padding:8px;text-decoration:none;color:var(--ivory);border:1px solid var(--bronze);background:var(--burgundy);min-width:0}
.res img{width:64px;height:80px;flex:none}.res span{min-width:0;display:block;line-height:1.3}.res b{display:block;color:var(--bright)}.res .id{font-size:.85rem;color:var(--gold);overflow-wrap:anywhere}
.feedtools{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin:18px 0 10px;color:var(--gold)}
.feedtools p{min-width:0;overflow-wrap:anywhere}
#vgrid{position:relative;overflow-anchor:none}
.pc{position:absolute;display:flex;flex-direction:column;text-decoration:none;color:var(--ivory);padding:3px;background:linear-gradient(150deg,var(--bright),var(--bronze) 25%,#25140c 55%,var(--crimson));clip-path:var(--cut);contain:strict;transition:transform .2s,filter .2s}
.pc .art{display:block;width:100%;aspect-ratio:4/5;background:var(--burgundy);flex:none;pointer-events:none}.pc .art svg{display:block;width:100%;height:100%}
.pc div{flex:1;padding:7px 9px;background:linear-gradient(#23090e,#0a0708);min-height:0}
.pc b,.pc span,.pc small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pc b{font:600 .74rem/1.4 var(--display);color:var(--bright);white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;height:2.8em}.pc span{font-size:.95rem;line-height:1.35}.pc small{font-size:.8rem;color:var(--gold);line-height:1.4}
@media(hover:hover) and (pointer:fine){.pc:hover{transform:perspective(700px) translateY(-6px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));filter:brightness(1.18)}.card:hover{transform:translateY(-4px)}.card{transition:transform .2s}}

.dossier{display:grid;gap:24px;align-items:start}
.dossier .holo{max-width:420px}
.dossier h1{font-size:clamp(1.5rem,6vw,2.8rem)}
.pid{color:var(--gold);overflow-wrap:anywhere;max-height:7.5em;overflow:auto}
.pager{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}

footer{text-align:center;padding:36px 16px;border-top:1px solid var(--antique);background:linear-gradient(transparent,var(--burgundy));font-size:.95rem}
.motto{font:800 1rem/2 var(--display);letter-spacing:.14em;color:var(--bright);margin-bottom:14px}
.sentinel{height:2px}
.noscript{padding:30px;text-align:center}

@media(max-width:899px){nav{-webkit-mask-image:linear-gradient(90deg,#000 88%,transparent);mask-image:linear-gradient(90deg,#000 88%,transparent);padding-right:36px}}
@media(min-width:900px){
 .hero{grid-template-columns:1.1fr 1fr;gap:44px}
 .dossier{grid-template-columns:minmax(0,400px) minmax(0,1fr)}
 .top{grid-template-columns:auto 1fr auto;padding-block:8px}
 nav{grid-column:2;grid-row:1;justify-content:flex-end}nav button{margin-left:8px}.inf{grid-column:3;grid-row:1}
}
@media(min-width:900px) and (max-width:1099px){.brand small{display:none}nav a,nav button{padding-inline:6px;font-size:.66rem}}
@media(max-width:380px){.inf{padding:4px 9px;font-size:.62rem;gap:5px}.inf span:last-child{width:62px;line-height:1.2}.sigil{width:26px;height:26px}}
.lite #bg .grid,.lite #bg .ring:after,.lite .holo:before{animation:none}
.lite #embers{display:none}
.lite .frame{transform:none}
.lite .panel,.lite .card,.lite .post{box-shadow:none}
.lite h1{filter:none}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}#embers,#loader{display:none}}
