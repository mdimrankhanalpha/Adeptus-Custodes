(() => {
'use strict';
// Older Android browsers (before Chrome 86) lack replaceChildren; without this nothing renders.
[Element, DocumentFragment].forEach(T => { if (!T.prototype.replaceChildren) T.prototype.replaceChildren = function (...kids) { while (this.firstChild) this.removeChild(this.firstChild); this.append(...kids); }; });
const RAW = 'https://raw.githubusercontent.com/mdimrankhanalpha/Adeptus-Custodes/main/';
const REPO = 'https://github.com/mdimrankhanalpha/Adeptus-Custodes';
const REFRESH_MS = 3 * 60 * 1000;
const $ = s => document.querySelector(s);
const el = (tag, attrs, ...kids) => {
  const n = document.createElement(tag);
  for (const k in attrs || {}) {
    const v = attrs[k];
    if (v === false || v == null) continue;
    if (k === 'class') n.className = v; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v === true ? '' : v);
  }
  n.append(...kids.filter(k => k != null && k !== false));
  return n;
};
const ext = (href, text, cls) => el('a', { href, target: '_blank', rel: 'noopener noreferrer nofollow', class: cls }, text);
const store = {
  get(k, s = localStorage) { try { return JSON.parse(s.getItem(k)); } catch { return null; } },
  set(k, v, s) { try { (s || localStorage).setItem(k, JSON.stringify(v)); } catch {} }
};
const session = () => { try { return sessionStorage; } catch { return null; } };
function lru(max) { const m = new Map(); return (k, make) => { let v = m.get(k); if (v !== undefined) m.delete(k); else v = make(); m.set(k, v); if (m.size > max) m.delete(m.keys().next().value); return v; }; }

/* ───────── deterministic generator ───────── */
function rng(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  let a = h >>> 0;
  const next = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  next.int = (lo, hi) => lo + Math.floor(next() * (hi - lo + 1));
  next.pick = arr => arr[Math.floor(next() * arr.length)];
  return next;
}
const words = s => s.split(' ');
const GIVEN = [...new Set(words('Aure Val Cast Sever Tiber Octav Lucan Mar Cass Dec Hadr Vitell Aqui Sol Ignat Corv Maxim Aeth Drus Quint Septim Valer Adrast Calid Heli Orest Pertin Theod Ulpi Vesper Alar Domit Ennod Flav Gall Isaur Jovi Leont Nerv Pall').flatMap(a => words('ian ius ander eus oran icus ael andros imus orian entis aric ulon ivar').map(b => a + b)).filter(v => !/ii|aa|iae|aea|eae|iau|iu[aeo]/i.test(v)))];
const SECOND = words('Aurelan Castellane Varro Salvian Draconis Heliodor Maelthas Corvane Ostian Palatine Ravenor Solari Taurentis Vigilan Ardent Calvaris Dorian Escalus Ferrant Gravian Hyperion Imbrius Justinar Kaestor Lucerne Mandrake Novarre Obrecht Praxus Quirinal Regulan Sabine Tessaract Umbric Valcourt Wardane Xanthis Ysolde Zephyrin Amadan Belisar Cyprian Demetor Evander Fabricor Galenus Honorat Illyrian Juvenal Karsican Lysander Metellus Narses Orsini Pellucid Quillon Rhadam Sertorius Tancred Ursinus Vantor');
const EPITHET = words('the-Unsleeping of-the-Lion-Gate the-Steadfast of-the-Eternal-Vigil the-Oathbound of-the-Sanctum the-Unbroken of-the-Inner-Ward the-Silent of-the-Sunlit-Stair the-Resolute of-the-Ninth-Bastion the-Watchful of-the-Auric-Hall the-Implacable of-the-High-Terrace the-Faithful of-the-Throne-Approach the-Austere of-the-Seventh-Arch the-Incorruptible of-the-Western-Rampart the-Patient of-the-Obsidian-Door the-Valiant of-the-Hall-of-Oaths the-Undaunted of-the-Gilded-Causeway the-Solemn of-the-Last-Threshold the-Adamant of-the-Dawn-Parapet the-Exalted of-the-Deep-Vault the-Unyielding of-the-Crimson-Court').map(s => s.replace(/-/g, ' '));
const NG = BigInt(GIVEN.length), NS = BigInt(SECOND.length), NE = BigInt(EPITHET.length), N = NG * NS * NE;
const gcd = (a, b) => b ? gcd(b, a % b) : a;
let MUL = N * 618n / 1000n; while (gcd(MUL, N) !== 1n) MUL += 2n;
function modInv(a, m) { let [r0, r1, s0, s1] = [m, a, 0n, 1n]; while (r1) { const q = r0 / r1; [r0, r1] = [r1, r0 - q * r1]; [s0, s1] = [s1, s0 - q * s1]; } return (s0 % m + m) % m; }
const INV = modInv(MUL, N);
// Name <-> ID is a bijection, so names never repeat and a full name resolves straight to its ID.
function nameFor(n) {
  const z = n - 1n, cycle = z / N, k = ((z % N) * MUL + 1237n) % N;
  const g = k % NG, s = (k / NG) % NS, e = k / NG / NS;
  return `${GIVEN[Number(g)]} ${SECOND[Number(s)]} ${EPITHET[Number(e)]}${cycle ? `, Vigil ${cycle + 1n}` : ''}`;
}
const lc = a => new Map(a.map((v, i) => [v.toLowerCase(), BigInt(i)]));
const GI = lc(GIVEN), SI = lc(SECOND), EI = lc(EPITHET);
function idFromName(q) {
  const m = q.trim().toLowerCase().replace(/\s+/g, ' ').match(/^(\S+) (\S+) (.+?)(?:, vigil (\d{1,2000}))?$/);
  if (!m || !GI.has(m[1]) || !SI.has(m[2]) || !EI.has(m[3])) return null;
  if (m[4] && BigInt(m[4]) < 2n) return null;
  const k = GI.get(m[1]) + NG * (SI.get(m[2]) + NS * EI.get(m[3]));
  const z = (((k - 1237n) % N + N) * INV) % N;
  return z + (m[4] ? (BigInt(m[4]) - 1n) * N : 0n) + 1n;
}

const HOSTS = [
  { n: "Dread Host", c: '#c22a2f', d: '#3d090c', e: 'flame', t: "The Custodes' spearhead, committed when the Emperor's enemies must be met and destroyed head-on." },
  { n: "Shadowkeepers", c: '#8d7a62', d: '#17110f', e: 'key', t: "Wardens of the Dark Cells beneath the Imperial Palace, where perilous things are held." },
  { n: "Solar Watch", c: '#ffb52e', d: '#3b2205', e: 'sun', t: "Sentinels of the approaches to Terra and the Sol System." },
  { n: "Aquilan Shield", c: '#e6c675', d: '#32270f', e: 'tower', t: "Protectors dispatched to guard people and places vital to the Emperor's purposes." },
  { n: "Emissaries Imperatus", c: '#e9dfc8', d: '#3a1620', e: 'star', t: "Bearers of the Emperor's will, who seek and act upon signs of his design." },
  { n: "Emperor's Chosen", c: '#ffd477', d: '#4a0b12', e: 'crown', t: "A Shield Host famed for veterans of exceptional prowess and long, honoured service." }
];
const ROLES = [
  ['Custodian Guard', 6, ['guardian spear', 'sentinel blade and storm shield']],
  ['Custodian Warden', 3, ['castellan axe', 'guardian spear']],
  ['Allarus Custodian', 2, ['guardian spear', 'castellan axe']],
  ['Venatari Custodian', 2, ['venatari lance', 'kinetic destroyer and tarsus buckler']],
  ['Vertus Praetor', 2, ['interceptor lance']],
  ['Vexilus Praetor', 1, ['praetorian vexilla and misericordia']],
  ['Shield-Captain', 1, ['guardian spear', 'castellan axe', 'sentinel blade and storm shield']]
].flatMap(([r, w, arms]) => Array(w).fill([r, arms]));
const OFFICE = words('Warden Sentinel Keeper Bastion Vigil Aegis Lantern Custos');
const POSTING = ['the Lion\'s Gate approaches', 'a sealed gallery of the Imperial Palace', 'the outer ramparts', 'an orbital station above Terra', 'a pilgrim causeway', 'the archive vaults', 'a high bastion overlooking the Palace', 'a void escort in the Sol System'];
const ORIGIN = ['Given to the Ten Thousand as an infant of a Terran noble line', 'Raised within the Palace from earliest childhood', 'Offered in tribute by an ancient house of Terra', 'Chosen after years of unsparing trial'];
const TEMPER = ['speaks rarely and misses nothing', 'studies old campaign ledgers between watches', 'is known for exacting rehearsal of every defence', 'tests the Palace wards by planning how to breach them', 'keeps a careful roll of names earned in service', 'favours patience over spectacle', 'debates philosophy with fellow sentinels', 'maintains wargear with ceremonial precision'];
const DEEDS = ['Held a threshold alone until relief arrived', 'Exposed an infiltrator inside the outer wards', 'Completed an unbroken century-watch', 'Escorted an Imperial envoy through contested space', 'Led a night sortie against a cult uprising', 'Recovered a lost vexilla fragment', 'Prevailed in a Blood Game infiltration trial', 'Sealed a breached vault', 'Stood honour guard in the Hall of Oaths', 'Hunted a xenos raider across the Sol approaches'];
const LOG = ['Watch relieved without incident. The wards were inspected twice.', 'Blood Game rehearsal complete. Two weaknesses found and recorded for correction.', 'Wargear rites observed. Auramite seals verified.', 'A new name has been engraved within my armour.', 'Escort duty concluded. The charge arrived unharmed.', 'Reviewed the old defence ledgers. The past still teaches.', 'Alarm raised in the lower galleries; source contained.', 'Stood the dawn watch. No shadow passed.', 'Drilled with fellow sentinels until the third bell.'];

const profileCache = lru(800), seen = new Set();
function profile(id) {
  return profileCache(id, () => {
    const n = BigInt(id), r = rng('custodes:' + id);
    const host = r.pick(HOSTS), [rank, arms] = r.pick(ROLES), weapon = r.pick(arms);
    const name = nameFor(n), designation = `${r.pick(OFFICE)} ${host.n.split(' ')[0].replace("'s", '').toUpperCase().slice(0, 3)}-${id}`;
    const posting = r.pick(POSTING), t1 = r.pick(TEMPER), origin = r.pick(ORIGIN);
    const bio = `${origin}, ${name.split(' ')[0]} serves as a ${rank} of the ${host.n}. Assigned to ${posting}, this guardian carries a ${weapon} and ${t1}.`;
    const pool = DEEDS.slice(), deeds = [];
    for (let i = 0, c = r.int(3, 5); i < c; i++) deeds.push(pool.splice(r.int(0, pool.length - 1), 1)[0]);
    const stats = { 'Years of vigil': r.int(12, 640), 'Deployments': r.int(3, 180), 'Names earned': r.int(4, 90), 'Honours recorded': deeds.length };
    const lp = LOG.slice(), posts = [];
    for (let i = 0, c = r.int(3, 5), d = r.int(990, 999); i < c; i++, d -= r.int(1, 4)) posts.push({ date: `${r.int(100, 999)}.M41 · entry ${c - i}`, text: lp.splice(r.int(0, lp.length - 1), 1)[0] });
    posts.forEach((p, i) => p.date = `Watch log ${posts.length - i}`);
    return { id, name, rank, weapon, host, designation, bio, deeds, stats, posts, posting };
  });
}
const hay = p => `${p.name} ${p.designation} ${p.rank} ${p.host.n} ${p.weapon} ${p.bio} ${p.deeds.join(' ')} ${p.posts.map(x => x.text).join(' ')}`.toLowerCase();

/* ───────── procedural heraldic crests (original designs) ───────── */
const SHIELDS = [
  'M200 92L318 126V262Q310 366 200 424Q90 366 82 262V126Z',
  'M88 112H312V292L200 426L88 292Z',
  'M200 86C246 120 286 112 322 108C300 168 340 220 308 294C282 360 236 386 200 428C164 386 118 360 92 294C60 220 100 168 78 108C114 112 154 120 200 86Z',
  'M118 98H282L322 150V300L262 412H138L78 300V150Z',
  'M200 88C292 88 322 170 322 250C322 350 252 402 200 430C148 402 78 350 78 250C78 170 108 88 200 88Z',
  'M92 100Q146 128 200 100Q254 128 308 100V270Q300 372 200 428Q100 372 92 270Z',
  'M200 80L326 168L296 342L200 430L104 342L74 168Z'
];
const poly = pts => 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
const star = (cx, cy, n, R, r, rot = -Math.PI / 2) => poly(Array.from({ length: n * 2 }, (_, i) => { const a = rot + i * Math.PI / n, q = i % 2 ? r : R; return [cx + Math.cos(a) * q, cy + Math.sin(a) * q]; }));
const CHARGES = {
  sun: r => `<path d="${star(200, 245, r.int(10, 18), 78, 42)}"/><circle cx="200" cy="245" r="30" fill="url(#j)"/>`,
  star: r => `<path d="${star(200, 245, r.int(4, 8), 82, 25)}"/><path d="${star(200, 245, 4, 36, 10, 0)}" fill="url(#j)"/>`,
  tower: () => '<path d="M148 318V222h-10v-48h24v18h24v-18h28v18h24v-18h24v48h-10v96zM186 318v-42q14-24 28 0v42z" fill-rule="evenodd"/><path d="M192 222h16v28h-16z" fill="url(#j)"/>',
  key: () => '<path d="M200 166a37 37 0 0 1 13 72v34h30v17h-30v12h22v17h-22v14l-13 14-13-14v-94a37 37 0 0 1 13-72zm0 20a17 17 0 1 0 .1 0z" fill-rule="evenodd"/><circle cx="200" cy="203" r="10" fill="url(#j)"/>',
  flame: () => '<path d="M204 158c8 44 58 56 52 110c-4 36-28 56-56 56s-58-22-56-60c2-26 18-40 28-52c0 20 8 28 18 30c-14-34-4-62 14-84z"/><path d="M201 244c28 26 28 62-1 64c-27-1-28-34 1-64z" fill="url(#j)"/>',
  crown: () => '<path d="M134 296l-12-104 44 44 34-72 34 72 44-44-12 104z"/><path d="M134 304h132v22H134z"/><circle cx="200" cy="266" r="15" fill="url(#j)"/>',
  mountain: () => '<path d="M122 314l54-104 22 38 24-60 58 126z"/><circle cx="200" cy="178" r="17" fill="url(#j)"/>',
  hourglass: () => '<path d="M148 170h104v18c-4 34-34 40-40 57c6 17 36 23 40 57v18H148v-18c4-34 34-40 40-57c-6-17-36-23-40-57z"/><path d="M178 205h44l-22 28zM170 304l30-30 30 30z" fill="url(#j)"/>',
  lantern: () => '<path d="M188 160h24v18l30 22v12h-8l-8 82h14v20h-80v-20h14l-8-82h-8v-12l30-22z"/><path d="M180 222h40l-5 62h-30z" fill="url(#j)"/>',
  gate: () => '<path d="M138 320V228q0-48 62-76q62 28 62 76v92h-22v-88q-4-32-40-50q-36 18-40 50v88z"/><path d="M178 226h8v94h-8zm18-14h8v108h-8zm18 14h8v94h-8z" fill="url(#j)"/>',
  rose: r => { const n = r.int(5, 8); return Array.from({ length: n }, (_, i) => `<ellipse cx="200" cy="200" rx="24" ry="44" transform="rotate(${i * 360 / n} 200 245)"/>`).join('') + '<circle cx="200" cy="245" r="23" fill="url(#j)"/>'; },
  knot: () => '<g fill="none" stroke="url(#g)" stroke-width="13"><path d="M200 168l77 77-77 77-77-77z"/><circle cx="200" cy="245" r="48"/></g><circle cx="200" cy="245" r="19" fill="url(#j)"/>'
};
const CHARGE_KEYS = Object.keys(CHARGES);
const TINTS = [['#b3182b', '#2a0409'], ['#7d0d1b', '#100305'], ['#4a1017', '#080506'], ['#c23a1d', '#2b0705'], ['#5e3417', '#0d0705'], ['#8c1236', '#1d0410']];
const GOLDS = [['#fff0bd', '#d5a13b', '#5a3a10'], ['#ffe6a0', '#b98527', '#3d2509'], ['#ffd9a8', '#a8692f', '#3a1d0b'], ['#fff7d8', '#c9a859', '#52421c']];
function scenery(kind, r) {
  let s = '';
  if (kind === 0) for (let i = 0; i < 5; i++) { const x = i * 96 - 20; s += `<path d="M${x} 500V${r.int(150, 210)}q40-${r.int(70, 120)} 80 0V500" fill="#040203" opacity=".7" stroke="#94702d" stroke-opacity=".35"/>`; }
  if (kind === 1) for (let i = 0; i < 24; i++) s += `<path d="M200 245L${(200 + 420 * Math.cos(i * .2618)).toFixed()} ${(245 + 420 * Math.sin(i * .2618)).toFixed()}" stroke="#ffd477" stroke-opacity=".13" stroke-width="${i % 2 ? 2 : 8}"/>`;
  if (kind === 2) for (let i = 0; i < 12; i++) s += `<circle cx="${r.int(0, 400)}" cy="${r.int(40, 470)}" r="${r.int(30, 100)}" fill="url(#m)"/>`;
  if (kind === 3) { for (let i = 1; i < 7; i++) s += `<circle cx="200" cy="245" r="${i * 42}" fill="none" stroke="#d5a13b" stroke-opacity=".2" stroke-dasharray="${r.int(2, 40)} ${r.int(3, 18)}"/>`; }
  if (kind === 4) { for (let x = 10; x < 400; x += r.int(44, 64)) { const h = r.int(120, 330); s += `<path d="M${x} 500V${500 - h}l16-${r.int(25, 70)} 16 ${r.int(25, 70)}V500z" fill="#050203" opacity=".78"/><circle cx="${x + 16}" cy="${520 - h}" r="3" fill="#ffd477"/>`; } }
  if (kind === 5) for (let y = 0; y < 500; y += 40) for (let x = (y / 40 % 2) * 25; x < 420; x += 50) s += `<path d="M${x} ${y}l25 20-25 20-25-20z" fill="none" stroke="#d5a13b" stroke-opacity=".14"/>`;
  return s;
}
const crestCache = lru(240);
function crest(key, hostIndex) {
  return crestCache(key, () => {
    const r = rng('crest:' + key);
    const tint = r.pick(TINTS), g = r.pick(GOLDS), shield = r.pick(SHIELDS), bg = r.int(0, 5), lx = r.int(5, 95);
    const charge = hostIndex != null ? HOSTS[hostIndex].e : r.pick(CHARGE_KEYS);
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="400" height="500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${g[0]}"/><stop offset=".3" stop-color="${g[1]}"/><stop offset=".52" stop-color="${g[2]}"/><stop offset=".74" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[2]}"/></linearGradient><radialGradient id="b" cx="${lx}%" cy="${r.int(10, 50)}%" r="90%"><stop stop-color="${tint[0]}"/><stop offset="1" stop-color="${tint[1]}"/></radialGradient><linearGradient id="f" x1="0" y1="0" x2=".4" y2="1"><stop stop-color="${tint[0]}"/><stop offset="1" stop-color="#090506"/></linearGradient><radialGradient id="j" cx="35%" cy="30%"><stop stop-color="#ffd0b0"/><stop offset=".3" stop-color="#ff3b24"/><stop offset="1" stop-color="#4a0207"/></radialGradient><radialGradient id="m"><stop stop-color="#e0262f" stop-opacity=".38"/><stop offset="1" stop-color="#e0262f" stop-opacity="0"/></radialGradient><clipPath id="c"><path d="${shield}"/></clipPath></defs><rect width="400" height="500" fill="url(#b)"/>${scenery(bg, r)}`;
    // arms crossed behind the shield
    const arm = r.int(0, 3), ang = r.int(24, 44);
    const head = ['<path d="M200 12l17 48-12 30h-10l-12-30z"/>', '<path d="M195 30c55 5 55 70 0 78l10-39z"/><path d="M200 8l6 24h-12z"/>', '<path d="M200 6q22 52 10 100h-20q-12-48 10-100z"/>', '<circle cx="200" cy="52" r="26" fill="none" stroke="url(#g)" stroke-width="9"/><path d="M200 8l9 30h-18z"/>'][arm];
    for (const a of [-ang, ang]) s += `<g transform="rotate(${a} 200 260)" fill="url(#g)" stroke="#1b0d04" stroke-width="2"><path d="M195 80h10v390h-10z"/>${head}<circle cx="200" cy="468" r="11"/><path d="M188 108h24v9h-24z"/></g>`;
    // halo and rivets
    s += `<g fill="none" stroke="${g[1]}"><circle cx="200" cy="245" r="184" stroke-opacity=".35" stroke-width="2"/><circle cx="200" cy="245" r="172" stroke-opacity=".5" stroke-width="7" stroke-dasharray="2 13"/><circle cx="200" cy="245" r="158" stroke-opacity=".25"/></g>`;
    for (let y = 80; y < 440; y += 60) s += `<circle cx="20" cy="${y}" r="3.5" fill="${g[0]}"/><circle cx="380" cy="${y}" r="3.5" fill="${g[0]}"/>`;
    // mantling
    const feathers = r.int(5, 9), spread = r.int(9, 15), len = r.int(100, 145), mk = r.int(0, 2);
    for (const side of [1, -1]) { let w = ''; for (let i = 0; i < feathers; i++) { const L = len - i * 8, y = 150 + i * spread * 1.5; w += mk === 0 ? `<path d="M276 ${y}q${L * .5}-34 ${L}-${58 - i * 4}q-${L * .22} 52-${L} ${78}z"/>` : mk === 1 ? `<path d="M280 ${y}c70-60 ${L} 0 ${L - 28} 36c0-30-40-34-${L - 28} 4z"/>` : `<path d="M280 ${y}l${L} ${i * 6 - 30}-24 24z"/>`; } s += `<g fill="url(#${r() < .35 ? 'f' : 'g'})" stroke="#ffd477" stroke-opacity=".55" ${side < 0 ? 'transform="matrix(-1 0 0 1 400 0)"' : ''}>${w}</g>`; }
    // shield body
    s += `<path d="${shield}" transform="translate(0 12)" fill="#000" opacity=".6"/><path d="${shield}" fill="url(#f)"/><g clip-path="url(#c)">`;
    s += r.pick(['<path d="M200 0h200v500H200z" fill="#000" opacity=".34"/>', '<path d="M0 260h400v240H0z" fill="#000" opacity=".38"/>', '<path d="M60 90L360 450h-90L40 170z" fill="url(#g)" opacity=".3"/>', '<path d="M60 360l140-110 140 110v50L200 300 60 410z" fill="url(#g)" opacity=".4"/>', '<path d="M176 60h48v400h-48z" fill="#000" opacity=".36"/>', '']);
    const step = r.int(18, 34), kind = r.int(0, 2);
    for (let y = 100; y < 440; y += step) for (let x = 80 + ((y / step | 0) % 2) * step / 2; x < 330; x += step) s += kind === 0 ? `<circle cx="${x}" cy="${y}" r="1.8" fill="${g[1]}" opacity=".55"/>` : kind === 1 ? `<path d="M${x - 6} ${y}q6-12 12 0" fill="none" stroke="${g[1]}" opacity=".35"/>` : `<path d="M${x} ${y - 6}l4 6-4 6-4-6z" fill="none" stroke="${g[1]}" opacity=".4"/>`;
    s += `<path d="M60 60L240 60 100 430 60 430z" fill="#fff" opacity=".07"/></g><path d="${shield}" fill="none" stroke="url(#g)" stroke-width="15"/><path d="${shield}" fill="none" stroke="#180a03" stroke-width="2"/><g transform="translate(200 255) scale(.86) translate(-200 -255)"><path d="${shield}" fill="none" stroke="url(#g)" stroke-width="3"/><path d="${shield}" fill="none" stroke="${g[0]}" stroke-width="5" stroke-dasharray="1 ${r.int(11, 24)}" stroke-linecap="round"/></g>`;
    if (r() < .55) s += `<circle cx="200" cy="245" r="${r.int(92, 100)}" fill="#0a0405" fill-opacity=".45" stroke="url(#g)" stroke-width="5"/>`;
    const c = CHARGES[charge](r);
    s += `<g fill="#000" opacity=".65" transform="translate(5 8)">${c.replace(/url\(#[gj]\)/g, '#000')}</g><g fill="url(#g)" stroke="#2a1405" stroke-width="2">${c}</g>`;
    // crest above
    const top = r.int(0, 3);
    if (top === 0) s += `<path d="M152 96l-8-48 28 22 28-46 28 46 28-22-8 48q-48-18-96 0z" fill="url(#g)" stroke="#2a1405"/><circle cx="200" cy="72" r="9" fill="url(#j)"/>`;
    else if (top === 1) s += `<path d="${star(200, 62, r.int(8, 16), 46, 22)}" fill="url(#g)"/><circle cx="200" cy="62" r="16" fill="url(#j)" stroke="${g[0]}" stroke-width="3"/>`;
    else if (top === 2) s += `<path d="M144 98q56-96 112 0q-28-30-56-30t-56 30z" fill="url(#g)"/><path d="M200 18l18 34-18 28-18-28z" fill="url(#j)" stroke="url(#g)" stroke-width="5"/>`;
    else for (let i = -3; i <= 3; i++) s += `<path d="M194 92L200 ${24 + Math.abs(i) * 7}L206 92Z" transform="rotate(${i * 17} 200 100)" fill="url(#${i % 2 ? 'f' : 'g'})" stroke="${g[1]}"/>`;
    for (const x of [r.int(100, 116)]) for (const px of [x, 400 - x]) s += `<circle cx="${px}" cy="140" r="9" fill="url(#j)" stroke="url(#g)" stroke-width="4"/>`;
    if (r() < .6) { let lv = ''; for (let i = 0; i < 8; i++) { const a = .35 + i * .13, x = 200 + Math.sin(a) * 158, y = 262 + Math.cos(a) * 172; lv += `<ellipse cx="${x.toFixed()}" cy="${y.toFixed()}" rx="19" ry="7" transform="rotate(${(-a * 57 - 30).toFixed()} ${x.toFixed()} ${y.toFixed()})"/>`; } s += `<g fill="url(#g)" opacity=".9">${lv}<g transform="matrix(-1 0 0 1 400 0)">${lv}</g></g>`; }
    // name scroll with roman-style tally
    s += `<path d="M62 426l30 6q108 38 216 0l30-6-12 26 18 22-44-2q-100 36-200 0l-44 2 18-22z" fill="url(#g)" stroke="#230f05" stroke-width="2"/><path d="M98 446q102 34 204 0v20q-102 34-204 0z" fill="#33060c"/>`;
    for (let i = 0, n = r.int(3, 7); i < n; i++) s += `<path d="${star(200 + (i - (n - 1) / 2) * 22, 468 - Math.abs(i - (n - 1) / 2) * 2.5, 4, 7, 2.5)}" fill="${g[0]}"/>`;
    s += `<rect x="9" y="9" width="382" height="482" fill="none" stroke="url(#g)" stroke-width="3" opacity=".75"/><path d="M9 52V9h43M348 9h43v43M391 448v43h-43M52 491H9v-43" fill="none" stroke="${g[0]}" stroke-width="7"/></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  });
}
const crestAlt = p => `Heraldic crest of ${p.name}`;

/* ───────── posts: parsing and safe rendering ───────── */
function parsePosts(text) {
  const out = []; let buf = [];
  const flush = () => { const t = buf.join('\n').replace(/^(\s*\n)+/, '').replace(/\s+$/, ''); if (t.trim()) out.push(t); buf = []; };
  for (const line of String(text).replace(/^﻿/, '').split(/\r\n?|\n/)) { if (/^[ \t]*\$[ \t]*$/.test(line)) flush(); else buf.push(line); }
  flush(); return out;
}
const URL_RE = /https?:\/\/[^\s<>"'`]+/gi;
function trimUrl(u) {
  for (;;) {
    const c = u.slice(-1);
    if (/[.,;:!?*_|…。，।]/.test(c)) u = u.slice(0, -1);
    else if (c === ')' && u.split('(').length < u.split(')').length) u = u.slice(0, -1);
    else if (c === ']' && u.split('[').length < u.split(']').length) u = u.slice(0, -1);
    else if (c === '}') u = u.slice(0, -1);
    else return u;
  }
}
const safeUrl = s => { try { const u = new URL(s); return /^https?:$/.test(u.protocol) && !u.username && u.hostname.includes('.') ? u : null; } catch { return null; } };
function classify(str) {
  const u = safeUrl(str); if (!u) return null;
  const h = u.hostname.toLowerCase().replace(/^(www|m|mobile|web|music)\./, ''), parts = u.pathname.split('/').filter(Boolean);
  const m = { url: u.href, original: str, kind: 'link', label: h };
  const yid = v => /^[\w-]{11}$/.test(v || '') ? v : null;
  if (h === 'youtu.be' || h === 'youtube.com' || h === 'youtube-nocookie.com') {
    const short = parts[0] === 'shorts';
    const v = yid(h === 'youtu.be' ? parts[0] : u.searchParams.get('v') || (['shorts', 'embed', 'live'].includes(parts[0]) ? parts[1] : ''));
    const list = (u.searchParams.get('list') || '').match(/^[\w-]+$/);
    if (v) return { ...m, kind: 'youtube', label: short ? 'YouTube Short' : 'YouTube video', tall: short, embed: `https://www.youtube-nocookie.com/embed/${v}?autoplay=1&rel=0${list ? '&list=' + list[0] : ''}`, thumb: `https://i.ytimg.com/vi/${v}/hqdefault.jpg` };
    if (list) return { ...m, kind: 'youtube', label: 'YouTube playlist', embed: `https://www.youtube-nocookie.com/embed/videoseries?list=${list[0]}&autoplay=1` };
    return { ...m, label: /^(@|channel$|c$|user$)/.test(parts[0] || '') || (parts[0] || '').startsWith('@') ? 'YouTube channel' : 'YouTube' };
  }
  if (h === 'github.com' && parts.length > 4 && parts[2] === 'blob') {
    const raw = `https://raw.githubusercontent.com/${parts[0]}/${parts[1]}/${parts.slice(3).join('/')}`;
    const k = fileKind(raw);
    return { ...m, url: raw, kind: k || 'link', label: 'GitHub file (raw)', github: true };
  }
  if (h === 'raw.githubusercontent.com') return { ...m, kind: fileKind(u.href) || 'link', label: 'GitHub raw file' };
  const k = fileKind(u.href); if (k) return { ...m, kind: k, label: k };
  if (h === 'facebook.com' || h === 'fb.watch') {
    const p = u.pathname, video = h === 'fb.watch' || /\/(videos|reel|watch)\b|\/share\/(v|r)\//.test(p), post = /\/posts\/|permalink|story\.php|\/photo|\/share\/p\//.test(p);
    if (video || post) return { ...m, kind: 'facebook', tall: /reel|share\/r/.test(p), label: /reel|share\/r/.test(p) ? 'Facebook reel' : video ? 'Facebook video' : 'Facebook post', embed: `https://www.facebook.com/plugins/${video ? 'video' : 'post'}.php?href=${encodeURIComponent(u.href)}&show_text=${!video}` };
    return { ...m, label: 'Facebook page or profile' };
  }
  const names = { 'instagram.com': 'Instagram', 'tiktok.com': 'TikTok', 'vm.tiktok.com': 'TikTok', 'x.com': 'X (Twitter)', 'twitter.com': 'X (Twitter)', 'reddit.com': 'Reddit', 'redd.it': 'Reddit', 'discord.com': 'Discord', 'discord.gg': 'Discord', 'github.com': 'GitHub' };
  return { ...m, label: names[h] || h };
}
function fileKind(url) {
  const p = url.split(/[?#]/)[0].toLowerCase();
  return /\.(png|jpe?g|gif|webp|avif|bmp|svg)$/.test(p) ? 'image' : /\.(mp4|webm|ogv|mov|m4v)$/.test(p) ? 'video' : /\.(mp3|wav|m4a|ogg|oga|aac|flac|opus)$/.test(p) ? 'audio' : null;
}
function analyse(text) {
  const media = [], known = new Set();
  for (const hit of text.match(URL_RE) || []) { const m = classify(trimUrl(hit)); if (m && !known.has(m.url)) { known.add(m.url); media.push(m); } }
  const date = text.slice(0, 300).match(/\b(\d{4}-\d{2}-\d{2}|\d{1,2}\s(?:January|February|March|April|May|June|July|August|September|October|November|December)\s\d{4})\b/);
  return { text, media, date: date ? date[1] : '' };
}
function linkified(text) {
  const f = document.createDocumentFragment(); let last = 0;
  for (const m of text.matchAll(URL_RE)) {
    const u = trimUrl(m[0]); if (!safeUrl(u)) continue;
    f.append(text.slice(last, m.index), ext(u, u)); last = m.index + u.length;
  }
  f.append(text.slice(last)); return f;
}
const linkCard = (m, note) => el('div', { class: 'linkcard' }, el('b', null, m.label), note ? el('span', null, note) : null, ext(m.url, m.url), m.original !== m.url ? ext(m.original, 'View original link') : null);
const stopOthers = except => document.querySelectorAll('audio,video').forEach(x => { if (x !== except) x.pause(); });
document.addEventListener('play', e => stopOthers(e.target), true);
function audioPlayer(src, label) {
  const a = el('audio', { preload: 'none', src });
  const btn = el('button', { type: 'button', 'aria-label': 'Play ' + label }, '▶');
  const seek = el('input', { type: 'range', min: 0, max: 1000, value: 0, 'aria-label': 'Seek' });
  const time = el('span', null, '0:00');
  const fmt = s => isFinite(s) ? `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, '0')}` : '–:––';
  const box = el('div', { class: 'audio' }, btn, el('span', null, label), seek, time, a);
  btn.onclick = () => a.paused ? a.play().catch(() => time.textContent = 'Playback failed') : a.pause();
  a.onplay = () => { btn.textContent = '❚❚'; btn.setAttribute('aria-label', 'Pause ' + label); };
  a.onpause = () => { btn.textContent = '▶'; btn.setAttribute('aria-label', 'Play ' + label); };
  a.ontimeupdate = () => { seek.value = a.duration ? a.currentTime / a.duration * 1000 : 0; time.textContent = `${fmt(a.currentTime)} / ${fmt(a.duration)}`; };
  a.onerror = () => time.textContent = 'Audio unavailable';
  seek.oninput = () => { if (a.duration) a.currentTime = seek.value / 1000 * a.duration; };
  return box;
}
function mediaNode(m) {
  const extra = m.github ? ext(m.original, 'View on GitHub') : null;
  if (m.kind === 'image') {
    const a = ext(m.url, '', 'shot'), img = el('img', { src: m.url, alt: 'Photograph attached to this record', loading: 'lazy', decoding: 'async', referrerpolicy: 'no-referrer' });
    img.onerror = () => a.replaceWith(linkCard(m, 'This image could not be loaded.'));
    a.append(img); return a;
  }
  if (m.kind === 'video') {
    const v = el('video', { src: m.url, controls: true, preload: 'none', playsinline: true });
    const box = el('div', null, el('div', { class: 'screen' }, v), extra || ext(m.url, 'Open video file'));
    v.onerror = () => box.replaceWith(linkCard(m, 'This video could not be played here.'));
    return box;
  }
  if (m.kind === 'audio') return el('div', null, audioPlayer(m.url, decodeURIComponentSafe(m.url.split('/').pop().split('?')[0])), extra || ext(m.url, 'Open audio file'));
  if (m.embed) {
    const screen = el('div', { class: 'screen' + (m.tall ? ' tall' : '') });
    if (m.thumb) screen.append(el('img', { src: m.thumb, alt: '', loading: 'lazy' }));
    screen.append(el('button', { type: 'button', class: 'play', onclick: () => screen.replaceChildren(el('iframe', { src: m.embed, title: m.label, allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin' })) }, el('i', null, '▶'), el('span', null, 'Load ' + m.label)));
    return el('div', null, screen, ext(m.original, `Open on ${m.kind === 'youtube' ? 'YouTube' : 'Facebook'}`));
  }
  return linkCard(m);
}
function decodeURIComponentSafe(s) { try { return decodeURIComponent(s); } catch { return s; } }
function mediaBlock(list) {
  const wrap = el('div', { class: 'media' }), imgs = list.filter(m => m.kind === 'image');
  if (imgs.length) wrap.append(el('div', { class: 'gallery' }, ...imgs.map(mediaNode)));
  wrap.append(...list.filter(m => m.kind !== 'image').map(mediaNode));
  return wrap;
}
function postCard(p) {
  const body = el('div', { class: 'body', dir: 'auto' }, linkified(p.text));
  const card = el('article', { class: 'post' + (p.media.length ? '' : ' textonly') },
    el('header', null, el('span', { class: 'entry' }, el('i', null, String(p.n)), 'ARCHIVE ENTRY ' + String(p.n).padStart(3, '0')), el('span', null, p.date || (p.media.length ? `${p.media.length} attachment${p.media.length > 1 ? 's' : ''}` : 'Text record'))), body);
  if (p.text.length > 900 || p.text.split('\n').length > 16) {
    body.classList.add('clamp');
    const b = el('button', { type: 'button', class: 'btn small ghost more', 'aria-expanded': 'false' }, 'Read full record');
    b.onclick = () => { const closed = body.classList.toggle('clamp'); b.textContent = closed ? 'Read full record' : 'Collapse record'; b.setAttribute('aria-expanded', !closed); if (closed && card.getBoundingClientRect().top < 0) card.scrollIntoView(); };
    card.append(b);
  }
  if (p.media.length) card.append(mediaBlock(p.media));
  reveal(card);
  return card;
}

const revealer = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); revealer.unobserve(e.target); } }), { rootMargin: '60px' }) : null;
function reveal(n) { if (revealer) { n.classList.add('reveal'); revealer.observe(n); } }

/* ───────── post feed ───────── */
let posts = [], postText = null, newest = false, lastUpdated = 0, postLimit = 8, mediaLimit = 12, filter = 'all', fetching = false;
const status = t => $('#postStatus').textContent = t;
const stamp = t => new Date(t).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
function ingest(text) {
  postText = text; posts = parsePosts(text).map((t, i) => ({ ...analyse(t), n: i + 1 }));
  renderPosts(true); renderMedia(true); renderStats(); renderSocial();
}
function renderPosts(reset) {
  const box = $('#posts'), list = newest ? posts.slice().reverse() : posts;
  if (reset) box.replaceChildren();
  const have = box.querySelectorAll('article').length;
  box.append(...list.slice(have, postLimit).map(postCard));
  if (!posts.length) box.replaceChildren(el('p', { class: 'panel stat' }, postText === null ? 'No records loaded yet. Check your connection, then choose Refresh records.' : 'Post.txt has no records yet.'));
}
async function loadPosts() {
  if (fetching) return; fetching = true; $('#refresh').disabled = true;
  status(postText === null ? 'Retrieving Post.txt…' : 'Checking Post.txt for new records…');
  let text = null;
  for (const src of [RAW + 'Post.txt', 'Post.txt']) {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 12000);
    try {
      const res = await fetch(`${src}?t=${Date.now()}`, { cache: 'no-store', signal: ctl.signal });
      if (res.ok) text = await res.text();
    } catch {} finally { clearTimeout(timer); }
    if (text !== null) break;
  }
  if (text !== null) {
    lastUpdated = Date.now(); if (text !== postText) ingest(text);
    store.set('ac-posts', { text, at: lastUpdated });
    status(`${posts.length} records. Last updated ${stamp(lastUpdated)}.`);
  } else {
    status(lastUpdated ? `Could not reach Post.txt. Showing the copy saved ${stamp(lastUpdated)}.` : 'Could not reach Post.txt. Use Refresh records to try again.');
    if (postText === null) renderPosts(true);
  }
  fetching = false; $('#refresh').disabled = false;
}
const FILTERS = { all: 'All', image: 'Photographs', video: 'Video', audio: 'Audio', link: 'Links' };
const group = m => m.kind === 'image' ? 'image' : m.kind === 'audio' ? 'audio' : m.kind === 'video' || m.embed ? 'video' : 'link';
const allMedia = () => { const seenUrl = new Set(); return posts.flatMap(p => p.media.map(m => ({ ...m, n: p.n }))).filter(m => !seenUrl.has(m.url) && seenUrl.add(m.url)); };
function renderMedia(reset) {
  const box = $('#mediaGrid'), list = allMedia().filter(m => filter === 'all' || group(m) === filter);
  if (reset) box.replaceChildren();
  box.append(...list.slice(box.querySelectorAll('article').length, mediaLimit).map(m => el('article', { class: 'post' }, el('header', null, el('span', null, 'FROM ENTRY ' + String(m.n).padStart(3, '0')), el('span', null, m.label)), mediaBlock([m]))));
  if (!list.length) box.replaceChildren(el('p', { class: 'panel stat' }, `No ${filter === 'all' ? 'media' : FILTERS[filter].toLowerCase()} in the loaded records yet. Add a link on its own line in Post.txt and it appears here.`));
}

/* ───────── lore, achievements, statistics ───────── */
const ACH_LORE = [
  ['Guardians of the Throne', 'Duty', 'The Custodes serve as the personal bodyguard of the Emperor and guard the Imperial Palace on Terra.'],
  ['Companions of the Unification', 'Imperial service', 'Fought beside the Emperor as he brought a divided Terra under one rule.'],
  ['The War in the Webway', 'Notable battle', 'Fought a long, costly campaign in the Webway beneath the Palace during the Horus Heresy.'],
  ['Defence of the Palace', 'Defensive operation', 'Stood among the defenders during the Siege of Terra.'],
  ['The First Captain-General', 'Special designation', 'Constantin Valdor led the Legio Custodes in the age of the Emperor\'s conquests.'],
  ['The Gates Opened', 'Milestone', 'After the Great Rift opened, Custodian forces again went to war openly beyond Terra.']
];
const ACH_FAN = [
  ['The Golden Register', 'Archive milestone', 'Opened a numbered register able to record guardians without a final entry.'],
  ['Seal of Six Hosts', 'Special designation', 'Gathered all six Shield Host ledgers into one archive.'],
  ['Vigil of the Open Record', 'Service history', 'Maintains a living activity wall fed directly from the source scroll.']
];
const HISTORY = [
  ['Age of Strife — closing years', 'The Unification Wars', 'The Emperor conquers Terra. His Custodians stand with him.'],
  ['Late 30th millennium', 'The Great Crusade', 'Humanity\'s worlds are reunited. The Custodes remain bound to the Emperor and to Terra\'s security.'],
  ['Early 31st millennium', 'The War in the Webway', 'While the Horus Heresy rages, the Custodes fight an unseen war beneath the Imperial Palace.'],
  ['Early 31st millennium', 'The Siege of Terra', 'The Warmaster\'s forces assault the Palace. The Emperor is gravely wounded and enthroned upon the Golden Throne.'],
  ['The following ten thousand years', 'The Long Vigil', 'The Custodes withdraw into the guardianship of the Palace.'],
  ['Late 41st millennium', 'The Great Rift', 'Daemons strike at Terra itself and are met by the Custodes. The Ten Thousand take a wider role under Captain-General Trajann Valoris.']
];
const bumpState = {};
function renderStats() {
  const media = allMedia(), count = g => media.filter(m => group(m) === g).length;
  const data = [['Total posts', postText === null ? '—' : posts.length], ['Photographs in posts', count('image')], ['Videos in posts', count('video')], ['Audio records', count('audio')], ['Achievements', ACH_LORE.length + ACH_FAN.length], ['Primary profile ID', 'PRIME'], ['Profiles generated this visit', seen.size]];
  const box = $('#stats');
  if (!box.children.length) box.append(...data.map(([l]) => el('div', { class: 'panel stat' }, el('b'), el('span', null, l))));
  data.forEach(([l, v], i) => { const b = box.children[i].firstChild, s = String(v); if (b.textContent !== s) { b.textContent = s; if (bumpState[l]) { b.classList.add('bump'); setTimeout(() => b.classList.remove('bump'), 350); } bumpState[l] = true; } });
}
function renderSocial() {
  const own = [['GitHub repository', REPO], ['Source scroll: Post.txt', REPO + '/blob/main/Post.txt'], ['Original portrait', RAW + 'file_00000000813c821196916ea95925187e.png']];
  const social = allMedia().filter(m => /^(YouTube|Facebook|Instagram|TikTok|X \(|Reddit|Discord)/.test(m.label)).slice(0, 12).map(m => [m.label, m.url]);
  $('#social').replaceChildren(...own.concat(social).map(([l, u]) => ext(u, l + ' ↗', 'btn small ghost')));
}

/* ───────── infinite virtual archive ───────── */
const vgrid = $('#vgrid');
const clearFeed = () => { feed.nodes.clear(); vgrid.replaceChildren(); };
const BATCH = 24, MAX_ROWS = 3000, SHIFT_ROWS = 1000;
const feed = { start: 1n, base: 1n, count: BATCH * 2, cols: 2, w: 0, h: 0, gap: 12, nodes: new Map() };
function generated(id) { const p = profile(id); if (!seen.has(id)) seen.add(id); return p; }
function card(id) {
  const p = generated(id);
  return el('a', { class: 'pc tilt', href: '#/profile/' + id, 'aria-label': `Profile ${id}: ${p.name}` },
    inlineCrest(id, crestAlt(p)),
    el('div', null, el('small', null, 'ID ' + shortId(id)), el('b', { title: p.name }, p.name), el('span', null, p.rank), el('small', null, p.host.n)));
}
// Cards use inline SVG: the browser frees it with the card, whereas image-cached artwork piles up in memory.
let uid = 0;
function inlineCrest(id, label) {
  const k = 'k' + ++uid + '-', box = el('span', { class: 'art', role: 'img', 'aria-label': label });
  box.innerHTML = decodeURIComponent(crest(id).slice(33)).replace(/ id="/g, ' id="' + k).replace(/url\(#/g, 'url(#' + k).replace(' width="400" height="500"', ' aria-hidden="true" focusable="false"');
  return box; // markup is produced entirely by crest(), never from external text
}
const shortId = id => id.length > 18 ? `${id.slice(0, 7)}…${id.slice(-7)} (${id.length} digits)` : id;
function measure() {
  const W = vgrid.clientWidth; if (!W) return false;
  const cols = W < 300 ? 1 : W < 620 ? 2 : W < 880 ? 3 : W < 1100 ? 4 : 5;
  const w = Math.floor((W - feed.gap * (cols - 1)) / cols);
  if (w !== feed.w || cols !== feed.cols) { feed.w = w; feed.cols = cols; feed.h = Math.round((w - 6) * 1.25 + 122); clearFeed(); }
  return true;
}
let drawing = false;
function draw() {
  if (current.view !== 'archive' || !feed.w) return;
  const rowH = feed.h + feed.gap;
  let top = vgrid.getBoundingClientRect().top;
  const vh = window.innerHeight;
  // extend ahead of the reader
  while (-top + vh * 3 > Math.ceil(feed.count / feed.cols) * rowH) feed.count += BATCH;
  // keep page height within browser limits by sliding the window; scroll position is compensated
  const rows = Math.ceil(feed.count / feed.cols);
  let shift = 0;
  if (rows > MAX_ROWS && -top > (SHIFT_ROWS + 20) * rowH) shift = SHIFT_ROWS;
  else if (feed.base > feed.start && -top < 10 * rowH) { const avail = (feed.base - feed.start) / BigInt(feed.cols); shift = -Number(avail < BigInt(SHIFT_ROWS) ? avail : BigInt(SHIFT_ROWS)); }
  if (shift) {
    const items = shift * feed.cols;
    feed.base += BigInt(items); feed.count = Math.min(Math.max(BATCH, feed.count - items), MAX_ROWS * feed.cols);
    clearFeed();
    vgrid.style.height = Math.ceil(feed.count / feed.cols) * rowH + 'px';
    window.scrollBy({ top: -shift * rowH, behavior: 'instant' });
    top = vgrid.getBoundingClientRect().top;
  }
  vgrid.style.height = Math.ceil(feed.count / feed.cols) * rowH + 'px';
  const first = Math.max(0, Math.floor(-top / rowH) - 2) * feed.cols;
  const end = Math.min(feed.count, Math.max(0, Math.ceil((-top + vh) / rowH) + 3) * feed.cols);
  for (const [i, n] of feed.nodes) if (i < first || i >= end) { n.remove(); feed.nodes.delete(i); }
  let prev = null;
  for (let i = first; i < end; i++) {
    let n = feed.nodes.get(i);
    if (!n) {
      n = card(String(feed.base + BigInt(i)));
      n.style.cssText = `--ah:${Math.round((feed.w - 6) * 1.25)}px;width:${feed.w}px;height:${feed.h}px;left:${(i % feed.cols) * (feed.w + feed.gap)}px;top:${Math.floor(i / feed.cols) * rowH}px`;
      feed.nodes.set(i, n);
      if (prev) prev.after(n); else vgrid.prepend(n);
    }
    prev = n;
  }
  const label = `Register opens at ID ${shortId(String(feed.start))}. Scroll to continue.`;
  if ($('#range').textContent !== label) $('#range').textContent = label;
  $('#fromOne').hidden = feed.start === 1n;
}
const schedule = () => { if (!drawing) { drawing = true; requestAnimationFrame(() => { drawing = false; draw(); }); } };
function resetFeed(from) { feed.start = feed.base = from; feed.count = BATCH * 2; clearFeed(); vgrid.style.height = ''; }
function relayout() {
  if (current.view !== 'archive') return;
  const rowH = feed.h + feed.gap, top = -vgrid.getBoundingClientRect().top, idx = feed.w && top > 0 ? Math.floor(top / rowH) * feed.cols : -1, oldW = feed.w;
  if (!measure()) return;
  draw();
  if (idx >= 0 && oldW !== feed.w) { window.scrollTo({ top: vgrid.getBoundingClientRect().top + scrollY + Math.floor(idx / feed.cols) * (feed.h + feed.gap), behavior: 'instant' }); draw(); }
}

/* ───────── search ───────── */
const search = { token: 0, q: '', next: 1n, found: 0, terms: [] };
const SCAN = 20000n, PAGE = 30;
function resultCard(id, note) {
  const p = generated(id);
  return el('a', { class: 'res', href: '#/profile/' + id }, el('img', { src: crest(id), alt: '', loading: 'lazy' }),
    el('span', null, el('span', { class: 'id' }, `ID ${shortId(id)}${note ? ' · ' + note : ''}`), el('b', null, p.name), el('span', null, `${p.rank} · ${p.host.n}`), el('span', { class: 'id' }, p.designation.length > 40 ? shortId(p.designation) : p.designation)));
}
function runSearch(raw) {
  const q = raw.trim(); search.token++; search.q = q;
  const list = $('#resList'); list.replaceChildren(); $('#deeper').hidden = true; $('#results').hidden = !q;
  if (!q) return;
  const num = q.replace(/^(id|profile|#)\s*[:#]?\s*/i, '').replace(/[,\s_]/g, '');
  const say = t => $('#resStatus').textContent = t;
  if (/^\d+$/.test(num)) {
    if (num.length > 4000) return say('That identifier is over 4,000 digits. Enter a shorter number.');
    const id = String(BigInt(num));
    if (id === '0') return say('Profile numbering starts at 1.');
    say('Exact identifier match.');
    list.append(resultCard(id, 'exact match'), el('button', { type: 'button', class: 'btn small ghost', onclick: () => { resetFeed(BigInt(id)); $('#results').hidden = true; relayout(); vgrid.scrollIntoView(); schedule(); } }, 'Browse the register from this ID'));
    return;
  }
  if (/^-\s*\d+$|^\d+\.\d+$/.test(q)) return say('Identifiers are positive whole numbers, starting at 1.');
  const exact = idFromName(q);
  if (exact) { list.append(resultCard(String(exact), 'exact name')); say('Exact name match.'); return; }
  search.terms = q.toLowerCase().split(/\s+/).slice(0, 12); search.next = 1n; search.found = 0;
  scan(search.token);
}
function scan(token) {
  const end = search.next + SCAN, goal = search.found + PAGE;
  $('#deeper').hidden = true;
  const step = () => {
    if (token !== search.token) return;
    const t0 = performance.now(), hits = [];
    while (search.next < end && search.found < goal && performance.now() - t0 < 12) {
      const id = String(search.next++), h = hay(profile(id));
      if (search.terms.every(t => h.includes(t))) { hits.push(id); search.found++; }
    }
    $('#resList').append(...hits.map(id => resultCard(id)));
    const done = search.next >= end || search.found >= goal;
    const checked = (search.next - 1n).toString();
    $('#resStatus').textContent = done ? (search.found ? `${search.found} matches in IDs 1–${checked}.` : `No match in IDs 1–${checked}. Try a name, rank or Shield Host, or search further.`) : `Searching… ${checked} records checked, ${search.found} matches.`;
    if (done) $('#deeper').hidden = false; else setTimeout(step, 0);
  };
  step();
}

/* ───────── profile detail ───────── */
function chime(id) {
  const r = rng('tone:' + id), rate = 8000, len = rate * 3, buf = new Uint8Array(44 + len), v = new DataView(buf.buffer);
  const w = (o, s) => [...s].forEach((c, i) => buf[o + i] = c.charCodeAt(0));
  w(0, 'RIFF'); v.setUint32(4, 36 + len, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, len, true);
  const notes = Array.from({ length: 4 }, () => r.pick([196, 220, 261.6, 293.7, 329.6, 392, 440]));
  for (let i = 0; i < len; i++) { const k = Math.min(3, i / (len / 4) | 0), t = (i - k * len / 4) / rate, f = notes[k]; buf[44 + i] = 128 + 60 * Math.exp(-3.5 * t) * Math.min(1, t * 80) * (Math.sin(6.2832 * f * t) + .35 * Math.sin(6.2832 * f * 2.01 * t)); }
  let s = ''; for (let i = 0; i < buf.length; i += 8192) s += String.fromCharCode.apply(null, buf.subarray(i, i + 8192));
  return 'data:audio/wav;base64,' + btoa(s);
}
function renderProfile(id) {
  const p = generated(id), n = BigInt(id), box = $('#v-profile');
  const field = (k, v, wide) => el('div', { class: wide ? 'wide' : '' }, el('dt', null, k), el('dd', null, v));
  const vox = el('div', null, el('button', { type: 'button', class: 'btn small ghost', onclick: () => vox.replaceChildren(audioPlayer(chime(id), 'Vigil chime (synthesised tone)')) }, 'Prepare vigil chime audio'));
  box.replaceChildren(
    el('div', { class: 'pager' }, el('a', { class: 'btn small', href: '#/archive', 'data-return': true }, '← Return to Infinite Profiles'), el('a', { class: 'btn small ghost', href: '#/' }, 'Main profile'),
      n > 1n ? el('a', { class: 'btn small ghost', href: '#/profile/' + (n - 1n) }, '‹ Previous ID') : null, el('a', { class: 'btn small ghost', href: '#/profile/' + (n + 1n) }, 'Next ID ›')),
    el('div', { class: 'dossier' },
      el('figure', { class: 'holo tilt' }, el('div', { class: 'frame' }, el('img', { src: crest(id), alt: crestAlt(p), width: 400, height: 500, class: 'tall' })), el('figcaption', null, 'Personal heraldic crest')),
      el('div', null, el('span', { class: 'tag fan' }, 'Fan-made record — not canon'), el('h1', null, p.name), el('p', { class: 'pid' }, 'Profile ID ' + id),
        el('dl', { class: 'panel data' }, field('Rank', p.rank), field('Shield Host', p.host.n), field('Designation', p.designation, true), field('Wargear', p.weapon), field('Current posting', p.posting)),
        el('h2', { class: 'rule' }, 'Biography'), el('p', { class: 'lead' }, p.bio),
        el('button', { type: 'button', class: 'btn small ghost', onclick: async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(location.href); b.textContent = 'Link copied'; } catch { b.textContent = 'Copy the address from your browser bar'; } } }, 'Copy direct link'))),
    el('h2', { class: 'rule' }, 'Statistics'), el('div', { class: 'stats' }, ...Object.entries(p.stats).concat([['Activity entries', p.posts.length], ['Media records', 3]]).map(([k, v]) => el('div', { class: 'panel stat' }, el('b', null, String(v)), el('span', null, k)))),
    el('h2', { class: 'rule' }, 'Achievements'), el('div', { class: 'cards' }, ...p.deeds.map((d, i) => el('div', { class: 'card' }, el('small', null, 'HONOUR ' + (i + 1)), el('h3', null, d), el('p', null, `Recorded during service at ${p.posting}.`)))),
    el('h2', { class: 'rule' }, 'Activity records and posts'), el('div', { class: 'posts' }, ...p.posts.map(x => el('article', { class: 'post textonly' }, el('header', null, el('span', null, x.date.toUpperCase()), el('span', null, p.rank)), el('div', { class: 'body' }, x.text)))),
    el('h2', { class: 'rule' }, 'Media records'), el('div', { class: 'cards' },
      ...['Campaign standard', 'Honour seal'].map((t, i) => el('figure', { class: 'card' }, el('img', { src: crest(`${id}:${i}`), alt: `${t} of ${p.name}`, loading: 'lazy', width: 400, height: 500 }), el('h3', null, t))),
      el('div', { class: 'card' }, el('h3', null, 'Vigil chime'), vox)));
  renderStats();
}

/* ───────── router with scroll memory ───────── */
const current = { view: '', key: '' };
const scrolls = store.get('ac-scroll', session()) || {};
const newKey = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const VIEWS = ['home', 'archive', 'profile', 'media', 'hosts'];
const TITLES = { home: 'The Golden Legion', archive: 'Infinite Profiles', media: 'Media Wall', hosts: 'Shield Hosts' };
function parseHash() {
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  if (parts[0] === 'profile' && /^\d{1,4000}$/.test(parts[1] || '') && BigInt(parts[1]) > 0n) return { view: 'profile', id: String(BigInt(parts[1])) };
  if (parts[0] === 'achievements' || parts[0] === 'history') return { view: 'home', panel: parts[0] };
  return { view: VIEWS.includes(parts[0]) && parts[0] !== 'profile' ? parts[0] : 'home' };
}
function remember() {
  if (!current.key) return;
  scrolls[current.key] = { y: scrollY, view: current.view, start: String(feed.start), base: String(feed.base), count: feed.count };
}
const persist = () => { remember(); const keys = Object.keys(scrolls); keys.slice(0, Math.max(0, keys.length - 40)).forEach(k => delete scrolls[k]); store.set('ac-scroll', scrolls, session()); };
function show(restore) {
  const route = parseHash();
  let key = history.state && history.state.k;
  if (!key) { key = newKey(); history.replaceState({ ...history.state, k: key }, ''); }
  current.view = route.view; current.key = key; current.hash = location.hash;
  VIEWS.forEach(v => $('#v-' + v).hidden = v !== route.view);
  document.querySelectorAll('[data-nav]').forEach(a => a.dataset.nav === route.view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const saved = restore ? scrolls[key] : null;
  if (route.view === 'profile') renderProfile(route.id);
  document.title = `${route.view === 'profile' ? profile(route.id).name : TITLES[route.view]} — ADEPTUS CUSTODES`;
  if (route.view === 'archive') {
    if (saved && saved.view === 'archive' && (String(feed.base) !== saved.base || String(feed.start) !== saved.start || feed.count < saved.count)) { resetFeed(BigInt(saved.start)); feed.base = BigInt(saved.base); feed.count = saved.count; }
    measure(); vgrid.style.height = Math.ceil(feed.count / feed.cols) * (feed.h + feed.gap) + 'px';
  }
  if (route.view === 'home') renderStats();
  if (route.view === 'hosts') renderHosts();
  window.scrollTo({ top: saved ? saved.y : 0, behavior: 'instant' });
  if (route.view === 'archive') draw();
  if (route.panel) openPanel(route.panel);
}
function openPanel(name) {
  document.querySelectorAll('[data-panel]').forEach(b => {
    const on = b.dataset.panel === name;
    b.setAttribute('aria-expanded', on); $('#p-' + b.dataset.panel).hidden = !on;
  });
  if (name === 'details') renderStats();
}
function navigate(hash, from) {
  if (hash === (location.hash || '#/')) return window.scrollTo({ top: 0, behavior: 'smooth' });
  persist();
  history.pushState({ k: newKey(), from: current.view }, '', hash);
  show(false);
  $('#main').focus({ preventScroll: true });
}
history.scrollRestoration = 'manual';
document.addEventListener('click', e => {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const skip = e.target.closest('[data-skip]'); if (skip) { e.preventDefault(); $('#main').focus(); return; }
  const scrollBtn = e.target.closest('[data-scroll]'); if (scrollBtn) return $('#' + scrollBtn.dataset.scroll).scrollIntoView({ behavior: 'smooth' });
  const a = e.target.closest('a[href^="#/"]'); if (!a) return;
  e.preventDefault();
  // "Return" buttons go back through history when possible, which restores the earlier scroll position
  if (a.hasAttribute('data-return') && history.state && history.state.from && a.hash === (history.state.from === 'archive' ? '#/archive' : history.state.from === 'home' ? '#/' : '')) return history.back();
  navigate(a.getAttribute('href'));
});
addEventListener('popstate', () => { remember(); show(true); });
addEventListener('hashchange', () => { if (location.hash !== current.hash) show(true); });
let scrollTimer;
addEventListener('scroll', () => { schedule(); clearTimeout(scrollTimer); scrollTimer = setTimeout(() => { remember(); }, 120); }, { passive: true });
addEventListener('pagehide', persist);
let resizeTimer;
addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { relayout(); schedule(); }, 120); });

/* ───────── static sections ───────── */
const achCard = ([t, k, d], tag) => el('article', { class: 'card' }, el('small', null, k.toUpperCase()), el('h3', null, t), el('p', null, d), el('span', { class: 'tag ' + tag }, tag === 'lore' ? 'Established lore' : 'Fan fiction'));
$('#achLore').append(...ACH_LORE.map(a => achCard(a, 'lore')));
$('#achFan').append(...ACH_FAN.map(a => achCard(a, 'fan')));
$('#timeline').append(...HISTORY.map(([when, t, d]) => el('li', null, el('article', { class: 'card' }, el('small', null, when.toUpperCase()), el('h3', null, t), el('p', null, d)))));
let hostsDone = false;
function renderHosts() {
  if (hostsDone) return; hostsDone = true;
  const members = HOSTS.map(() => []);
  for (let i = 1; members.some(m => m.length < 3) && i < 2000; i++) { const p = profile(String(i)), k = HOSTS.indexOf(p.host); if (members[k].length < 3) members[k].push(p); }
  $('#hostGrid').append(...HOSTS.map((h, i) => {
    const c = el('article', { class: 'card' }, el('img', { class: 'emblem', src: crest('host' + i, i), alt: `Archive insignia for ${h.n}` }), el('small', null, 'SHIELD HOST'), el('h3', null, h.n), el('p', null, h.t),
      el('ul', null, ...members[i].map(p => el('li', null, el('a', { href: '#/profile/' + p.id }, `ID ${p.id} · ${p.name}`)))),
      el('button', { type: 'button', class: 'btn small ghost', onclick: () => { navigate('#/archive'); $('#q').value = h.n; runSearch(h.n); window.scrollTo({ top: 0, behavior: 'instant' }); } }, 'Find more members'));
    c.style.setProperty('--h', h.c); c.style.setProperty('--hd', h.d); return c;
  }));
}

/* ───────── controls and effects ───────── */
$('#search').addEventListener('submit', e => { e.preventDefault(); runSearch($('#q').value); $('#q').blur(); });
$('#q').addEventListener('input', e => { if (!e.target.value) runSearch(''); });
$('#clear').onclick = () => { $('#q').value = ''; runSearch(''); };
$('#deeper').onclick = () => scan(search.token);
$('#fromOne').onclick = () => { resetFeed(1n); relayout(); vgrid.scrollIntoView(); schedule(); };
$('#refresh').onclick = loadPosts;
$('#order').onclick = e => { newest = !newest; e.currentTarget.textContent = newest ? 'Order: bottom of file first' : 'Order: file order'; renderPosts(true); };
$('#filters').append(...Object.entries(FILTERS).map(([k, l]) => el('button', { type: 'button', class: 'btn small ghost', 'aria-pressed': k === filter, onclick: e => { filter = k; mediaLimit = 12; [...$('#filters').children].forEach(b => b.setAttribute('aria-pressed', b === e.currentTarget)); renderMedia(true); } }, l)));
const moreOnView = (sel, fn) => {
  const t = $(sel);
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (es[0].isIntersecting && fn()) { io.unobserve(t); requestAnimationFrame(() => io.observe(t)); } }, { rootMargin: '700px' }); io.observe(t); }
  else addEventListener('scroll', () => { const r = t.getBoundingClientRect(); if (r.height && r.top < innerHeight + 700) fn(); }, { passive: true });
};
moreOnView('#postsEnd', () => { if (postLimit >= posts.length) return false; postLimit += 8; renderPosts(); return true; });
moreOnView('#mediaEnd', () => { if (mediaLimit >= allMedia().length) return false; mediaLimit += 12; renderMedia(); return true; });

const portrait = $('#mainPortrait');
const portraitFail = () => { if (!portrait.dataset.local) { portrait.dataset.local = 1; portrait.src = 'file_00000000813c821196916ea95925187e.png'; } else $('.imgfail').hidden = false; };
portrait.addEventListener('error', portraitFail);
portrait.addEventListener('load', () => $('.imgfail').hidden = true);
if (portrait.complete && !portrait.naturalWidth) portraitFail();
$('#retryImg').onclick = () => { delete portrait.dataset.local; portrait.src = `${RAW}file_00000000813c821196916ea95925187e.png?t=${Date.now()}`; };

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const weak = reduced || (navigator.deviceMemory || 8) <= 1 || (navigator.connection && navigator.connection.saveData);
let lite = store.get('ac-fx2') ?? !!weak;
function applyFx() { document.documentElement.classList.toggle('lite', lite); $('#fx').textContent = lite ? 'Effects: reduced' : 'Effects: full'; $('#fx').setAttribute('aria-pressed', lite); }
$('#fx').onclick = () => { lite = !lite; store.set('ac-fx2', lite); applyFx(); sparks(!lite); };
applyFx();

// Rising sparks: one small canvas, pre-drawn sprite, about 30 frames a second, stopped when hidden or reduced.
const sparks = (() => {
  const cv = $('#sparks'), cx = cv.getContext && cv.getContext('2d');
  if (!cx || reduced) return () => {};
  const sprite = document.createElement('canvas'); sprite.width = sprite.height = 32;
  const sx = sprite.getContext('2d'), gr = sx.createRadialGradient(16, 16, 0, 16, 16, 16);
  gr.addColorStop(0, '#fff3c4'); gr.addColorStop(.18, '#ffb347'); gr.addColorStop(.45, 'rgba(210,30,25,.55)'); gr.addColorStop(1, 'rgba(160,10,20,0)'); sx.fillStyle = gr; sx.fillRect(0, 0, 32, 32);
  let w = 0, h = 0, list = [], frame = 0, last = 0;
  const spawn = anywhere => ({ x: Math.random() * w, y: anywhere ? Math.random() * h : h + 20, s: 4 + Math.random() * 12, v: 18 + Math.random() * 48, p: Math.random() * 6.28 });
  const size = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; list = Array.from({ length: w < 700 ? 26 : 60 }, () => spawn(true)); };
  const tick = t => {
    frame = requestAnimationFrame(tick);
    if (t - last < 32) return;
    const dt = Math.min(.06, (t - last) / 1000); last = t; cx.clearRect(0, 0, w, h);
    list.forEach((q, i) => { q.y -= q.v * dt; q.p += dt * 1.6; q.x += Math.sin(q.p) * 14 * dt; if (q.y < -20) list[i] = spawn(); cx.globalAlpha = Math.max(0, Math.min(.9, q.y / h)) * (.65 + .35 * Math.sin(q.p * 3)); cx.drawImage(sprite, q.x, q.y, q.s, q.s); });
  };
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (innerWidth !== w || Math.abs(innerHeight - h) > 120) size(); }, 200); });
  return on => { cancelAnimationFrame(frame); frame = 0; if (on && !document.hidden) { if (!w) size(); frame = requestAnimationFrame(tick); } else cx.clearRect(0, 0, w, h); };
})();
document.addEventListener('visibilitychange', () => sparks(!lite));
sparks(!lite);
// a burst of light where a button is pressed
document.addEventListener('pointerdown', e => {
  const t = !lite && !reduced && e.target.closest && e.target.closest('.btn,.inf,.pc,nav a');
  if (!t) return;
  const b = el('i', { class: 'burst', 'aria-hidden': 'true' }); b.style.left = e.clientX + 'px'; b.style.top = e.clientY + 'px';
  document.body.append(b); setTimeout(() => b.remove(), 700);
}, { passive: true });
const progress = $('#progress');
addEventListener('scroll', () => { const max = document.documentElement.scrollHeight - innerHeight; progress.style.transform = `scaleX(${current.view !== 'archive' && max > 0 ? Math.min(1, scrollY / max) : 0})`; }, { passive: true });
document.querySelectorAll('[data-panel]').forEach(b => b.onclick = () => { const open = b.getAttribute('aria-expanded') !== 'true'; openPanel(open ? b.dataset.panel : ''); if (open) $('#p-' + b.dataset.panel).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); });
document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => { openPanel(''); $('.tabs').scrollIntoView({ block: 'center' }); });
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced) {
  let tilted = null, ev = null, queued = false;
  const reset = n => { const t = n.classList.contains('holo') ? n.firstElementChild : n; t.style.removeProperty('--rx'); t.style.removeProperty('--ry'); };
  document.addEventListener('pointermove', e => {
    ev = e; if (queued) return; queued = true;
    requestAnimationFrame(() => {
      queued = false; const n = !lite && ev.target.closest && ev.target.closest('.tilt');
      if (tilted && tilted !== n) reset(tilted); tilted = n || null; if (!n) return;
      const b = n.getBoundingClientRect(), t = n.classList.contains('holo') ? n.firstElementChild : n;
      t.style.setProperty('--ry', ((ev.clientX - b.left) / b.width - .5) * 8 + 'deg'); t.style.setProperty('--rx', (.5 - (ev.clientY - b.top) / b.height) * 8 + 'deg');
    });
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => tilted && reset(tilted));
}

/* ───────── start ───────── */

const cached = store.get('ac-posts');
if (cached && typeof cached.text === 'string') { lastUpdated = cached.at; ingest(cached.text); }
renderStats(); renderSocial();
show(true);
setTimeout(() => $('#loader').classList.add('done'), reduced ? 0 : 450);
loadPosts();
setInterval(() => { if (!document.hidden) loadPosts(); }, REFRESH_MS);
document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - lastUpdated > 60000) loadPosts(); });
addEventListener('online', loadPosts);
})();
