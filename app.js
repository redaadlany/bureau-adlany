import * as THREE from 'three';
import { OrbitControls } from './lib/OrbitControls.js';
import { RoomEnvironment } from './lib/RoomEnvironment.js';

// ---------------------------------------------------------------------------
// Agents and desks (plan: B4 B5 B6 / B3 B2 B1 / AD BS)
// x = left/right, z = back(-)/front(+)
// ---------------------------------------------------------------------------
const AGENTS = [
  { id: 'dev', desk: 'B4', name: 'Developer', x: -4.2, z: -4.2, role: 'Code, sites, apps w automatisations.',
    look: { top: '#1f4a3a', inner: '#1f4a3a', pants: '#151515', shoes: '#9a9a9a', hair: '#141110', style: 'curly', beard: true, headphones: true } },
  { id: 'wri', desk: 'B5', name: 'Writer', x: 0, z: -4.2, role: 'Textes, emails, captions w articles.',
    look: { top: '#e8dfcf', inner: '#e8dfcf', pants: '#5d6b3f', shoes: '#f2f2f2', hair: '#4a2f1f', style: 'long' } },
  { id: null, desk: 'B6', name: null, x: 4.2, z: -4.2 },
  { id: 'tra', desk: 'B3', name: 'RRR', x: -4.2, z: 0, role: 'Marchés, l or (XAUUSD) w méthode rrr. Ma kaydir hta ordre.',
    look: { top: '#151515', inner: '#151515', pants: '#4a4a4a', shoes: '#151515', hair: '#141110', style: 'short', beard: true, watch: true } },
  { id: 'res', desk: 'B2', name: 'Researcher', x: 0, z: 0, role: 'Kaykhel9 l info, kayjm3 les sources w kayrteb.',
    look: { top: '#1e2d5c', inner: '#9c9c9c', pants: '#23283a', shoes: '#6b3a1e', hair: '#141110', style: 'bun', glasses: '#8a8a8a' } },
  { id: 'des', desk: 'B1', name: 'Designer', x: 4.2, z: 0, role: 'Affiches, logos, visuels w identités.',
    look: { top: '#1f4a3a', inner: '#f4f4f2', pants: '#cfc3ab', shoes: '#f4f4f2', hair: '#141110', style: 'short', pencil: true } },
  { id: 'ad', desk: 'AD', name: 'Art Director', x: 1.6, z: 4.0, role: 'Concepts, briefs w critique. Kaychouf khdmat Designer 9bel ma twsslek.',
    look: { top: '#3a3a3a', inner: '#111111', pants: '#151515', shoes: '#151515', hair: '#1a1715', style: 'short', beard: true, glasses: '#6b4a2a', grey: true } },
  { id: 'sec', desk: 'BS', name: 'Secretary', x: 4.6, z: 4.0, role: 'Katsta9bel les tasks w katfere9hom 3la l agents.',
    look: { top: '#1f4a3a', inner: '#f4f4f2', pants: '#151515', shoes: '#151515', hair: '#2a1a12', style: 'ponytail' } },
];
const SKIN = '#c98e6a';

const ROUTES = [
  ['des', /(design|affiche|poster|logo|visuel|flyer|banner|insta|post|carrousel|mockup|identit)/i],
  ['ad', /(direction|brief|concept|avis|critique|feedback|moodboard|art dir)/i],
  ['res', /(recherche|research|search|9leb|qleb|info|source|compar|veille|trouve)/i],
  ['tra', /(trade|trading|xau|gold|dhab|rrr|march|setup|chart|bougie)/i],
  ['dev', /(code|site|app|bug|script|bat|github|html|automati|deploy)/i],
  ['wri', /(texte|text|email|mail|caption|article|kteb|rédig|redig|lettre|bio)/i],
];

// ---------------------------------------------------------------------------
const $ = (id) => document.getElementById(id);
const stage = $('stage');
const labelsEl = $('labels');

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  $('loading').querySelector('p').textContent = "3D ma khdmatch f had navigateur (WebGL).";
  throw e;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;
stage.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const BG = new THREE.Color('#e7e6e2');
scene.background = BG;
scene.fog = new THREE.Fog(BG, 26, 60);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.35;

const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 0.1, 200);
const HOME = { pos: new THREE.Vector3(0.4, 8.2, 11.8), target: new THREE.Vector3(0.2, 0.4, 0.3) };
camera.position.copy(HOME.pos);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(HOME.target);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minDistance = 1.6;
controls.maxDistance = 45;
controls.maxPolarAngle = Math.PI * 0.49;
controls.screenSpacePanning = false;
controls.update();

// lights
scene.add(new THREE.HemisphereLight('#ffffff', '#cbc6bb', 1.1));
const sun = new THREE.DirectionalLight('#fff4e6', 2.2);
sun.position.set(-8, 16, 10);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 50 });
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.02;
sun.shadow.radius = 4;
scene.add(sun);

// floor
const floor = new THREE.Mesh(new THREE.CircleGeometry(80, 64), new THREE.MeshStandardMaterial({ color: '#e4e3df', roughness: 0.95 }));
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

// ---------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------
const MATS = new Map();
function mat(color, rough = 0.6, metal = 0, extra = {}) {
  const k = color + rough + metal + JSON.stringify(extra);
  if (!MATS.has(k)) MATS.set(k, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra }));
  return MATS.get(k);
}
function mesh(geo, m, parent, x = 0, y = 0, z = 0, shadow = true) {
  const o = new THREE.Mesh(geo, m);
  o.position.set(x, y, z);
  o.castShadow = shadow; o.receiveShadow = true;
  parent.add(o);
  return o;
}
const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const CYL = (rt, rb, h, s = 20) => new THREE.CylinderGeometry(rt, rb, h, s);
const SPH = (r, s = 20) => new THREE.SphereGeometry(r, s, Math.max(8, s * 0.7));
const CAP = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 14);

const OAK = mat('#c9a57c', 0.55);
const STEEL = mat('#1d1d1f', 0.45, 0.6);
const ALU = mat('#c6c7ca', 0.3, 0.9);
const MESH = mat('#202022', 0.8);
const BLACK = mat('#151515', 0.5);
const WHITE = mat('#f3f2ee', 0.4);
const POT = mat('#ecebe6', 0.4);
const LEAF = mat('#3f7a3c', 0.6);
const LEAF2 = mat('#5a9150', 0.6);
const SCREEN = mat('#0c0f12', 0.3, 0, { emissive: new THREE.Color('#cfe4ff'), emissiveIntensity: 0.55 });

// desk: centre (x,z), person sits at -z side facing +z
function buildDesk(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  mesh(B(1.6, 0.035, 0.8), OAK, g, 0, 0.74, 0);
  for (const sx of [-0.68, 0.68]) {
    for (const sz of [-1, 1]) {
      const leg = mesh(B(0.035, 0.76, 0.035), STEEL, g, sx, 0.37, sz * 0.17);
      leg.rotation.x = sz * 0.25;
    }
    mesh(B(0.035, 0.03, 0.55), STEEL, g, sx, 0.62, 0);
  }
  mesh(B(1.36, 0.03, 0.035), STEEL, g, 0, 0.68, 0.02);
  // laptop, screen facing the person (-z)
  mesh(B(0.42, 0.015, 0.28), ALU, g, 0, 0.765, -0.02);
  const lid = new THREE.Group(); lid.position.set(0, 0.772, 0.12); lid.rotation.x = 0.18; g.add(lid);
  mesh(B(0.42, 0.28, 0.012), ALU, lid, 0, 0.14, 0);
  mesh(B(0.38, 0.24, 0.002), SCREEN, lid, 0, 0.14, -0.007, false);
  // lamp
  mesh(CYL(0.07, 0.07, 0.02), BLACK, g, -0.62, 0.76, 0.18);
  const a1 = mesh(B(0.02, 0.42, 0.02), BLACK, g, -0.62, 0.96, 0.13); a1.rotation.x = -0.25;
  const a2 = mesh(B(0.02, 0.3, 0.02), BLACK, g, -0.62, 1.15, -0.02); a2.rotation.x = 1.1;
  const head = mesh(CYL(0.035, 0.07, 0.12), BLACK, g, -0.62, 1.1, -0.14); head.rotation.x = 0.5;
  mesh(SPH(0.025, 10), mat('#fff3d6', 0.4, 0, { emissive: new THREE.Color('#ffd79a'), emissiveIntensity: 1.5 }), g, -0.62, 1.06, -0.16, false);
  // plant + mug
  mesh(CYL(0.06, 0.05, 0.1), POT, g, 0.6, 0.805, 0.2);
  for (let i = 0; i < 6; i++) mesh(new THREE.IcosahedronGeometry(0.05, 0), i % 2 ? LEAF : LEAF2, g, 0.6 + (Math.random() - 0.5) * 0.08, 0.9 + Math.random() * 0.06, 0.2 + (Math.random() - 0.5) * 0.08);
  mesh(CYL(0.04, 0.04, 0.09), WHITE, g, 0.42, 0.8, -0.12);
  return g;
}

function buildChair(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  mesh(B(0.5, 0.07, 0.48), MESH, g, 0, 0.47, 0);
  mesh(B(0.46, 0.62, 0.05), MESH, g, 0, 0.86, -0.25).rotation.x = -0.08;
  mesh(B(0.28, 0.14, 0.05), MESH, g, 0, 1.25, -0.29).rotation.x = -0.08;
  for (const s of [-1, 1]) {
    mesh(B(0.04, 0.03, 0.3), BLACK, g, s * 0.26, 0.68, -0.02);
    mesh(B(0.03, 0.18, 0.03), BLACK, g, s * 0.26, 0.58, -0.1);
  }
  mesh(CYL(0.025, 0.025, 0.34), ALU, g, 0, 0.27, 0);
  for (let k = 0; k < 5; k++) {
    const a = k * Math.PI * 2 / 5;
    const arm = mesh(B(0.3, 0.03, 0.04), ALU, g, Math.cos(a) * 0.15, 0.08, Math.sin(a) * 0.15);
    arm.rotation.y = -a;
    mesh(SPH(0.03, 8), BLACK, g, Math.cos(a) * 0.3, 0.03, Math.sin(a) * 0.3);
  }
  return g;
}

// simplified seated person, facing +z (placeholder until the real 3D models)
function buildPerson(agent) {
  const L = agent.look;
  const g = new THREE.Group(); g.position.set(agent.x, 0, agent.z - 0.62); scene.add(g);
  const top = mat(L.top, 0.85), inner = mat(L.inner, 0.85), pants = mat(L.pants, 0.85), shoes = mat(L.shoes, 0.6);
  const skin = mat(SKIN, 0.6), hair = mat(L.hair, 0.75);
  for (const s of [-1, 1]) {
    const th = mesh(CAP(0.075, 0.32), pants, g, s * 0.1, 0.52, 0.16); th.rotation.x = Math.PI / 2;
    mesh(CAP(0.065, 0.32), pants, g, s * 0.1, 0.3, 0.36);
    mesh(B(0.11, 0.07, 0.22), shoes, g, s * 0.1, 0.04, 0.42);
  }
  const body = new THREE.Group(); body.position.set(0, 0.55, -0.02); g.add(body);
  const torso = mesh(CAP(0.17, 0.3), top, body, 0, 0.33, 0); torso.scale.set(1, 1, 0.72);
  mesh(B(0.12, 0.3, 0.02), inner, body, 0, 0.42, 0.115, false);
  mesh(CYL(0.05, 0.055, 0.1), L.inner === L.top ? top : inner, body, 0, 0.66, 0);
  const headG = new THREE.Group(); headG.position.set(0, 0.82, 0.01); body.add(headG);
  mesh(SPH(0.135, 24), skin, headG, 0, 0, 0).scale.set(0.95, 1.08, 1);
  mesh(SPH(0.03, 10), skin, headG, -0.135, 0, 0); mesh(SPH(0.03, 10), skin, headG, 0.135, 0, 0);
  const eyeM = mat('#1b120c', 0.3);
  mesh(SPH(0.018, 10), eyeM, headG, -0.048, 0.02, 0.125, false); mesh(SPH(0.018, 10), eyeM, headG, 0.048, 0.02, 0.125, false);
  const h = mesh(SPH(0.142, 24), hair, headG, 0, 0.045, -0.012); h.scale.set(1, 0.78, 1.02);
  if (L.grey) mesh(SPH(0.05, 10), mat('#8a8a8a', 0.8), headG, 0.12, 0.03, -0.02);
  if (L.style === 'curly') for (let i = 0; i < 12; i++) { const a = Math.random() * Math.PI * 2; mesh(SPH(0.05, 10), hair, headG, Math.cos(a) * 0.1, 0.1 + Math.random() * 0.04, Math.sin(a) * 0.09 - 0.01); }
  if (L.style === 'bun') mesh(SPH(0.065, 14), hair, headG, 0, 0.0, -0.15);
  if (L.style === 'ponytail') { const p = mesh(CAP(0.04, 0.18), hair, headG, 0, -0.08, -0.16); p.rotation.x = 0.3; }
  if (L.style === 'long') { const p = mesh(B(0.3, 0.3, 0.12), hair, headG, 0, -0.12, -0.07); p.scale.set(1, 1, 1); }
  if (L.beard) { const bd = mesh(SPH(0.11, 16), hair, headG, 0, -0.06, 0.04); bd.scale.set(1.05, 0.6, 0.95); mesh(SPH(0.11, 16), skin, headG, 0, -0.03, 0.065).scale.set(0.9, 0.55, 0.85); }
  if (L.glasses) { const gm = mat(L.glasses, 0.4, 0.4); for (const s of [-1, 1]) { const r = mesh(new THREE.TorusGeometry(0.035, 0.006, 6, 18), gm, headG, s * 0.05, 0.02, 0.135, false); } mesh(B(0.03, 0.006, 0.006), gm, headG, 0, 0.025, 0.137, false); }
  if (L.headphones) { const hp = mesh(new THREE.TorusGeometry(0.11, 0.02, 8, 20), BLACK, body, 0, 0.62, 0.02); hp.rotation.x = Math.PI / 2; }
  if (L.pencil) { const pc = mesh(CYL(0.008, 0.008, 0.14, 6), mat('#e8b923', 0.5), headG, -0.14, 0.05, 0.02, false); pc.rotation.z = 0.9; }
  // arms
  const arms = [];
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(s * 0.21, 0.55, 0); body.add(sh);
    const up = mesh(CAP(0.055, 0.22), top, sh, 0, -0.14, 0.03); up.rotation.x = 0.25;
    const fore = new THREE.Group(); fore.position.set(0, -0.27, 0.07); sh.add(fore);
    const fa = mesh(CAP(0.05, 0.22), top, fore, 0, 0, 0.15); fa.rotation.x = Math.PI / 2;
    mesh(SPH(0.048, 12), skin, fore, -s * 0.01, 0, 0.32);
    if (L.watch && s === 1) mesh(CYL(0.053, 0.053, 0.03, 12), ALU, fore, 0, 0, 0.27).rotation.x = Math.PI / 2;
    fore.rotation.y = -s * 0.25;
    arms.push(fore);
  }
  g.userData = { agent, body, headG, arms };
  g.traverse((o) => { o.userData.agentId = agent.id; });
  return g;
}

// ---------------------------------------------------------------------------
// build the office
// ---------------------------------------------------------------------------
const people = {};
const clickables = [];
for (const a of AGENTS) {
  const d = buildDesk(a.x, a.z);
  buildChair(a.x, a.z - 0.72);
  if (a.id) {
    const p = buildPerson(a);
    people[a.id] = p;
    clickables.push(p);
    d.traverse((o) => { o.userData.agentId = a.id; });
    clickables.push(d);
  }
}

// ---------------------------------------------------------------------------
// labels
// ---------------------------------------------------------------------------
const tags = {}; const bubbles = {};
for (const a of AGENTS) {
  const el = document.createElement('div');
  el.className = 'tag' + (a.id ? '' : ' empty');
  if (a.id) {
    el.innerHTML = `<img src="assets/avatars/${a.id}.jpg" alt="" onerror="this.outerHTML='<span class=&quot;ini&quot;>${a.name.slice(0, 2).toUpperCase()}</span>'"><span>${a.desk} · ${a.name}</span><span class="wd"></span>`;
    el.addEventListener('click', (e) => { e.stopPropagation(); select(a.id); });
  } else {
    el.textContent = `${a.desk} · khawi`;
  }
  labelsEl.appendChild(el);
  tags[a.desk] = { el, pos: new THREE.Vector3(a.x, a.id ? 1.85 : 1.5, a.z - 0.62), id: a.id };
}
function bubble(id, text, ms = 3200) {
  const a = AGENTS.find((x) => x.id === id); if (!a) return;
  let b = bubbles[id];
  if (!b) { b = { el: document.createElement('div'), pos: new THREE.Vector3(a.x, 2.25, a.z - 0.62) }; b.el.className = 'bubble'; labelsEl.appendChild(b.el); bubbles[id] = b; }
  b.el.textContent = text; b.el.style.opacity = 1; b.until = performance.now() + ms;
}
const v = new THREE.Vector3();
function placeLabels() {
  const w = innerWidth, h = innerHeight;
  for (const k in tags) {
    const t = tags[k]; v.copy(t.pos).project(camera);
    const vis = v.z < 1;
    t.el.style.display = vis ? '' : 'none';
    t.el.style.transform = `translate(${(v.x * 0.5 + 0.5) * w}px,${(-v.y * 0.5 + 0.5) * h}px) translate(-50%,-100%)`;
  }
  const now = performance.now();
  for (const k in bubbles) {
    const b = bubbles[k];
    if (now > b.until) { b.el.style.opacity = 0; continue; }
    v.copy(b.pos).project(camera);
    b.el.style.transform = `translate(${(v.x * 0.5 + 0.5) * w}px,${(-v.y * 0.5 + 0.5) * h}px) translate(-50%,-100%)`;
  }
}

// ---------------------------------------------------------------------------
// camera moves
// ---------------------------------------------------------------------------
let tween = null;
function flyTo(pos, target, dur = 900) {
  tween = { p0: camera.position.clone(), t0: controls.target.clone(), p1: pos.clone(), t1: target.clone(), start: performance.now(), dur };
}
function focusAgent(id) {
  const a = AGENTS.find((x) => x.id === id);
  const side = innerWidth > 760 ? 0.85 : 0;
  const t = new THREE.Vector3(a.x + side, 0.95, a.z - 0.3);
  flyTo(new THREE.Vector3(a.x + side + 0.6, 2.9, a.z + 3.9), t);
}
const sph = new THREE.Spherical();
function orbit(dTheta, dPhi, scale) {
  const off = camera.position.clone().sub(controls.target);
  sph.setFromVector3(off);
  sph.theta += dTheta;
  sph.phi = THREE.MathUtils.clamp(sph.phi + dPhi, 0.05, controls.maxPolarAngle);
  sph.radius = THREE.MathUtils.clamp(sph.radius * scale, controls.minDistance, controls.maxDistance);
  const p = new THREE.Vector3().setFromSpherical(sph).add(controls.target);
  flyTo(p, controls.target.clone(), 350);
}
document.querySelectorAll('[data-cam]').forEach((b) => b.addEventListener('click', () => {
  const c = b.dataset.cam;
  if (c === 'in') orbit(0, 0, 0.75);
  if (c === 'out') orbit(0, 0, 1.33);
  if (c === 'up') orbit(0, -0.22, 1);
  if (c === 'down') orbit(0, 0.22, 1);
  if (c === 'left') orbit(-0.35, 0, 1);
  if (c === 'right') orbit(0.35, 0, 1);
  if (c === 'reset') { flyTo(HOME.pos, HOME.target); closeDM(); }
}));
controls.addEventListener('start', () => { tween = null; });

// ---------------------------------------------------------------------------
// state, DM threads (saved in this browser)
// ---------------------------------------------------------------------------
const store = (() => { try { return JSON.parse(localStorage.getItem('bureauAdlany.v2') || '{}'); } catch { return {}; } })();
store.threads ||= {}; store.busy = {};
function save() { try { localStorage.setItem('bureauAdlany.v2', JSON.stringify({ threads: store.threads })); } catch {} }
const busyUntil = {};
let current = null;

function push(id, who, text) {
  (store.threads[id] ||= []).push({ who, text, t: Date.now() });
  if (store.threads[id].length > 200) store.threads[id].shift();
  save();
  if (current === id) renderThread();
}
function renderThread() {
  const box = $('dmThread'); box.innerHTML = '';
  const list = store.threads[current] || [];
  if (!list.length) {
    const a = AGENTS.find((x) => x.id === current);
    list.push({ who: 'them', text: `Salam ! Ana ${a.name}. Chno bghiti ndir lik lyoum ?`, t: Date.now() });
  }
  for (const m of list) {
    const d = document.createElement('div');
    d.className = 'msg ' + m.who;
    d.textContent = m.text;
    if (m.who !== 'sys') { const s = document.createElement('small'); s.textContent = new Date(m.t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); d.appendChild(s); }
    box.appendChild(d);
  }
  box.scrollTop = box.scrollHeight;
}
function setStatusUI() {
  if (!current) return;
  const busy = (busyUntil[current] || 0) > performance.now();
  $('dmStatus').textContent = busy ? 'khddam…' : 'dispo';
  $('dmStatus').parentElement.classList.toggle('busy', busy);
}
function select(id) {
  current = id;
  const a = AGENTS.find((x) => x.id === id);
  $('dm').hidden = false;
  $('dmImg').src = `assets/avatars/${id}.jpg`;
  $('dmImg').onerror = () => { $('dmImg').removeAttribute('src'); };
  $('dmName').textContent = a.name;
  $('dmDesk').textContent = a.desk;
  $('dmRole').textContent = a.role;
  $('dmInput').placeholder = `Kteb l ${a.name}…`;
  for (const k in tags) tags[k].el.classList.toggle('sel', tags[k].id === id);
  renderThread(); setStatusUI();
  focusAgent(id);
  setTimeout(() => $('dmInput').focus({ preventScroll: true }), 300);
}
function closeDM() {
  current = null; $('dm').hidden = true;
  for (const k in tags) tags[k].el.classList.remove('sel');
}
$('dmClose').onclick = closeDM;
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDM(); });

function work(id, task, from) {
  const a = AGENTS.find((x) => x.id === id);
  const dur = 7000 + Math.random() * 5000;
  busyUntil[id] = performance.now() + dur;
  tags[a.desk].el.classList.add('work');
  bubble(id, from ? `Wsslatni mn ${from} ✓` : 'Wakha, ghadi nkhdem 3liha ✓');
  setStatusUI();
  setTimeout(() => {
    tags[a.desk].el.classList.remove('work');
    bubble(id, 'Salit ✓');
    push(id, 'them', `Salit : « ${task} ». (simulation : l IA mazal ma mrbouta)`);
    setStatusUI();
  }, dur);
}

$('dmForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const t = $('dmInput').value.trim(); if (!t || !current) return;
  $('dmInput').value = '';
  push(current, 'me', t);
  const id = current;
  setTimeout(() => { push(id, 'them', 'Wakha, fhemtek. Ghadi nkhdem 3liha daba.'); work(id, t); }, 600);
});

$('taskForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const t = $('taskInput').value.trim(); if (!t) return;
  $('taskInput').value = '';
  push('sec', 'me', t);
  bubble('sec', 'Wsslatni ✓', 1800);
  const route = ROUTES.find(([, re]) => re.test(t));
  setTimeout(() => {
    if (!route) {
      push('sec', 'them', "Ma 3reftch l chkoun nsifetha. Clicki 3la agent w sifetha lih direct.");
      bubble('sec', 'Chkoun ndir lih ?');
      return;
    }
    const to = AGENTS.find((x) => x.id === route[0]);
    push('sec', 'them', `Sifetha l ${to.name} (${to.desk}).`);
    push(to.id, 'sys', `Task mn Secretary`);
    push(to.id, 'them', `Wsslatni mn Secretary : « ${t} »`);
    bubble('sec', `→ ${to.name}`);
    work(to.id, t, 'Secretary');
  }, 900);
});

// click on characters / desks
const ray = new THREE.Raycaster(); const mouse = new THREE.Vector2();
let downAt = null;
renderer.domElement.addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; });
renderer.domElement.addEventListener('pointerup', (e) => {
  if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 5) return;
  mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  ray.setFromCamera(mouse, camera);
  const hit = ray.intersectObjects(clickables, true)[0];
  if (hit && hit.object.userData.agentId) select(hit.object.userData.agentId);
});
renderer.domElement.addEventListener('pointermove', (e) => {
  mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  ray.setFromCamera(mouse, camera);
  const hit = ray.intersectObjects(clickables, true)[0];
  renderer.domElement.style.cursor = hit ? 'pointer' : '';
});

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// ---------------------------------------------------------------------------
// loop
// ---------------------------------------------------------------------------
const clock = new THREE.Clock();
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
function loop() {
  const t = clock.getElapsedTime();
  const now = performance.now();
  if (tween) {
    const k = Math.min(1, (now - tween.start) / tween.dur), e = ease(k);
    camera.position.lerpVectors(tween.p0, tween.p1, e);
    controls.target.lerpVectors(tween.t0, tween.t1, e);
    if (k >= 1) tween = null;
  }
  for (const id in people) {
    const { body, headG, arms } = people[id].userData;
    const ph = id.charCodeAt(0) + id.charCodeAt(1);
    const busy = (busyUntil[id] || 0) > now;
    body.scale.y = 1 + Math.sin(t * 1.6 + ph) * 0.008;
    headG.rotation.y = busy ? Math.sin(t * 0.8 + ph) * 0.06 : Math.sin(t * 0.35 + ph) * 0.25;
    headG.rotation.x = busy ? 0.18 : 0.05 + Math.sin(t * 0.5 + ph) * 0.04;
    arms.forEach((f, i) => { f.rotation.x = busy ? Math.sin(t * 14 + i * 1.7 + ph) * 0.06 : Math.sin(t * 0.7 + i + ph) * 0.02; });
  }
  if (current) setStatusUI();
  controls.update();
  renderer.render(scene, camera);
  placeLabels();
  requestAnimationFrame(loop);
}
loop();
setTimeout(() => $('loading').classList.add('done'), 300);
window.__bureau = { select, flyTo, camera, controls };
