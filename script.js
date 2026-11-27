'use strict';
/* ===== Config ===== */
const RAW = 'https://raw.githubusercontent.com/mdimrankhanalpha/Adeptus-Custodes/main/';
const POST_URL = RAW + 'Post.txt';
const IMG_URL = RAW + 'file_00000000813c821196916ea95925187e.png';
const $ = s => document.querySelector(s);
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };

/* ===== Deterministic generation (BigInt-safe IDs) ===== */
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(id) { let a = hash('AC:' + id.toString()); return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const FIRST = 'Aurelian Valerius Octavian Cassian Titanus Maximar Decimus Aquilo Severan Lucan Corvin Hadrian Tiberon Marcan Justin Orrian Gallus Ferrix Draxen Valdric Caelon Anton Remus Soren Lysander Kaldor Brutan Varro Constan Aldric Priscan Horatan Magnar Ignatis Solan Vexilar Dorian Pallas Quintar'.split(' ');
const LAST = 'Vaskor Thanatos Kaelith Orsino Valdorin Demetrian Auralis Cestian Hollan Ixion Marak Neron Obelis Pertinax Rhodan Sarken Torvald Ulric Veritas Xanthor Yorick Zephar Argent Bastion Corvane Draven Eldric Fenwick Galvan Helion Imperion Jovian Kestrel Lorcan Medusan Nikator Ostian Praxar Quillon Ravenar Stygian'.split(' ');
const HOSTS = {
  'Dread Host': ['Custodian Guard', 'Allarus Custodian', 'Shield-Captain'],
  'Shadowkeepers': ['Warden', 'Custodian Guard', 'Shield-Captain'],
  'Solar Watch': ['Sentinel Guard', 'Custodian Guard', 'Shield-Captain'],
  'Aquilan Shield': ['Custodian Guard', 'Allarus Custodian', 'Shield-Captain'],
  'Emissaries Imperatus': ['Warden', 'Custodian Guard', 'Shield-Captain'],
  "Emperor's Chosen": ['Allarus Custodian', 'Custodian Guard', 'Shield-Captain']
};
const HN = Object.keys(HOSTS);
const PLACES = ['the Eternity Gate', 'the Lion\'s Gate approach', 'the Sanctum Imperialis', 'the Inner Palace vaults', 'the Council Chamber', 'the Hall of Heroes'];
const DUTIES = ['Held the vigil at', 'Led a patrol of', 'Inspected the wards of', 'Stood honour watch beside', 'Trained sentinels within'];
function genName(id) {
  const i = Number((id - 1n) % 1600n), c = (id - 1n) / 1600n;
  const a = (i * 7) % 40, b = (i * 11 + Math.floor(i / 40)) % 40;
  // (a,b) pairs are unique within a 1600-cycle only if mapping is bijective; use direct mixed radix instead:
  const n = FIRST[i % 40] + ' ' + LAST[Math.floor(i / 40)];
  return c === 0n ? n : n + ' of Cycle ' + c.toString();
}
const profCache = new Map();
function genProfile(id) {
  const k = id.toString(); if (profCache.has(k)) return profCache.get(k);
  const r = rng(id), pick = a => a[Math.floor(r() * a.length)];
  const host = pick(HN), rank = pick(HOSTS[host]);
  const p = { id, name: genName(id), host, rank, des: 'AC/' + host.split(/[ ']/)[0].slice(0, 3).toUpperCase() + '/' + k };
  const traits = ['unyielding', 'silent', 'exacting', 'ceremonial', 'watchful', 'relentless'];
  p.bio = `${p.rank} of the ${host}. A ${pick(traits)} guardian sworn to the Emperor, bound to the Throne Room and the Imperial Palace on Terra. Archive-generated record; not official canon.`;
  p.stats = [['Years of Service', 200 + Math.floor(r() * 9800)], ['Vigils Held', 1 + Math.floor(r() * 4000)], ['Honours', Math.floor(r() * 24)], ['Wards Inspected', Math.floor(r() * 900)]];
  p.acts = [0, 1, 2].map(() => `${pick(DUTIES)} ${pick(PLACES)} — M${30 + Math.floor(r() * 12)}.${String(Math.floor(r() * 1000)).padStart(3, '0')}`);
  p.posts = [`The watch continues. ${p.host} stands ready.`, `Report ${Math.floor(r() * 9000)}: all wards intact.`];
  p.media = [['Vox audio logs', Math.floor(r() * 12)], ['Pict-captures', Math.floor(r() * 40)], ['Vid-records', Math.floor(r() * 9)]];
  if (profCache.size > 9000) profCache.clear();
  profCache.set(k, p); return p;
}

/* ===== Procedural SVG portraits ===== */
let uid = 0;
function portrait(p) {
  const r = rng(p.id), pk = a => a[Math.floor(r() * a.length)], u = 'p' + (uid++), I = n => Math.floor(r() * n);
  const g = pk([['#f6d77a', '#b8862b', '#5a3a0c'], ['#ffe9a0', '#c99a35', '#6b4510'], ['#e8c25a', '#9c6f1f', '#4a2c08'], ['#fff0b8', '#d4a843', '#7a5316']]);
  const cr = pk(['#b5121b', '#8a0f16', '#d1202a', '#5c0a10', '#1a1210']);
  const bg = I(4), hm = I(3), cs = I(4), sh = I(3), wp = I(3), sd = r() < .5 ? -1 : 1, lx = 20 + I(60), eye = pk(['#ff2a2a', '#ff5a2a', '#ffb02a']);
  const G = `url(#${u}g)`;
  let s = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Portrait of ${p.name}"><defs><linearGradient id="${u}g" x1="${lx}%" y1="0%" x2="${100 - lx}%" y2="100%"><stop offset="0" stop-color="${g[0]}"/><stop offset=".55" stop-color="${g[1]}"/><stop offset="1" stop-color="${g[2]}"/></linearGradient><radialGradient id="${u}b" cx="${30 + I(40)}%" cy="${20 + I(30)}%" r="90%"><stop offset="0" stop-color="${pk(['#7a1218', '#5a0a10', '#3a0709', '#6a1a10'])}"/><stop offset="1" stop-color="#050203"/></radialGradient></defs><rect width="200" height="200" fill="url(#${u}b)"/>`;
  if (bg === 0) s += `<circle cx="100" cy="80" r="70" fill="none" stroke="${g[1]}" stroke-opacity=".35" stroke-width="3"/><path d="M60 40l40-14 40 14-40 10z" fill="${g[1]}" fill-opacity=".3"/>`;
  else if (bg === 1) s += `<rect x="14" y="0" width="22" height="200" fill="${g[2]}" fill-opacity=".4"/><rect x="164" y="0" width="22" height="200" fill="${g[2]}" fill-opacity=".4"/>`;
  else if (bg === 2) for (let i = 0; i < 7; i++) s += `<path d="M100 90L${-20 + i * 40} 0L${i * 40} 0z" fill="${g[0]}" fill-opacity=".08"/>`;
  else s += `<path d="M30 200V70Q30 10 100 10T170 70V200" fill="none" stroke="${g[1]}" stroke-opacity=".4" stroke-width="4"/>`;
  s += `<path d="M50 200L58 110Q100 90 142 110L150 200z" fill="${cr}"/>`;
  const wx = 100 + sd * 74;
  if (wp === 0) s += `<line x1="${wx}" y1="6" x2="${wx}" y2="200" stroke="${G}" stroke-width="4"/><path d="M${wx} 0l-8 28h16z" fill="${G}"/>`;
  else if (wp === 1) s += `<line x1="${wx}" y1="30" x2="${wx}" y2="200" stroke="${G}" stroke-width="4"/><path d="M${wx} 28q${sd * 30} -6 ${sd * 24} 26q-${sd * 12} -10 -${sd * 24} -6z" fill="${G}"/>`;
  else s += `<path d="M${wx - 22} 100h44v50q0 26-22 36q-22-10-22-36z" fill="${G}" stroke="${cr}" stroke-width="3"/><circle cx="${wx}" cy="130" r="7" fill="${cr}"/>`;
  if (cs === 0) s += `<path d="M100 40C70 -6 36 20 46 78L100 60z" fill="${cr}"/>`;
  else if (cs === 1) s += `<path d="M72 56C50 40 40 70 52 100L74 80zM128 56C150 40 160 70 148 100L126 80z" fill="${cr}"/>`;
  else if (cs === 2) s += `<path d="M94 40L100 4L106 40z" fill="${G}"/>`;
  else for (let i = -5; i <= 5; i++) s += `<line x1="100" y1="42" x2="${100 + i * 12}" y2="${10 + Math.abs(i) * 4}" stroke="${cr}" stroke-width="4"/>`;
  if (sh === 0) s += `<ellipse cx="56" cy="128" rx="30" ry="20" fill="${G}"/><ellipse cx="144" cy="128" rx="30" ry="20" fill="${G}"/>`;
  else if (sh === 1) s += `<path d="M20 140L40 108L80 112L76 140zM180 140L160 108L120 112L124 140z" fill="${G}"/>`;
  else s += `<ellipse cx="54" cy="126" rx="28" ry="22" fill="${G}"/><ellipse cx="146" cy="126" rx="28" ry="22" fill="${G}"/><path d="M34 120l40 14M34 130l40 14M166 120l-40 14M166 130l-40 14" stroke="${g[2]}" stroke-width="2"/>`;
  s += `<path d="M64 200L70 120Q100 108 130 120L136 200z" fill="${G}"/><circle cx="100" cy="150" r="9" fill="${cr}" stroke="${g[0]}" stroke-width="2"/><path d="M84 140l16-14 16 14" fill="none" stroke="${g[2]}" stroke-width="3"/>`;
  const H = ['M72 92V62Q72 36 100 36Q128 36 128 62V92Q128 114 100 120Q72 114 72 92Z', 'M74 94L70 60L100 34L130 60L126 94L100 120Z', 'M68 90Q66 40 100 38Q134 40 132 90Q128 118 100 122Q72 118 68 90Z'][hm];
  s += `<path d="${H}" fill="${G}" stroke="${g[2]}" stroke-width="2"/>`;
  s += hm === 1 ? `<path d="M80 72h40v10H80z" fill="#0b0405"/>` : `<path d="M78 70h44v14q-22 8-44 0z" fill="#0b0405"/>`;
  s += `<path d="M84 76l12 3-12 2zM116 76l-12 3 12 2z" fill="${eye}"/>`;
  for (let i = 0; i < 4 + hm; i++) s += `<line x1="${88 + i * (24 / (3 + hm))}" y1="94" x2="${88 + i * (24 / (3 + hm))}" y2="112" stroke="#0b0405" stroke-width="2"/>`;
  return s + '</svg>';
}
const art = p => { const d = el('div', 'art'); d.innerHTML = portrait(p); return d; };

/* ===== Router ===== */
const views = { home: $('#home'), archive: $('#archive'), detail: $('#detail') };
const scrollPos = {}; let cur = 'home';
function route() {
  const h = location.hash || '#/'; let v = 'home', id = null;
  if (h.startsWith('#/archive')) v = 'archive';
  const m = h.match(/^#\/profile\/(\d+)$/); if (m) { v = 'detail'; id = BigInt(m[1]); if (id < 1n) { v = 'archive'; } }
  scrollPos[cur] = window.scrollY;
  for (const k in views) views[k].hidden = k !== v;
  if (v === 'detail') showDetail(id);
  if (v === 'archive') startFeed();
  cur = v; window.scrollTo(0, v === 'archive' ? (scrollPos.archive || 0) : 0);
}
window.addEventListener('hashchange', route);

/* ===== Infinite feed (masonry columns) ===== */
let nextId = 1n, started = false, busy = false, cols = [], nodes = [], ncol = 0;
const feed = $('#feed'), sentinel = $('#sentinel');
const colCount = () => innerWidth < 520 ? 2 : innerWidth < 860 ? 3 : innerWidth < 1200 ? 4 : 5;
function place(n) { let m = cols[0]; for (const c of cols) if (c.offsetHeight < m.offsetHeight) m = c; m.appendChild(n); }
function buildCols() { ncol = colCount(); feed.replaceChildren(); cols = []; for (let i = 0; i < ncol; i++) { const c = el('div', 'col'); feed.appendChild(c); cols.push(c); } nodes.forEach(place); }
function cardFor(p, tag) {
  const a = el('a', 'pc'); a.href = '#/profile/' + p.id; a.dataset.id = p.id.toString(); a.appendChild(art(p));
  if (tag) a.appendChild(el('span', 'tg', tag));
  const i = el('div', 'in'), L = 55 + Number(p.id % 3n) * 55;
  i.append(el('div', 'id', 'ID//' + p.id.toString()), el('h3', '', p.name), el('p', 'rk', p.rank + ' · ' + p.host), el('p', '', p.bio.slice(0, L) + '…'), el('div', 'des', p.des));
  a.appendChild(i); return a;
}
function addBatch(n) {
  for (let i = 0; i < n; i++) { try { const c = cardFor(genProfile(nextId)); nodes.push(c); place(c); } catch (e) { console.error(e); } nextId += 1n; }
  updateStats();
}
function fill() {
  if (busy || views.archive.hidden) return; busy = true;
  requestAnimationFrame(() => {
    if (colCount() !== ncol) buildCols();
    let n = 0; while (sentinel.getBoundingClientRect().top < innerHeight + 2000 && n++ < 4) addBatch(16);
    busy = false;
  });
}
function startFeed() {
  if (!started) { started = true; buildCols(); addBatch(24);
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) fill(); }, { rootMargin: '2000px' }).observe(sentinel);
    window.addEventListener('scroll', fill, { passive: true }); window.addEventListener('resize', fill); setInterval(fill, 700);
  }
  fill();
}

/* ===== Search ===== */
const results = $('#results'), qi = $('#q');
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9' -]+/g, ' ').replace(/\s+/g, ' ').trim();
function lev(a, b) { if (Math.abs(a.length - b.length) > 2) return 9; const d = []; for (let i = 0; i <= a.length; i++) d[i] = [i]; for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; }
const FN = FIRST.map(norm), LN = LAST.map(norm);
function tokScore(t, p) {
  if (!p._n) p._n = { nw: norm(p.name).split(' '), o: norm(p.rank + ' ' + p.host + ' ' + p.des + ' ' + p.bio) };
  let s = 0;
  for (const w of p._n.nw) { if (w === t) s = Math.max(s, 4); else if (w.startsWith(t)) s = Math.max(s, 3); else if (t.length > 2 && w.includes(t)) s = Math.max(s, 2); else if (t.length > 3 && lev(w, t) <= (t.length > 6 ? 2 : 1)) s = Math.max(s, 1.5); }
  if (!s && t.length > 1 && p._n.o.includes(t)) s = 1;
  return s;
}
function showResults(title, items) {
  results.replaceChildren(); results.hidden = false;
  const h = el('div', 'rhead'), c = el('button', '', 'Clear'); c.type = 'button'; c.onclick = () => { qi.value = ''; results.hidden = true; };
  h.append(el('span', '', title), c); results.appendChild(h);
  const g = el('div', 'rgrid'); items.forEach(([p, t]) => g.appendChild(cardFor(p, t))); if (items.length) results.appendChild(g);
}
function search(q) {
  q = q.trim(); if (!q) { results.hidden = true; return; }
  const m = q.match(/^(?:profile|id|no|number|num)?[\s.#:№-]*(\d+)$/i);
  if (m) {
    const id = BigInt(m[1].replace(/^0+(?=\d)/, ''));
    if (id < 1n) return showResults('Profile IDs start at 1.', []);
    const it = [[genProfile(id), 'EXACT']]; if (id > 1n) it.push([genProfile(id - 1n), 'PREV']); it.push([genProfile(id + 1n), 'NEXT']);
    return showResults('Exact match: Profile ' + id, it);
  }
  const toks = norm(q).split(' ').filter(Boolean);
  if (!toks.length) return showResults('Type a name, rank, Shield Host or ID number.', []);
  const cand = new Map(), add = p => cand.set(p.id.toString(), p);
  for (let i = 1n; i <= 3000n; i++) add(genProfile(i));
  const F = new Set(), L = new Set();
  toks.forEach(t => { if (/^\d+$/.test(t)) { const id = BigInt(t); if (id >= 1n) add(genProfile(id)); return; } FN.forEach((n, k) => { if (n.startsWith(t) || (t.length > 3 && lev(n, t) <= 1)) F.add(k); }); LN.forEach((n, k) => { if (n.startsWith(t) || (t.length > 3 && lev(n, t) <= 1)) L.add(k); }); });
  if (F.size || L.size) { const FF = F.size ? [...F] : [...Array(40).keys()], LL = L.size ? [...L] : [...Array(40).keys()]; for (let c = 0n; c < 3n; c++) for (const f of FF) for (const l of LL) add(genProfile(BigInt(f + 40 * l + 1) + 1600n * c)); }
  const full = [], part = [];
  cand.forEach(p => { let tot = 0, hit = 0; for (const t of toks) { const v = /^\d+$/.test(t) ? (p.id.toString() === t.replace(/^0+(?=\d)/, '') ? 5 : 0) : tokScore(t, p); if (v > 0) hit++; tot += v; } if (hit === toks.length) full.push([tot, p]); else if (hit) part.push([tot, p]); });
  const srt = a => a.sort((x, y) => y[0] - x[0] || (x[1].id < y[1].id ? -1 : 1)).slice(0, 48).map(x => [x[1], null]);
  if (full.length) { const r = srt(full); return showResults(r.length + ' results for “' + q + '”', r); }
  if (part.length) { const r = srt(part); return showResults('No exact match. Closest records for “' + q + '”', r); }
  showResults('Nothing found for “' + q + '”. Try a name (Aurelian), a rank (Warden), a Shield Host (Solar Watch) or an ID number.', []);
}
$('#sform').addEventListener('submit', e => { e.preventDefault(); search(qi.value); });
qi.addEventListener('input', () => { clearTimeout(search.t); search.t = setTimeout(() => search(qi.value), 200); });
qi.addEventListener('keydown', e => { if (e.key === 'Escape') { qi.value = ''; results.hidden = true; } });

/* ===== Detail ===== */
function showDetail(id) {
  const p = genProfile(id), d = views.detail; d.replaceChildren();
  d.appendChild(Object.assign(el('a', 'back', 'Back to archive'), { href: '#/archive' }));
  const big = el('div', 'big'); big.appendChild(art(p));
  const i = el('div'); i.append(el('p', 'seal', 'Profile № ' + id.toString()), el('h1', '', p.name));
  const dl = el('dl'); [['Rank', p.rank], ['Shield Host', p.host], ['Designation', p.des], ['ID', id.toString()]].forEach(([k, v]) => dl.append(el('dt', '', k), el('dd', '', v)));
  i.append(dl, el('p', 'lore', p.bio)); big.appendChild(i); d.appendChild(big);
  const sec = (t, c) => { const s = el('section', 'panel'); s.appendChild(el('h2', '', t)); s.appendChild(c); d.appendChild(s); };
  const st = el('div', 'stats'); p.stats.forEach(([k, v]) => { const s = el('div', 'stat'); s.append(el('b', '', v), el('span', '', k)); st.appendChild(s); }); sec('Statistics', st);
  const ul = el('ul', 'act'); p.acts.forEach(a => ul.appendChild(el('li', '', a))); sec('Activity Records', ul);
  const pu = el('ul', 'act'); p.posts.forEach(a => pu.appendChild(el('li', '', a))); sec('Generated Posts', pu);
  const mu = el('ul', 'act'); p.media.forEach(([k, v]) => mu.appendChild(el('li', '', k + ': ' + v))); sec('Media Records', mu);
}

/* ===== Main profile ===== */
const avatar = $('#avatar'); avatar.onerror = () => { avatar.onerror = null; avatar.src = 'profile.png'; }; avatar.src = IMG_URL;
const ACH = [
  ['canon', 'Guardians of the Throne', 'The Custodes have served as the Emperor\'s personal guard since the Imperium\'s founding.'],
  ['canon', 'Defence of the Imperial Palace', 'Custodians stood against the traitor legions during the Siege of Terra.'],
  ['canon', 'Captain-General Constantin Valdor', 'Led the Adeptus Custodes during the Horus Heresy.'],
  ['canon', 'Shield Hosts', 'Organised in Shield Hosts such as the Dread Host, Shadowkeepers and Aquilan Shield.'],
  ['custom', 'Archive Keeper of Records', 'Custom entry: this archive preserves a wall of posts under one eternal profile.'],
  ['custom', 'Unbroken Vigil', 'Custom entry: a profile that never changes place in the archive.']
];
const ACT = $('#act'), wall = $('#wall');
$('#ach').replaceChildren(...ACH.map(([t, h, p]) => { const c = el('div', 'card'); c.append(Object.assign(el('span', 'b ' + t, t === 'canon' ? 'Canon' : 'Archive')), el('h3', '', h), el('p', '', p)); return c; }));

/* ===== Posts ===== */
let posts = [], lastOK = null;
function parsePosts(txt) {
  const out = [], cur = []; const flush = () => { const s = cur.join('\n').trim(); if (s) out.push(s); cur.length = 0; };
  txt.replace(/^\uFEFF/, '').split(/\r?\n/).forEach(l => l.trim() === '$' ? flush() : cur.push(l)); flush(); return out;
}
const IMG = /\.(png|jpe?g|gif|webp|avif|svg|bmp)$/i, VID = /\.(mp4|webm|ogv|mov|m4v)$/i, AUD = /\.(mp3|wav|ogg|oga|m4a|aac|flac)$/i;
function ghRaw(u) { const m = u.match(/^https:\/\/github\.com\/([^\/]+)\/([^\/]+)\/blob\/(.+)$/); return m ? `https://raw.githubusercontent.com/${m[1]}/${m[2]}/${m[3]}` : null; }
const SOCIAL = [[/instagram\.com/, 'Instagram'], [/(^|\.)(x|twitter)\.com$/, 'X / Twitter'], [/tiktok\.com/, 'TikTok'], [/reddit\.com|redd\.it/, 'Reddit'], [/discord\.gg|discord\.com/, 'Discord invite'], [/t\.me|telegram/, 'Telegram'], [/linkedin\.com/, 'LinkedIn'], [/twitch\.tv/, 'Twitch'], [/pinterest\./, 'Pinterest'], [/spotify\.com/, 'Spotify'], [/soundcloud\.com/, 'SoundCloud']];
function classify(raw) {
  let u; try { u = new URL(raw); } catch (e) { return null; }
  if (!/^https?:$/.test(u.protocol)) return null;
  const h = u.hostname.replace(/^(www|m)\./, ''), path = u.pathname, href = u.href, o = { href, host: h, kind: 'link', label: h };
  if (h === 'youtu.be' || h.endsWith('youtube.com')) {
    const list = u.searchParams.get('list'); let v = u.searchParams.get('v'); const sm = path.match(/^\/(?:shorts|embed|live)\/([\w-]{6,})/);
    if (h === 'youtu.be') v = path.slice(1).split('/')[0]; if (sm) v = sm[1];
    if (path === '/playlist' && list) return { ...o, kind: 'embed', label: 'YouTube playlist', src: 'https://www.youtube-nocookie.com/embed/videoseries?list=' + encodeURIComponent(list), media: 'video' };
    if (v && /^[\w-]{6,}$/.test(v)) return { ...o, kind: 'embed', label: sm && path.startsWith('/shorts') ? 'YouTube Short' : 'YouTube video', src: 'https://www.youtube-nocookie.com/embed/' + v, media: 'video', tall: !!sm && path.startsWith('/shorts') };
    if (/^\/(@|channel\/|c\/|user\/)/.test(path)) return { ...o, label: 'YouTube channel' };
    return { ...o, label: 'YouTube' };
  }
  if (h === 'fb.watch' || h.endsWith('facebook.com') || h === 'fb.com') {
    const q = encodeURIComponent(href); let label = 'Facebook page / profile', emb = null;
    if (/\/reel\//.test(path)) { label = 'Facebook reel'; emb = 'video'; } else if (/\/videos?\/|\/watch|^\/fb\.watch/.test(path) || h === 'fb.watch') { label = 'Facebook video'; emb = 'video'; } else if (/\/posts\/|permalink|story_fbid|\/share\/p\//.test(path + u.search)) { label = 'Facebook post'; emb = 'post'; }
    return emb ? { ...o, kind: 'embed', label, tall: emb === 'post', media: emb === 'video' ? 'video' : null, src: `https://www.facebook.com/plugins/${emb}.php?href=${q}&show_text=false&width=500` } : { ...o, label };
  }
  if (h === 'github.com' || h === 'raw.githubusercontent.com') {
    const raw = ghRaw(href) || (h.startsWith('raw.') ? href : null);
    if (raw) { const f = raw.split('?')[0]; return { ...o, label: 'GitHub file', raw, media: IMG.test(f) ? 'photo' : VID.test(f) ? 'video' : AUD.test(f) ? 'audio' : null, kind: IMG.test(f) ? 'img' : VID.test(f) ? 'vid' : AUD.test(f) ? 'aud' : 'link', src: raw }; }
    return { ...o, label: 'GitHub' };
  }
  const f = path;
  if (IMG.test(f)) return { ...o, kind: 'img', label: 'Image', src: href, media: 'photo' };
  if (VID.test(f)) return { ...o, kind: 'vid', label: 'Video', src: href, media: 'video' };
  if (AUD.test(f)) return { ...o, kind: 'aud', label: 'Audio', src: href, media: 'audio' };
  for (const [re, n] of SOCIAL) if (re.test(h)) return { ...o, label: n };
  return o;
}
function renderPost(text, i) {
  const art = el('article', 'post'); art.appendChild(el('div', 'meta', 'RECORD ' + (i + 1)));
  const t = el('div', 'txt'), items = [], seen = new Set(); let last = 0, m; const re = /https?:\/\/[^\s<>"']+/g;
  while ((m = re.exec(text))) {
    let url = m[0].replace(/[.,;:!?)\]}'"]+$/, ''); t.appendChild(document.createTextNode(text.slice(last, m.index)));
    const c = classify(url), a = el('a', '', url); a.href = c ? c.href : '#'; a.target = '_blank'; a.rel = 'noopener noreferrer nofollow';
    if (c) t.appendChild(a); else t.appendChild(document.createTextNode(url));
    last = m.index + url.length; re.lastIndex = last; if (c && !seen.has(c.href)) { seen.add(c.href); items.push(c); }
  }
  t.appendChild(document.createTextNode(text.slice(last))); art.appendChild(t);
  const imgs = items.filter(c => c.kind === 'img'), others = items.filter(c => c.kind !== 'img');
  const counts = { photo: 0, video: 0, audio: 0 };
  if (imgs.length) { const g = el('div', 'media' + (imgs.length > 1 ? ' g2' : '')); imgs.forEach(c => { const im = el('img'); im.loading = 'lazy'; im.decoding = 'async'; im.alt = 'Post image'; im.referrerPolicy = 'no-referrer'; im.src = c.src; im.onerror = () => im.remove(); g.appendChild(im); counts.photo++; }); art.appendChild(g); }
  if (others.length) {
    const g = el('div', 'media');
    others.forEach(c => {
      if (c.kind === 'embed') { const w = el('div', 'emb' + (c.tall ? ' tall' : '')), f = el('iframe'); f.loading = 'lazy'; f.src = c.src; f.title = c.label; f.allow = 'encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.sandbox = 'allow-scripts allow-same-origin allow-presentation allow-popups'; w.appendChild(f); g.appendChild(w); }
      else if (c.kind === 'vid') { const v = el('video'); v.controls = true; v.preload = 'metadata'; v.playsInline = true; v.src = c.src; g.appendChild(v); }
      else if (c.kind === 'aud') { const a = el('audio'); a.controls = true; a.preload = 'none'; a.src = c.src; g.appendChild(a); }
      if (c.media === 'video' || c.media === 'audio') counts[c.media]++; else if (c.media === 'photo' && c.kind !== 'img') counts.photo++;
      const k = el('div', 'lc'); k.appendChild(el('small', '', c.label)); const a = el('a', '', c.host); a.href = c.href; a.target = '_blank'; a.rel = 'noopener noreferrer nofollow'; k.appendChild(a);
      if (c.raw) { const r = el('a', '', 'Raw file'); r.href = c.raw; r.target = '_blank'; r.rel = 'noopener noreferrer'; k.appendChild(r); }
      g.appendChild(k);
    });
    art.appendChild(g);
  }
  art._counts = counts; return art;
}
let totals = { photo: 0, video: 0, audio: 0 };
function renderWall() {
  const f = document.createDocumentFragment(); totals = { photo: 0, video: 0, audio: 0 };
  const pf = ($('#pq').value || '').trim().toLowerCase(); let shown = 0;
  posts.forEach((p, i) => { try { const a = renderPost(p, i); for (const k in totals) totals[k] += a._counts[k]; if (!pf || p.toLowerCase().includes(pf)) { f.appendChild(a); shown++; } } catch (e) { console.error(e); } });
  wall.replaceChildren(f); if (!shown) wall.appendChild(el('p', 'note', posts.length ? 'No posts match your search.' : 'No posts found in Post.txt yet.')); updateStats();
}
let loading = false;
async function loadPosts() {
  if (loading) return; loading = true; $('#sync').textContent = 'Syncing…';
  try {
    let txt; const bust = '?t=' + Date.now();
    try { const r = await fetch(POST_URL + bust, { cache: 'no-store' }); if (!r.ok) throw new Error(r.status); txt = await r.text(); }
    catch (e) { const r = await fetch('Post.txt' + bust, { cache: 'no-store' }); if (!r.ok) throw e; txt = await r.text(); }
    const np = parsePosts(txt);
    if (JSON.stringify(np) !== JSON.stringify(posts) || !lastOK) { posts = np; renderWall(); }
    lastOK = new Date(); $('#err').hidden = true; $('#sync').textContent = 'Updated ' + lastOK.toLocaleTimeString();
  } catch (e) { $('#err').hidden = false; $('#sync').textContent = lastOK ? 'Last updated ' + lastOK.toLocaleTimeString() : 'Not loaded'; }
  loading = false;
}
$('#pq').addEventListener('input', () => { clearTimeout(renderWall.t); renderWall.t = setTimeout(renderWall, 200); });
$('#refresh').addEventListener('click', loadPosts);
setInterval(() => { if (!document.hidden) loadPosts(); }, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && lastOK && Date.now() - lastOK > 30000) loadPosts(); });

function updateStats() {
  const S = [['Total Posts', posts.length], ['Photographs', totals.photo], ['Videos', totals.video], ['Audio Records', totals.audio], ['Achievements', ACH.length], ['Profile ID', 'PRIME'], ['Generated Profiles', (nextId - 1n).toString()]];
  $('#stats').replaceChildren(...S.map(([k, v]) => { const s = el('div', 'stat'); s.append(el('b', '', v), el('span', '', k)); return s; }));
  ACT.replaceChildren(...[['Status', 'On vigil at the Imperial Palace'], ['Archive sync', lastOK ? lastOK.toLocaleString() : 'pending'], ['Posts on wall', posts.length], ['Infinite profiles loaded', (nextId - 1n).toString()]].map(([k, v]) => el('li', '', k + ': ' + v)));
}
updateStats(); route(); loadPosts();
