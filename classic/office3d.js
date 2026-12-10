// @ts-nocheck
import * as THREE from '../three.js';

const AG = [
  { id: 'sec', name: 'Secretary', role: 'Hands out tasks to the right agent.', color: 0xf3efe9, home: [0, 0], kind: 'ghost', desk: [0.6, -4.3] },
  { id: 'des', name: 'Designer', role: 'Posters, logos, visuals.', color: 0xf0a85a, home: [0, 0], kind: 'leaf', desk: [-4.6, -2.4] },
  { id: 'res', name: 'Researcher', role: 'Finds info and keeps sources.', color: 0xb9663f, home: [0, 0], kind: 'egg', desk: [-4.6, 2.0] },
  { id: 'tra', name: 'Redha', role: 'Markets, backtests, ideas.', color: 0x1f3fd0, home: [0, 0], kind: 'tuft', desk: [0.8, 4.3] },
  { id: 'dev', name: 'Developer', role: 'Code, sites, automations.', color: 0x9db89a, home: [0, 0], kind: 'tall', desk: [4.8, 2.2] },
  { id: 'wri', name: 'Writer', role: 'Emails and texts.', color: 0xa9c4a2, home: [0, 0], kind: 'bunny', desk: [5.0, -2.0] },
];

function clay(color) { return new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0 }); }
function ell(mat, rx, ry, rz, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), mat);
  m.scale.set(rx, ry, rz); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m;
}

function makeChar(a) {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const mat = clay(a.color); const dark = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.4 });
  let eyeY = 1.1, eyeZ = 0.38, eyeX = 0.15;
  const arms = (y, x, c = mat) => { body.add(ell(c, 0.12, 0.26, 0.12, -x, y, 0)); body.add(ell(c, 0.12, 0.26, 0.12, x, y, 0)); };
  const feet = (x, z = 0.1) => { body.add(ell(mat, 0.17, 0.09, 0.24, -x, 0.08, z)); body.add(ell(mat, 0.17, 0.09, 0.24, x, 0.08, z)); };
  if (a.kind === 'ghost') { body.add(ell(mat, 0.5, 0.78, 0.46, 0, 0.78, 0)); arms(0.7, 0.5); eyeY = 1.2; eyeZ = 0.42; }
  if (a.kind === 'leaf') {
    body.add(ell(mat, 0.5, 0.52, 0.46, 0, 0.58, 0)); feet(0.2); eyeY = 0.8; eyeZ = 0.43; eyeX = 0.16; arms(0.55, 0.52);
    const l1 = ell(mat, 0.1, 0.38, 0.2, -0.2, 1.3, 0); l1.rotation.z = 0.7; body.add(l1);
    const l2 = ell(mat, 0.1, 0.38, 0.2, 0.2, 1.3, 0); l2.rotation.z = -0.7; body.add(l2);
  }
  if (a.kind === 'egg') {
    body.add(ell(mat, 0.62, 0.5, 0.52, 0, 1.05, 0)); body.add(ell(mat, 0.4, 0.38, 0.34, 0, 0.42, 0)); feet(0.18); arms(0.5, 0.45);
    eyeY = 1.1; eyeZ = 0.5; eyeX = 0.2;
  }
  if (a.kind === 'tuft') {
    body.add(ell(mat, 0.48, 0.62, 0.44, 0, 0.66, 0)); arms(0.6, 0.5); feet(0.2);
    const t = ell(mat, 0.14, 0.2, 0.12, 0.05, 1.32, 0); t.rotation.z = -0.5; body.add(t);
    eyeY = 0.95; eyeZ = 0.4;
    const tie = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.3, 12), clay(0xff4d6d)); tie.rotation.x = Math.PI; tie.position.set(0, 0.5, 0.42); body.add(tie);
  }
  if (a.kind === 'tall') { const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 1.05, 12, 24), mat); c.position.y = 0.9; c.castShadow = true; body.add(c); arms(0.85, 0.38); eyeY = 1.55; eyeZ = 0.3; eyeX = 0.12; }
  if (a.kind === 'bunny') {
    body.add(ell(mat, 0.5, 0.55, 0.45, 0, 0.62, 0)); body.add(ell(clay(0xf1ece0), 0.34, 0.36, 0.2, 0, 0.5, 0.3)); feet(0.2); arms(0.55, 0.5);
    const e1 = ell(mat, 0.12, 0.5, 0.1, -0.2, 1.5, 0); e1.rotation.z = 0.15; body.add(e1);
    const e2 = ell(mat, 0.12, 0.45, 0.1, 0.22, 1.45, 0); e2.rotation.z = -0.5; body.add(e2);
    eyeY = 0.95; eyeZ = 0.4;
  }
  body.add(ell(dark, 0.045, 0.06, 0.04, -eyeX, eyeY, eyeZ)); body.add(ell(dark, 0.045, 0.06, 0.04, eyeX, eyeY, eyeZ));
  if (a.id === 'sec') { const cb = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.38, 0.04), clay(0xffffff)); cb.position.set(0.52, 0.68, 0.2); cb.rotation.z = -0.2; cb.castShadow = true; body.add(cb); }
  g.userData.body = body; g.userData.top = 2.7;
  g.traverse(o => { if (o.isMesh) o.userData.agent = a.id; });
  return g;
}

function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; return t; }
function dash(k) {
  return canvasTex(512, 320, (x, w, h) => {
    x.fillStyle = '#0f2b4a'; x.fillRect(0, 0, w, h);
    const cols = ['#ff6b9d', '#ffd36b', '#2fbf9f', '#7aa2ff', '#ff9a3c'];
    for (let i = 0; i < 8; i++) { const bh = 50 + ((i * 53 + k * 37) % 150); x.fillStyle = cols[(i + k) % 5]; x.fillRect(30 + i * 56, 280 - bh, 40, bh); }
    x.strokeStyle = '#7fd6ff'; x.lineWidth = 4; x.beginPath(); for (let i = 0; i < 9; i++) { const y = 70 + ((i * 41 + k * 17) % 60); i ? x.lineTo(30 + i * 56, y) : x.moveTo(30, y); } x.stroke();
  });
}

export function init(host, ui) {
  const W = () => host.clientWidth, H = () => host.clientHeight;
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setSize(W(), H()); host.appendChild(renderer.domElement);
  renderer.domElement.style.display = 'block'; renderer.domElement.style.touchAction = 'none';
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.88;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xaec6e0);
  const cam = new THREE.PerspectiveCamera(40, W() / H(), 0.1, 120);
  // procedural environment for reflections / soft ambient light
  { const es = new THREE.Scene(); es.background = new THREE.Color(0xdfe8f5);
    const lm = new THREE.MeshBasicMaterial({ color: 0xffffff }); lm.color.multiplyScalar(6);
    [[0, 9, 0, 10, 0.2, 10], [-9, 4, 0, 0.2, 5, 8], [9, 4, 0, 0.2, 5, 8]].forEach(([x, y, z, w, h, d]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lm); m.position.set(x, y, z); es.add(m); });
    const fl = new THREE.Mesh(new THREE.BoxGeometry(30, 0.2, 30), new THREE.MeshBasicMaterial({ color: 0xb9a58c })); fl.position.y = -1; es.add(fl);
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(es, 0.04).texture; scene.environmentIntensity = 0.55; }
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8c8b0, 0.35));
  const sun = new THREE.DirectionalLight(0xfff1dc, 2.3); sun.position.set(-9, 11, 7); sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096); const sc = sun.shadow.camera; sc.left = -11; sc.right = 11; sc.top = 11; sc.bottom = -11; sc.far = 40; sun.shadow.bias = -0.0002; sun.shadow.normalBias = 0.03; sun.shadow.radius = 5;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xcfe0ff, 0.6); fill.position.set(8, 6, 10); scene.add(fill);
  const rng = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const std = (c, r = 0.8, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const box = (w, h, d, mat, x, y, z, parent = scene) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
  const rbox = (w, h, d, r, mat, x, y, z, parent = scene) => { const sh = new THREE.Shape(); const hx = w / 2, hz = d / 2; sh.moveTo(-hx + r, -hz); sh.lineTo(hx - r, -hz); sh.quadraticCurveTo(hx, -hz, hx, -hz + r); sh.lineTo(hx, hz - r); sh.quadraticCurveTo(hx, hz, hx - r, hz); sh.lineTo(-hx + r, hz); sh.quadraticCurveTo(-hx, hz, -hx, hz - r); sh.lineTo(-hx, -hz + r); sh.quadraticCurveTo(-hx, -hz, -hx + r, -hz);
    const g = new THREE.ExtrudeGeometry(sh, { depth: Math.max(0.001, h - 0.02), bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 2, curveSegments: 6 }); g.rotateX(-Math.PI / 2); g.translate(0, 0.01, 0);
    const m = new THREE.Mesh(g, mat); m.position.set(x, y - h / 2, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
  function cyl(rt, rb, h, mat, x, y, z, parent, rx = 0, rz = 0) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 20), mat); m.position.set(x, y, z); m.rotation.x = rx; m.rotation.z = rz; m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; }
  const rrect = (w, d, r) => { const sh = new THREE.Shape(); const x = -w / 2, y = -d / 2; sh.moveTo(x + r, y); sh.lineTo(x + w - r, y); sh.quadraticCurveTo(x + w, y, x + w, y + r); sh.lineTo(x + w, y + d - r); sh.quadraticCurveTo(x + w, y + d, x + w - r, y + d); sh.lineTo(x + r, y + d); sh.quadraticCurveTo(x, y + d, x, y + d - r); sh.lineTo(x, y + r); sh.quadraticCurveTo(x, y, x + r, y); return sh; };
  // textures
  const woodTex = (base, dark, w = 512, h = 256, planks = 0) => { const t = canvasTex(w, h, (x, W2, H2) => { x.fillStyle = base; x.fillRect(0, 0, W2, H2);
      for (let i = 0; i < 260; i++) { x.strokeStyle = `rgba(${dark},${0.04 + rng() * 0.1})`; x.lineWidth = 1 + rng() * 2; const y = rng() * H2; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(W2 * .3, y + (rng() - .5) * 8, W2 * .6, y + (rng() - .5) * 8, W2, y + (rng() - .5) * 6); x.stroke(); }
      if (planks) { x.strokeStyle = 'rgba(60,40,20,0.55)'; x.lineWidth = 2; for (let p = 0; p < planks; p++) { const px = p * W2 / planks; x.beginPath(); x.moveTo(px, 0); x.lineTo(px, H2); x.stroke(); for (let k = 0; k < 3; k++) { const yy = rng() * H2; x.fillStyle = `rgba(${dark},0.08)`; x.fillRect(px + 2, yy, W2 / planks - 4, H2 / 2 * rng()); } } } });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
  const floorT = woodTex('#c9a173', '90,55,25', 1024, 1024, 12); floorT.repeat.set(2, 2);
  const deskT = woodTex('#d9a370', '110,65,30');
  const floorM = new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.55, metalness: 0 });
  const deskM = new THREE.MeshStandardMaterial({ map: deskT, roughness: 0.5 });
  const legM = std(0xc98c56, 0.55);
  const wallM = std(0xf3f1ec, 0.95), wallM2 = std(0xe7e9ee, 0.95);
  // room shell
  box(16, 0.3, 14, floorM, 0, -0.15, 0);
  box(16.6, 0.25, 14.6, std(0xd9d6cf, 0.8), 0, -0.4, 0);
  box(16, 5.5, 0.3, wallM, 0, 2.75, -7); box(0.3, 5.5, 14, wallM2, -8, 2.75, 0);
  box(15.8, 0.22, 0.06, std(0xffffff, 0.5), 0, 0.11, -6.82); box(0.06, 0.22, 13.8, std(0xffffff, 0.5), -7.82, 0.11, 0);
  // rug
  const rugT = canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#8f98a6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#5f6b7e'; x.lineWidth = 18; x.strokeRect(24, 24, w - 48, h - 48); for (let i = 0; i < 4000; i++) { x.fillStyle = `rgba(255,255,255,${rng() * 0.07})`; x.fillRect(rng() * w, rng() * h, 2, 2); } });
  const rug = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.03, 4.6), new THREE.MeshStandardMaterial({ map: rugT, roughness: 1 })); rug.position.set(0, 0.016, 0.2); rug.receiveShadow = true; scene.add(rug);
  // window on left wall (sky view) x2
  const sky = canvasTex(256, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#7fb4ef'); g.addColorStop(1, '#e8f3ff'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,0.85)'; [[60, 80, 40], [170, 60, 30], [120, 140, 36]].forEach(([cx, cy, r]) => { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.arc(cx + r, cy + 6, r * .7, 0, 7); x.fill(); }); });
  [-3.2, 2.2].forEach(zc => { const gl = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.8), new THREE.MeshBasicMaterial({ map: sky })); gl.position.set(-7.84, 2.9, zc); gl.rotation.y = Math.PI / 2; scene.add(gl);
    const fr = std(0xf2f2f2, 0.5); box(0.12, 0.12, 3.6, fr, -7.82, 4.35, zc); box(0.12, 0.12, 3.6, fr, -7.82, 1.45, zc); box(0.12, 3.0, 0.12, fr, -7.82, 2.9, zc - 1.75); box(0.12, 3.0, 0.12, fr, -7.82, 2.9, zc + 1.75); box(0.08, 2.9, 0.08, fr, -7.8, 2.9, zc); box(0.08, 0.08, 3.5, fr, -7.8, 2.9, zc); });
  // wall displays (back wall)
  [[-4.5, 0], [-1.6, 1], [1.3, 2]].forEach(([x, k]) => { const sm = new THREE.MeshBasicMaterial({ map: dash(k), toneMapped: false }); const p = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.6), sm); p.position.set(x, 3.2, -6.77); scene.add(p); box(2.72, 1.72, 0.08, std(0x111317, 0.4), x, 3.2, -6.84); });
  const sign = canvasTex(1024, 256, (x, w, h) => { x.fillStyle = '#f6f6f2'; x.fillRect(0, 0, w, h); x.fillStyle = '#183b56'; x.font = 'bold 96px Trebuchet MS, sans-serif'; x.textAlign = 'center'; x.fillText('BUREAU ADLANY', w / 2, 160); });
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.9), new THREE.MeshStandardMaterial({ map: sign, roughness: 0.6 })); sp.position.set(4.6, 3.4, -6.77); scene.add(sp); box(3.7, 1.0, 0.06, std(0x2a2d33, 0.5), 4.6, 3.4, -6.84);
  const clk = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#fff'; x.beginPath(); x.arc(128, 128, 120, 0, 7); x.fill(); x.strokeStyle = '#222'; x.lineWidth = 8; x.stroke(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; x.beginPath(); x.moveTo(128 + Math.sin(a) * 100, 128 - Math.cos(a) * 100); x.lineTo(128 + Math.sin(a) * 112, 128 - Math.cos(a) * 112); x.stroke(); } x.lineWidth = 10; x.beginPath(); x.moveTo(128, 128); x.lineTo(128, 60); x.stroke(); x.beginPath(); x.moveTo(128, 128); x.lineTo(170, 150); x.stroke(); });
  const ck = new THREE.Mesh(new THREE.CircleGeometry(0.4, 40), new THREE.MeshStandardMaterial({ map: clk, roughness: 0.5 })); ck.position.set(2.8, 4.4, -6.8); scene.add(ck);
  // coffee corner
  box(2.6, 0.9, 0.9, std(0xf4f4f2, 0.6), 6.3, 0.45, -6.3); box(2.7, 0.05, 1.0, std(0x4a4d55, 0.3), 6.3, 0.92, -6.3);
  box(0.6, 0.65, 0.5, std(0xc3c7ce, 0.3, 0.8), 6.8, 1.27, -6.3); box(0.5, 0.05, 0.4, std(0x222, 0.4), 6.8, 1.62, -6.3); box(0.5, 0.08, 0.36, std(0x222, 0.4), 6.8, 0.98, -6.2);
  [[5.9, 0xffffff], [6.15, 0xe86a3c], [6.4, 0x2f6fb5]].forEach(([x, c]) => { const m = cyl(0.09, 0.075, 0.15, std(c, 0.4), x, 1.0, -6.05, scene); });
  // bookshelf (right wall side of back wall)
  { const sx = -7.0, sz = -6.55; box(2.4, 2.6, 0.04, std(0xe9e4da, 0.7), sx, 1.4, sz - 0.2); box(0.05, 2.6, 0.5, std(0xe9e4da, 0.7), sx - 1.2, 1.4, sz); box(0.05, 2.6, 0.5, std(0xe9e4da, 0.7), sx + 1.2, 1.4, sz);
    for (let r = 0; r < 4; r++) { box(2.4, 0.04, 0.5, std(0xe9e4da, 0.7), sx, 0.2 + r * 0.8, sz); let bx = sx - 1.1; while (bx < sx + 1.0) { const w = 0.06 + rng() * 0.08, h = 0.4 + rng() * 0.25; const col = new THREE.Color().setHSL(rng(), 0.45, 0.5); box(w, h, 0.3, std(col, 0.8), bx + w / 2, 0.22 + r * 0.8 + h / 2, sz); bx += w + 0.01; } } }
  // plants
  const plant = (x, z, s = 1) => { const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.36 * s, 0.28 * s, 0.55 * s, 24), std(0xf1efe9, 0.7)); pot.position.set(x, 0.275 * s, z); pot.castShadow = true; pot.receiveShadow = true; scene.add(pot);
    const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.33 * s, 0.33 * s, 0.03, 20), std(0x3a2a1c, 1)); soil.position.set(x, 0.55 * s, z); scene.add(soil);
    const lm = [std(0x2f8f55, 0.6), std(0x3da86a, 0.6), std(0x287a4a, 0.6)];
    for (let i = 0; i < 16; i++) { const a = i * 2.4; const lf = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), lm[i % 3]); lf.scale.set(0.12 * s, 0.4 * s, 0.05 * s); const r = 0.12 + (i % 4) * 0.07; lf.position.set(x + Math.cos(a) * r * s, (0.9 + (i % 5) * 0.14) * s, z + Math.sin(a) * r * s); lf.rotation.set(Math.sin(a) * 0.7, -a, Math.cos(a) * 0.7); lf.castShadow = true; scene.add(lf); } };
  plant(-7.1, 6.1, 1.2); plant(7.2, 6.0, 1.1); plant(7.2, -3.8, 1.0);
  // desks and chairs
  const alu = std(0xd8dce2, 0.3, 0.9), chrome = std(0xcfd4da, 0.2, 1), fabric = std(0x35607f, 0.95), black = std(0x15171c, 0.4);
  const keyT = canvasTex(256, 96, (x, w, h) => { x.fillStyle = '#e9ebee'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; for (let r = 0; r < 5; r++) for (let c = 0; c < 15; c++) { x.fillRect(8 + c * 16, 8 + r * 15, 13, 12); } });
  const SEAT_OFF = [-1.9, 0.3], YAW = 1.15;
  function buildDesk(a) {
    const [x, z] = a.desk; const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    // top (wood grain)
    const geo = new THREE.ExtrudeGeometry(rrect(2.6, 1.2, 0.12), { depth: 0.06, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 4 });
    const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, geo.attributes.position.getX(i) / 2.6 + .5, geo.attributes.position.getY(i) / 1.2 + .5);
    const top = new THREE.Mesh(geo, deskM); top.rotation.x = -Math.PI / 2; top.position.y = 0.73; top.castShadow = true; top.receiveShadow = true; g.add(top);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const l = cyl(0.055, 0.035, 0.76, legM, sx * 1.05, 0.37, sz * 0.42, g); l.rotation.z = -sx * 0.11; l.rotation.x = sz * 0.07; });
    box(2.0, 0.05, 0.05, legM, 0, 0.62, -0.5, g);
    // iMac style monitor
    const mon = new THREE.Group(); mon.position.set(-0.5, 0.79, -0.15); g.add(mon);
    box(0.34, 0.015, 0.24, alu, 0, 0.0, 0.02, mon); const neck = box(0.07, 0.36, 0.025, alu, 0, 0.18, -0.03, mon); neck.rotation.x = -0.12;
    rbox(1.2, 0.02, 0.02, 0.005, alu, 0, 0.0, 0, mon);
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.72, 0.03), alu); body.position.set(0, 0.69, -0.04); body.castShadow = true; mon.add(body);
    const face = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.72, 0.005), black); face.position.set(0, 0.69, -0.022); mon.add(face);
    const bez = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.12, 0.007), std(0xe8eaee, 0.35, 0.4)); bez.position.set(0, 0.39, -0.02); mon.add(bez);
    const sm = new THREE.MeshBasicMaterial({ map: dash(AG.indexOf(a)), toneMapped: false });
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 0.6), sm); scr.position.set(0, 0.74, -0.0185); mon.add(scr);
    const glow = new THREE.PointLight(0x9fd0ff, 0.5, 2.5); glow.position.set(0, 1.5, 0.5); mon.add(glow);
    // keyboard + mouse + notebook
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.02, 0.2), [std(0xcfd2d6, 0.4, 0.5), std(0xcfd2d6, 0.4, 0.5), new THREE.MeshStandardMaterial({ map: keyT, roughness: 0.5 }), std(0xcfd2d6), std(0xcfd2d6), std(0xcfd2d6)]); kb.position.set(-0.5, 0.775, 0.3); kb.castShadow = true; g.add(kb);
    rbox(0.07, 0.025, 0.12, 0.03, std(0xf2f2f2, 0.3, 0.2), -0.05, 0.79, 0.3, g);
    box(0.28, 0.025, 0.38, std(0x274b6b, 0.7), 0.5, 0.7925, 0.3, g); box(0.26, 0.012, 0.36, std(0xf6f4ee, 0.9), 0.5, 0.808, 0.3, g);
    // lamp
    const lamp = new THREE.Group(); lamp.position.set(0.8, 0.76, -0.35); g.add(lamp);
    cyl(0.12, 0.13, 0.025, std(0xd9d3c7, 0.5, 0.4), 0, 0.01, 0, lamp);
    cyl(0.012, 0.012, 0.55, alu, 0, 0.3, 0, lamp, 0, 0.35); const j = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 10), alu); j.position.set(-0.1, 0.55, 0); lamp.add(j);
    cyl(0.012, 0.012, 0.5, alu, -0.3, 0.72, 0, lamp, 0, -1.1);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.24, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xf3ead8, roughness: 0.6, side: THREE.DoubleSide, emissive: 0xffe2a8, emissiveIntensity: 0.35 })); shade.position.set(-0.52, 0.86, 0); shade.rotation.z = 0.8; shade.castShadow = true; lamp.add(shade);
    // pencil cup + mug
    cyl(0.06, 0.055, 0.14, std(0x30343a, 0.6), -1.1, 0.83, -0.3, g); [0, 1, 2].forEach(i => cyl(0.006, 0.006, 0.2, std([0xe0a030, 0x2a2a2a, 0xd24a4a][i]), -1.1 + (i - 1) * 0.025, 0.96, -0.3, g, 0, (i - 1) * 0.3));
    cyl(0.055, 0.05, 0.1, std(0xffffff, 0.35), 0.1, 0.84, 0.35, g);
    // drawer pedestal under desk
    box(0.5, 0.55, 0.8, std(0xf1eee8, 0.6), 0.85, 0.35, 0.0, g); [0, 1].forEach(i => box(0.01, 0.02, 0.2, chrome, 0.61, 0.5 - i * 0.2, 0, g));
    // chair
    const ch = new THREE.Group(); ch.position.set(x + SEAT_OFF[0], 0, z + SEAT_OFF[1]); ch.rotation.y = YAW; scene.add(ch); a.chair = ch;
    const seatG = new THREE.ExtrudeGeometry(rrect(0.78, 0.78, 0.2), { depth: 0.09, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 4 }); const seat = new THREE.Mesh(seatG, fabric); seat.rotation.x = -Math.PI / 2; seat.position.y = 0.5; seat.castShadow = true; seat.receiveShadow = true; ch.add(seat);
    const backG = new THREE.ExtrudeGeometry(rrect(0.74, 0.85, 0.22), { depth: 0.05, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.03, bevelSegments: 4 }); const back = new THREE.Mesh(backG, fabric); back.position.set(0, 0.62, -0.42); back.rotation.x = -0.12; back.castShadow = true; back.receiveShadow = true; ch.add(back);
    box(0.06, 0.55, 0.05, chrome, 0, 0.82, -0.47, ch);
    cyl(0.045, 0.045, 0.34, chrome, 0, 0.3, 0, ch); cyl(0.06, 0.06, 0.1, black, 0, 0.45, 0, ch);
    [-1, 1].forEach(sx => { box(0.025, 0.28, 0.025, chrome, sx * 0.42, 0.7, -0.05, ch); box(0.05, 0.035, 0.34, black, sx * 0.42, 0.85, 0.02, ch); box(0.025, 0.2, 0.025, chrome, sx * 0.42, 0.62, -0.25, ch); });
    for (let i = 0; i < 5; i++) { const ang = i / 5 * Math.PI * 2 + 0.3; const arm = box(0.58, 0.035, 0.07, black, Math.cos(ang) * 0.29, 0.14, Math.sin(ang) * 0.29, ch); arm.rotation.y = -ang; const wh = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), black); wh.scale.set(1, 0.9, 1); wh.position.set(Math.cos(ang) * 0.56, 0.06, Math.sin(ang) * 0.56); wh.castShadow = true; ch.add(wh); cyl(0.02, 0.02, 0.07, black, Math.cos(ang) * 0.56, 0.11, Math.sin(ang) * 0.56, ch); }
    a.seat = new THREE.Vector3(x + SEAT_OFF[0], 0, z + SEAT_OFF[1]);
    // soft contact shadow under desk
    const blob = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.9), new THREE.MeshBasicMaterial({ map: blobT, transparent: true, depthWrite: false })); blob.rotation.x = -Math.PI / 2; blob.position.set(x, 0.035, z); scene.add(blob);
  }
  const blobT = canvasTex(128, 128, (x, w, h) => { const g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(40,30,20,0.35)'); g.addColorStop(1, 'rgba(40,30,20,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  AG.forEach(buildDesk);
  // characters
  const labels = {};
  AG.forEach(a => {
    a.g = makeChar(a); a.g.scale.setScalar(1.3); a.st = 'Idle'; a.pos = a.seat.clone(); a.tgt = a.pos.clone(); a.sitting = true; a.y = 0.5; a.g.position.set(a.pos.x, 0.5, a.pos.z); a.g.rotation.y = YAW; a.face = YAW; scene.add(a.g);
    const l = document.createElement('div'); l.className = 'bo3-tag'; l.textContent = a.name; host.appendChild(l); a.label = l;
    const b = document.createElement('div'); b.className = 'bo3-bubble'; host.appendChild(b); a.bubble = b; a.talkUntil = 0;
  });
  const byId = id => AG.find(a => a.id === id);
  const sec = byId('sec'); let selected = null;
  function say(a, t) { a.bubble.textContent = t; a.talkUntil = performance.now() + 2800; ui.log(a.name + ': ' + t); }
  function pick(a) { selected = a; ui.select(a); say(a, a.st === 'Idle' ? 'Hi!' : a.st); }
  // camera orbit
  let az = 0.55, el = 0.5, dist = 16.5; const look = new THREE.Vector3(0, 1.2, 0);
  function updCam() { cam.position.set(look.x + dist * Math.sin(az) * Math.cos(el), look.y + dist * Math.sin(el), look.z + dist * Math.cos(az) * Math.cos(el)); cam.lookAt(look); }
  const el0 = renderer.domElement; let down = null, moved = 0;
  el0.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; moved = 0; el0.setPointerCapture(e.pointerId); });
  el0.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; moved += Math.abs(dx) + Math.abs(dy); down = { x: e.clientX, y: e.clientY }; az = Math.max(-1.2, Math.min(1.2, az - dx * 0.006)); el = Math.max(0.15, Math.min(1.2, el + dy * 0.005)); });
  el0.addEventListener('pointerup', e => { if (moved < 6) { const r = el0.getBoundingClientRect(); const ndc = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); const rc = new THREE.Raycaster(); rc.setFromCamera(ndc, cam); const hit = rc.intersectObjects(AG.map(a => a.g), true).find(h => h.object.userData.agent); if (hit) pick(byId(hit.object.userData.agent)); } down = null; });
  el0.addEventListener('wheel', e => { e.preventDefault(); dist = Math.max(10, Math.min(30, dist + e.deltaY * 0.02)); }, { passive: false });
  function resize() { renderer.setSize(W(), H()); cam.aspect = W() / H(); cam.updateProjectionMatrix(); }
  window.addEventListener('resize', resize); resize();
  // wander
  const wander = 0;
  const timers = [];
  function give(id, task) {
    const a = byId(id); if (!a || sec.busy) return;
    say(sec, 'Task for ' + a.name + ': ' + task); sec.busy = true; sec.sitting = false; sec.sitOnArrive = false;
    sec.tgt.set(a.seat.x + 0.2, 0, a.seat.z + 1.3);
    timers.push(setTimeout(() => { a.st = 'Working: ' + task; say(a, 'On it!'); sec.tgt.copy(sec.seat); sec.sitOnArrive = true; if (selected === a) ui.select(a); }, 4500));
    timers.push(setTimeout(() => { a.st = 'Idle'; say(a, 'Done!'); if (selected === a) ui.select(a); }, 13000));
  }
  // loop
  const clock = new THREE.Clock(); let raf; const v = new THREE.Vector3();
  function frame() {
    raf = requestAnimationFrame(frame); const dt = Math.min(0.05, clock.getDelta()), t = clock.elapsedTime, now = performance.now();
    AG.forEach(a => {
      const d = a.tgt.clone().sub(a.pos); d.y = 0; const len = d.length(); const moving = len > 0.05;
      if (moving) { d.normalize(); a.pos.addScaledVector(d, Math.min(len, 2.2 * dt)); a.face = Math.atan2(d.x, d.z); }
      else if (a.sitOnArrive) { a.sitting = true; a.sitOnArrive = false; a.busy = false; }
      const want = a.sitting ? YAW + Math.sin(t * 0.6 + a.desk[0]) * 0.18 : a.face;
      let diff = want - a.g.rotation.y; diff = Math.atan2(Math.sin(diff), Math.cos(diff)); a.g.rotation.y += diff * Math.min(1, dt * 6);
      a.y += ((a.sitting ? 0.5 : 0) - a.y) * Math.min(1, dt * 7);
      a.g.position.set(a.pos.x, a.y, a.pos.z);
      const b = a.g.userData.body; const ph = t * (moving ? 10 : 2) + a.desk[0];
      b.position.y = moving ? Math.abs(Math.sin(ph)) * 0.12 : (a.st !== 'Idle' ? Math.abs(Math.sin(t * 9)) * 0.035 : Math.sin(t * 1.5 + a.desk[1]) * 0.012);
      b.scale.set(1 + Math.sin(ph) * 0.02, 1 - Math.sin(ph) * 0.03, 1 + Math.sin(ph) * 0.02);
      v.copy(a.pos); v.y = a.y + a.g.userData.top - 0.3; const p = v.clone().project(cam); const sx = (p.x * 0.5 + 0.5) * W(), sy = (-p.y * 0.5 + 0.5) * H();
      a.label.style.transform = `translate(-50%,0) translate(${sx}px,${sy - 8 + 0}px)`; a.label.classList.toggle('sel', selected === a);
      a.bubble.style.transform = `translate(-50%,-100%) translate(${sx}px,${sy - 22}px)`; a.bubble.style.display = now < a.talkUntil ? 'block' : 'none';
    });
    updCam(); renderer.render(scene, cam);
  }
  frame();
  return { give, dispose() { cancelAnimationFrame(raf); timers.forEach(clearTimeout); window.removeEventListener('resize', resize); renderer.dispose(); host.innerHTML = ''; }, pick: id => pick(byId(id)), agents: AG };
}
