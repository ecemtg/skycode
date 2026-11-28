/* SKYCODE açılış gösterisi: göz → nebula → Samanyolu → Güneş ve gezegenler → burçlar → göz.
   Taslaktaki (acilis-gosterisi/index.html) motorun React'e taşınmış hâli. Bileşen: components/show/Show.tsx */
import * as THREE from 'three';
import { SIGNS, I18N, PTXT } from '@/lib/content';

export function startShow(root, lang){
let alive = true, raf = 0;
const winL = [];
const onWin = (ev, fn, opt) => { addEventListener(ev, fn, opt); winL.push([ev, fn, opt]); };
const $ = s => root.querySelector(s);
const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}

/* Dil: metinler lib/content.js'ten gelir; dil sayfanın adresine göre belirlenir */
let LANG = lang;
const tr = k => I18N[LANG][k];

/* ===================== Zaman çizelgesi =====================
   Kaydırma/oynatma değeri u (0–1). Giriş ve final bölümleri önceki sürümle birebir aynı; araya 10 gökcismi girdi.
   u 0–.20  göz + irise dalış + nebula (eski t 0–.30)
   u .20–A  Samanyolu'ndan Güneş'e (eski t .30–.40)
   u A–B    Güneş + 9 gezegen, her birinde yönettiği burçlar (gp 0–1)
   u B–1    burçlar birleşir, göz geri gelir, son göz kırpma (eski t .72–1) */
const U_INTRO = .20, PRE_S = 6.4, PL_S = 58, END_S = 18, TOT_S = PRE_S + PL_S + END_S;
const UA = U_INTRO + (1 - U_INTRO) * PRE_S / TOT_S, UB = UA + (1 - U_INTRO) * PL_S / TOT_S;
const T = { introEnd: U_INTRO };
const RATE = (1 - U_INTRO) / TOT_S;
const INTRO_MS = 16000;
function tOld(u){
  if (u < U_INTRO) return u * 1.5;
  if (u < UA) return .30 + (u - U_INTRO) / (UA - U_INTRO) * .10;
  if (u < UB) return .40 + (u - UA) / (UB - UA) * .32;
  return .72 + (u - UB) / (1 - UB) * .28;
}
function oldRate(u){
  if (u < U_INTRO) return 1.5;
  if (u < UA) return .10 / (UA - U_INTRO);
  if (u < UB) return .32 / (UB - UA);
  return .28 / (1 - UB);
}
const uFromOld = o => o <= .30 ? o / 1.5 : o <= .40 ? U_INTRO + (o - .30) / .10 * (UA - U_INTRO) : o <= .72 ? UA + (o - .40) / .32 * (UB - UA) : UB + (o - .72) / .28 * (1 - UB);
const uFromGp = g => UA + g * (UB - UA);

const EYE = { src: '/img/eye.mp4', w: 1600, h: 900, iris: 197, pupil: 66, introStart: .45, introVT: 3.6, finalVT: 4.3, blinkStart: 4.55, blinkVT: 5.6, dive: [-.58, .26] };

const stage = $('#stage'), fxC = $('#fx'), spaceC = $('#space');
const fx = fxC.getContext('2d');
// canvas'taki burç adları sayfanın yazı tipiyle (CSS değişkeninden okunur)
const BODY_FONT = getComputedStyle(root).getPropertyValue('--body').trim() || 'system-ui, sans-serif';
let W = 1, H = 1, DPR = 1, TRACK = [];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ===================== Gökcisimleri ===================== */
// Burç yöneticilikleri ders dokümanlarına göre (klasik + modern): Kova = Satürn/Uranüs, Balık = Jüpiter/Neptün, Akrep = Mars/Plüton
// s: +1 gezegen solda / kutu sağda, -1 gezegen sağda / kutu solda
const BODIES = [
  { k: 'sun',     sym: '☉', r: 9,   signs: [4],     s: -1 },
  { k: 'mercury', sym: '☿', r: 1.4, signs: [2, 5],  s: 1,  p: [11, 1, -45],    tex: '2k_mercury.jpg', spin: .05 },
  { k: 'venus',   sym: '♀', r: 3,   signs: [1, 6],  s: -1, p: [-11, 0, -85],   tex: '2k_venus_atmosphere.jpg', spin: .03 },
  { k: 'moon',    sym: '☽', r: 1.6, signs: [3],     s: 1,  p: [11, 1.5, -122], tex: '2k_moon.jpg', ry: -Math.PI / 2, spin: .015, tilt: .03 },
  { k: 'mars',    sym: '♂', r: 2.2, signs: [0, 7],  s: -1, p: [-11, -1, -160], tex: '2k_mars.jpg', tilt: .44, spin: .06 },
  { k: 'jupiter', sym: '♃', r: 7,   signs: [8, 11], s: 1,  p: [12, 1, -215],   tex: '2k_jupiter.jpg', tilt: .05, spin: .09 },
  { k: 'saturn',  sym: '♄', r: 5.5, reach: 13, signs: [9, 10], s: -1, p: [-12, -2, -285], tex: '2k_saturn.jpg', tilt: .47, spin: .05, lift: 1.75 },
  { k: 'uranus',  sym: '♅', r: 4,   signs: [10],    s: 1,  p: [12, 1.5, -350], tex: '2k_uranus.jpg', tilt: 1.71, spin: .05 },
  { k: 'neptune', sym: '♆', r: 3.9, signs: [11],    s: -1, p: [-12, -1, -405], tex: '2k_neptune.jpg', tilt: .49, spin: .05 },
  { k: 'pluto',   sym: '♇', r: 1.2, signs: [7],     s: 1,  p: [11, .5, -455],  tex: '2k_pluto.jpg', ry: -Math.PI / 2 - .25, tilt: .3, spin: .01 }
];
const NB = BODIES.length, SEG = 1 / (NB - 1 + .6 + .4);   // her gökcismine düşen pay (gp)
BODIES.forEach((b, i) => {
  b.arr = i * SEG;                                   // kameranın vardığı an
  b.hold = i === NB - 1 ? 1 : b.arr + .6 * SEG;       // bekleme sonu
  b.win = [b.arr - .25 * SEG, i === NB - 1 ? 1 : b.arr + .75 * SEG];
  b.reach = b.reach || b.r;
  b.liftK = b.lift || (i === 0 ? 1.35 : 1.45);
});

/* ===================== Yükleme ===================== */
const vid = document.createElement('video');
vid.muted = true; vid.playsInline = true; vid.preload = 'auto'; vid.setAttribute('muted', ''); vid.setAttribute('playsinline', '');
const loadVideo = () => fetch(EYE.src).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => new Promise((res, rej) => {
  vid.onloadeddata = () => res(); vid.onerror = rej; vid.src = URL.createObjectURL(b); vid.load();
}));
const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
const texLoader = new THREE.TextureLoader();
const loadTex = (src, srgb = true) => new Promise((res, rej) => texLoader.load(src, t => { if (srgb) t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; res(t); }, undefined, rej));

/* ===================== THREE: uzay ===================== */
const renderer = new THREE.WebGLRenderer({ canvas: spaceC, antialias: true });
renderer.outputEncoding = THREE.sRGBEncoding;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);
const camera = new THREE.PerspectiveCamera(50, 1, .1, 5000);
const big = renderer.capabilities.maxTextureSize >= 8192;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const SUN = new THREE.Vector3(0, 0, 0);
let sky, sunMesh, frontNeb, sunGlows = [], nebulae = [];
const FRONT_Z = 430, FRONT_ZOOM = 1.85;
// öndeki nebula düzlemini, 2B fotoğrafın devraldığı anki kadrajla eşleştir
function fitFront(){
  if (!frontNeb) return;
  const d = 468 - FRONT_Z, visH = 2 * d * Math.tan(camera.fov * Math.PI / 360), visW = visH * camera.aspect;
  const asp = frontNeb.geometry.parameters.height, w = Math.max(visW, visH / asp) * FRONT_ZOOM;
  frontNeb.scale.set(w, w, 1); frontNeb.position.y = (.62 - .5) * w * asp;
}

function canvasTex(draw, size = 256){ const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size); return new THREE.CanvasTexture(c); }
const radial = stops => canvasTex((x, s) => { const g = x.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2); stops.forEach(([o, c]) => g.addColorStop(o, c)); x.fillStyle = g; x.fillRect(0,0,s,s); });

function buildScene(tx){
  sky = new THREE.Mesh(new THREE.SphereGeometry(2000, 64, 32), new THREE.MeshBasicMaterial({ map: tx.milky, side: THREE.BackSide, color: 0xffffff, depthWrite: false }));
  sky.rotation.set(.35, 0, .55); scene.add(sky);

  // Gerçekçi yıldızlar: küçük, keskin, sıcaklık renkleri
  const r = mulberry32(42), N = 11000, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  const temps = [[.62,.72,1],[.8,.86,1],[1,1,1],[1,.95,.85],[1,.84,.66],[1,.72,.52]];
  for (let i = 0; i < N; i++) {
    const a = r() * TAU, rad = 3 + Math.pow(r(), .6) * 90, z = 50 + r() * 430;
    pos[i*3] = Math.cos(a) * rad * 1.3; pos[i*3+1] = Math.sin(a) * rad * .8; pos[i*3+2] = z;
    const c = temps[(Math.pow(r(), 1.4) * temps.length) | 0], b = .35 + Math.pow(r(), 2) * .65;
    col[i*3] = c[0] * b; col[i*3+1] = c[1] * b; col[i*3+2] = c[2] * b;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 1.8, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false })));
  // birkaç parlak yıldız: teleskop ışık çizgileri
  const spike = canvasTex((x, s) => {
    const c = s / 2, g = x.createRadialGradient(c, c, 0, c, c, s * .1); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, s, s);
    [0, Math.PI / 2].forEach(a => { const l = x.createLinearGradient(c - s / 2, c, c + s / 2, c); l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(.5, 'rgba(255,255,255,.9)'); l.addColorStop(1, 'rgba(255,255,255,0)'); x.save(); x.translate(c, c); x.rotate(a); x.translate(-c, -c); x.fillStyle = l; x.fillRect(0, c - 1, s, 2); x.restore(); });
  });
  for (let i = 0; i < 26; i++) {
    const a = r() * TAU, rad = 15 + r() * 80;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: spike, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, color: new THREE.Color().setRGB(...temps[(r() * 4) | 0]), opacity: .7 }));
    const k = 3 + r() * 5; sp.scale.set(k, k, 1); sp.position.set(Math.cos(a) * rad * 1.3, Math.sin(a) * rad * .8, 60 + r() * 400); scene.add(sp);
  }
  // Gerçek nebula fotoğrafları (Webb, Hubble): yumuşak kenarlı, katman katman
  const soft = radial([[0, '#fff'], [.55, '#fff'], [1, '#000']]);
  frontNeb = new THREE.Mesh(new THREE.PlaneGeometry(1, tx.cliffs.image.height / tx.cliffs.image.width), new THREE.MeshBasicMaterial({ map: tx.cliffs, transparent: true, opacity: 1, depthWrite: false }));
  frontNeb.position.set(0, 0, FRONT_Z); scene.add(frontNeb); fitFront();
  [[tx.webbPillars, 200, [80, 30, 360], .55, .2], [tx.cliffs, 300, [-90, -60, 300], .4, .1], [tx.hubblePillars, 170, [-60, 40, 240], .5, -.25], [tx.webbPillars, 140, [70, -40, 190], .35, -.4], [tx.cliffs, 260, [55, -50, 140], .35, Math.PI]].forEach(([map, w, p, o, rot]) => {
    const asp = map.image.height / map.image.width;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * asp), new THREE.MeshBasicMaterial({ map, alphaMap: soft, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    m.position.set(...p); m.rotation.z = rot; m.userData.base = o; scene.add(m); nebulae.push(m);
  });

  const sun = new THREE.Mesh(new THREE.SphereGeometry(9, 64, 48), new THREE.MeshBasicMaterial({ map: tx.sun, color: 0xfff0d8 }));
  sun.position.copy(SUN); scene.add(sun); sunMesh = sun;
  [[70, .55, [[0, 'rgba(255,236,200,.9)'], [.22, 'rgba(255,180,90,.35)'], [1, 'rgba(0,0,0,0)']]], [190, .22, [[0, 'rgba(255,210,150,.5)'], [.22, 'rgba(255,140,60,.12)'], [1, 'rgba(0,0,0,0)']]]].forEach(([s, o, st]) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: radial(st), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: o }));
    sp.scale.set(s, s, 1); sp.position.copy(SUN); sp.userData.base = o; scene.add(sp); sunGlows.push(sp);
  });
  const light = new THREE.PointLight(0xffffff, 2.1); light.position.copy(SUN); scene.add(light);
  scene.add(new THREE.AmbientLight(0xffffff, .035));

  // Gezegenler: gerçek dokulu küreler; eksen eğikliği için grup, kendi ekseninde dönüş için içteki küre
  BODIES[0].obj = sunMesh;
  BODIES.forEach((b, i) => {
    if (!i) return;
    const grp = new THREE.Group(); grp.position.set(...b.p); grp.rotation.z = b.tilt || 0; scene.add(grp);
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(b.r, 96, 64), new THREE.MeshStandardMaterial({ map: tx[b.k], roughness: 1, metalness: 0, transparent: true }));
    mesh.rotation.y = b.ry || 0; grp.add(mesh);
    b.mats = [mesh.material];
    if (b.k === 'saturn') {
      mesh.scale.y = .9;
      const ri = 6.6, ro = 13, rg = new THREE.RingGeometry(ri, ro, 256, 1);
      const rp = rg.attributes.position, uv = rg.attributes.uv, v = new THREE.Vector3();
      for (let j = 0; j < rp.count; j++) { v.fromBufferAttribute(rp, j); uv.setXY(j, (v.length() - ri) / (ro - ri), .5); }
      const ring = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ map: tx.ring, transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 1 }));
      ring.rotation.x = -Math.PI / 2 + .28; grp.add(ring);
      b.mats.push(ring.material);
    }
    b.obj = grp; b.mesh = mesh;
  });
}

/* ===================== Kamera ===================== */
// Giriş (eski t): gözden Samanyolu'na, oradan Güneş'e
const PRE_KEYS = [
  { t: 0,    p: V3(0, 0, 470),     l: V3(0, 0, 0) },
  { t: .20,  p: V3(0, 0, 468),     l: V3(0, 0, 0) },
  { t: .215, p: V3(0, 0, 468),     l: V3(0, 0, 0) },
  { t: .40,  p: V3(-6, 3, 62),     l: V3(4, 0, -20),    c: V3(10, 6, 260) }
];
// Gezegenler (gp): her gezegene yandan yaklaşılır, kutu karşı tarafta kalır; geçişler gezegenlerin yanından kavis çizer
// Dar (dikey) ekranda kamera gezegeni yandan değil önden, biraz uzaktan ve yukarıdan görür:
// gezegen ortada ve küçük durur, alttaki açıklama kutusunun üstünde kalır. Ekran daralıp genişleyince anahtarlar yeniden kurulur.
const PL_KEYS = [], END_KEYS = [];
let keysNarrow = null;
function buildKeys(narrow){
  if (narrow === keysNarrow) return; keysNarrow = narrow;
  const kx = narrow ? .06 : 1, kz = narrow ? 1.8 : 1, ly = narrow ? -.62 : -.03;
  PL_KEYS.length = 0; END_KEYS.length = 0;
  // Güneş: giriş kamerasının bittiği yer (PRE_KEYS'in sonu) ile aynı olmalı, yoksa kamera zıplar
  const sp = narrow ? V3(0, 3, 74) : V3(-6, 3, 62), sl = narrow ? V3(0, -15, -20) : V3(4, 0, -20);
  PRE_KEYS[3].p.copy(sp); PRE_KEYS[3].l.copy(sl);
  PL_KEYS.push({ t: 0, p: sp.clone(), l: sl.clone() },
    { t: BODIES[0].hold, p: narrow ? V3(0, 3.1, 69) : V3(-6.4, 3.1, 57), l: narrow ? V3(0, -15, -22) : V3(4, 0, -22) });
  BODIES.forEach((b, i) => {
    if (!i) return;
    const P = V3(...b.p), D = Math.max(4.7 * b.r, 3 * b.reach), s = b.s; b.D = D;
    const p = P.clone().add(V3(s * .39 * D * kx, .085 * D, .92 * D * kz)), l = P.clone().add(V3(s * .28 * D * kx, ly * D, -2.8 * D));
    const prev = BODIES[i - 1], h = PL_KEYS[PL_KEYS.length - 1].p;
    const c = i === 1 ? V3(-30, 12, -4) : V3(prev.p[0] + prev.s * (3.2 * prev.reach + 6), prev.p[1] + prev.reach * 1.3 + 4, (h.z + p.z) / 2);
    PL_KEYS.push(b.arrKey = { t: b.arr, p, l, c });
    PL_KEYS.push({ t: b.hold, p: p.clone().add(V3(-s * .02 * D * kx, .015 * D, -.2 * D)), l: l.clone().add(V3(0, 0, -.14 * D)) });
  });
  BODIES[0].arrKey = PL_KEYS[0];
  // Final (eski t): son gezegenden derin uzaya
  const lastHold = PL_KEYS[PL_KEYS.length - 1];
  END_KEYS.push(
    { t: .72, p: lastHold.p.clone(), l: lastHold.l.clone() },
    { t: .80, p: lastHold.p.clone().add(V3(5, 7, -77)), l: lastHold.p.clone().add(V3(5, 3, -249)), c: lastHold.p.clone().add(V3(5, 2, -24)) },
    { t: 1,   p: lastHold.p.clone().add(V3(6, 8, -109)), l: lastHold.p.clone().add(V3(6, 4, -279)) });
}
buildKeys(matchMedia('(max-width:860px)').matches);
const tmpA = new THREE.Vector3();
function applyKeys(keys, t, special){
  let i = 0; while (i < keys.length - 2 && t > keys[i + 1].t) i++;
  const a = keys[i], b = keys[i + 1], raw = clamp((t - a.t) / (b.t - a.t));
  const f = (special && i === 2) ? raw * raw * (3 - 2 * raw) * .5 + raw * .5 : easeIO(raw);
  if (b.c) { const u = 1 - f; camera.position.set(0, 0, 0).addScaledVector(a.p, u * u).addScaledVector(b.c, 2 * u * f).addScaledVector(b.p, f * f); }
  else camera.position.lerpVectors(a.p, b.p, f);
  tmpA.lerpVectors(a.l, b.l, f); camera.lookAt(tmpA);
}
function poseAt(u, t){
  if (u < UA) applyKeys(PRE_KEYS, t, true);
  else if (u < UB) applyKeys(PL_KEYS, (u - UA) / (UB - UA), false);
  else applyKeys(END_KEYS, t, false);
  if (sky) sky.position.copy(camera.position);
  // Güneş yolculuğun sonunda belirir; nebulalar yaklaşınca yumuşakça kaybolur
  const sunA = ss(.355, .41, t); sunGlows.forEach(s => s.material.opacity = s.userData.base * sunA);
  if (frontNeb) { const d = FRONT_Z - camera.position.z; frontNeb.material.opacity = ss(-4, -20, d) * ss(.19, .205, t); }
  nebulae.forEach(n => { const d = n.position.z - camera.position.z; n.material.opacity = n.userData.base * ss(-35, -110, d) * ss(-520, -380, d) || n.userData.base * ss(-35, -110, d); });
}

/* ===================== Göz (video) ===================== */
function pupilAt(vt){
  if (!TRACK.length) return [EYE.w * .44, EYE.h * .4];
  const i = clamp(Math.round(vt * 30), 0, TRACK.length - 1); return [TRACK[i][1], TRACK[i][2]];
}
function eyeBase(){ return Math.max(W / EYE.w, H / EYE.h); }
function framedPupil(vt){
  const s0 = eyeBase(), [px, py] = pupilAt(vt);
  return [W / 2 + (px - EYE.w / 2) * s0, H / 2 + (py - EYE.h / 2) * s0];
}
function drawVideoAt(px, py, ax, ay, s){ fx.drawImage(vid, ax - px * s, ay - py * s, EYE.w * s, EYE.h * s); }
function edgeDark(cx, cy, amount){
  if (amount <= 0) return;
  const m = Math.max(W, H), g = fx.createRadialGradient(cx, cy, m * .28, cx, cy, m * .72);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${amount})`);
  fx.fillStyle = g; fx.fillRect(0, 0, W, H);
}
function videoTimeFor(t){
  if (t < .10) return lerp(EYE.introStart, EYE.introVT, t / .10);
  if (t < .5) return EYE.introVT;
  if (t < .95) return EYE.finalVT;
  return lerp(EYE.blinkStart, EYE.blinkVT, clamp((t - .95) / .04));
}
let autoSpeed = 0;
function syncVideo(t){
  const target = Math.min(videoTimeFor(t), (vid.duration || 7) - .05);
  const moving = auto && (t < .10 || (t > .95 && t < .99));
  if (moving) {
    const dvdt = t < .10 ? (EYE.introVT - EYE.introStart) / .10 : (EYE.blinkVT - EYE.blinkStart) / .04;
    vid.playbackRate = clamp(dvdt * autoSpeed, .25, 2);
    if (vid.paused) vid.play().catch(() => {});
    if (Math.abs(vid.currentTime - target) > .3) vid.currentTime = target;
  } else {
    if (!vid.paused) vid.pause();
    if (!vid.seeking && Math.abs(vid.currentTime - target) > .03) vid.currentTime = target;
  }
}
// İrisin dokusuna dalış: göz bebeğine değil, irisin liflerine yaklaşılır
function drawIrisDive(t){
  const s0 = eyeBase(), diag = Math.hypot(W, H);
  const vt = videoTimeFor(t), [px, py] = pupilAt(vt);
  const tx = px + EYE.iris * EYE.dive[0], ty = py + EYE.iris * EYE.dive[1];
  const z = ss(.10, .20, t);
  const K = diag * 1.1 / ((EYE.iris - EYE.pupil) * s0);
  const s = s0 * Math.exp(Math.log(K) * Math.pow(z, 1.7));
  const x0 = W / 2 + (tx - EYE.w / 2) * s0, y0 = H / 2 + (ty - EYE.h / 2) * s0;
  const k = easeIO(clamp(z * 1.3));
  // görüntü çerçeveyi hep tamamen doldursun: kenarlarda boşluk kalmasın
  const ax = clamp(lerp(x0, W / 2, k), W - (EYE.w - tx) * s, tx * s), ay = clamp(lerp(y0, H / 2, k), H - (EYE.h - ty) * s, ty * s);
  drawVideoAt(tx, ty, ax, ay, s);
  edgeDark(ax, ay, .75 * (1 - z));
}
// İristen nebulaya: Webb'in Kozmik Kayalıklar fotoğrafı aynı hızla büyüyerek devralır, sonra 3B uzaya açılır
function drawCliffs(t){
  const a = ss(.155, .19, t) * (1 - ss(.2, .215, t)); if (a <= 0) return;
  const img = IMG.cliffs, z = ss(.155, .205, t);
  const s = Math.max(W / img.width, H / img.height) * lerp(1.15, FRONT_ZOOM, z);
  fx.globalAlpha = a; fx.drawImage(img, W / 2 - img.width * .5 * s, H / 2 - img.height * .62 * s, img.width * s, img.height * s); fx.globalAlpha = 1;
}

/* ===================== Burçlar ===================== */
const ZOD = [
  ['♈',[[-1,.3],[-.2,0],[.4,-.2],[.8,-.05]],[[0,1],[1,2],[2,3]]],
  ['♉',[[-.9,.6],[-.3,.15],[0,0],[.3,.2],[.9,.7],[.2,-.3],[.8,-.6]],[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6]]],
  ['♊',[[-.5,-.9],[-.4,-.2],[-.5,.5],[-.7,.9],[.4,-.9],[.4,-.1],[.5,.5],[.3,.9]],[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[1,5]]],
  ['♋',[[0,-.1],[-.5,.6],[.5,.7],[.1,-.9]],[[0,1],[0,2],[0,3]]],
  ['♌',[[.8,-.5],[.5,-.8],[.2,-.6],[.3,-.2],[-.1,0],[-.8,.2],[-.6,.6],[.2,.4]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,3]]],
  ['♍',[[-.9,-.3],[-.4,-.1],[0,0],[.3,.4],[.8,.6],[.2,-.6],[.6,-.8]],[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6]]],
  ['♎',[[0,-.8],[-.6,-.1],[.6,-.2],[-.5,.6],[.5,.5]],[[0,1],[0,2],[1,2],[1,3],[2,4]]],
  ['♏',[[-.9,-.6],[-.6,-.3],[-.3,-.1],[0,.1],[.2,.4],[.5,.6],[.8,.5],[.9,.2]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]]],
  ['♐',[[-.6,.2],[-.2,.4],[.2,.3],[.2,-.1],[-.2,-.2],[.6,-.5]],[[0,1],[1,2],[2,3],[3,4],[4,0],[3,5]]],
  ['♑',[[-.9,-.4],[-.3,.2],[.4,.5],[.9,.1],[.2,-.2]],[[0,1],[1,2],[2,3],[3,4],[4,0]]],
  ['♒',[[-.9,-.5],[-.4,-.3],[0,-.4],[.3,0],[.1,.5],[.6,.7],[.9,.2]],[[0,1],[1,2],[2,3],[3,4],[3,6],[4,5]]],
  ['♓',[[-.9,-.7],[-.6,-.2],[-.3,.3],[0,.7],[.4,.4],[.8,.3],[.9,.6],[.6,.7]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,5]]]
];
const rr = mulberry32(8);
const SPARK = Array.from({ length: 22 }, () => ({ a: rr() * TAU, d: .6 + rr() * .6, s: .6 + rr() * 1.2 }));

// Tek bir takımyıldızı: patlama, yıldızlar, çizgiler. life eski-t birimiyle (0,01 ≈ patlama süresi)
function drawSign(i, x, y, sc, life, fade, idle, time){
  const [, pts, edges] = ZOD[i];
  const bp = clamp(life / .01);
  if (bp < 1) {
    fx.globalCompositeOperation = 'lighter';
    const fr = sc * (.4 + bp * 2.6), fa = (1 - bp) * fade;
    const g = fx.createRadialGradient(x, y, 0, x, y, fr);
    g.addColorStop(0, `rgba(255,245,220,${.9 * fa})`); g.addColorStop(.3, `rgba(255,210,150,${.4 * fa})`); g.addColorStop(1, 'rgba(255,200,140,0)');
    fx.fillStyle = g; fx.fillRect(x - fr, y - fr, fr * 2, fr * 2);
    for (const p of SPARK) {
      const d = sc * p.d * (.3 + bp * 2.4), px = x + Math.cos(p.a) * d, py = y + Math.sin(p.a) * d;
      fx.fillStyle = `rgba(255,236,200,${fa})`; fx.beginPath(); fx.arc(px, py, p.s * (1 - bp * .5), 0, TAU); fx.fill();
    }
    fx.globalCompositeOperation = 'source-over';
  }
  const starP = clamp((life - .002) / .008), lineP = clamp((life - .005) / .01);
  if (lineP > 0) {
    fx.strokeStyle = `rgba(217,183,122,${.6 * lineP * idle * fade})`; fx.lineWidth = .9; fx.beginPath();
    edges.forEach(([u, v], k) => {
      const e = clamp(lineP * edges.length - k); if (e <= 0) return;
      const ax = x + pts[u][0] * sc, ay = y + pts[u][1] * sc;
      fx.moveTo(ax, ay); fx.lineTo(lerp(ax, x + pts[v][0] * sc, e), lerp(ay, y + pts[v][1] * sc, e));
    });
    fx.stroke();
  }
  fx.globalCompositeOperation = 'lighter';
  pts.forEach(([qx, qy], k) => {
    const a = clamp(starP * pts.length - k) * idle * fade; if (a <= 0) return;
    const tw = .8 + .2 * Math.sin(time * 3 + i * 2 + k), px = x + qx * sc, py = y + qy * sc, rad = Math.max(3, Math.min(6.5, sc * .14));
    const g = fx.createRadialGradient(px, py, 0, px, py, rad);
    g.addColorStop(0, `rgba(255,250,235,${a * tw})`); g.addColorStop(.35, `rgba(255,230,190,${.35 * a})`); g.addColorStop(1, 'rgba(255,230,190,0)');
    fx.fillStyle = g; fx.fillRect(px - rad, py - rad, rad * 2, rad * 2);
  });
  fx.globalCompositeOperation = 'source-over';
}
function drawSignLabel(i, x, y, size, a){
  if (a <= 0) return;
  fx.font = `400 ${Math.round(size)}px ${BODY_FONT}`;
  fx.fillStyle = `rgba(232,230,242,${.88 * a})`;
  fx.fillText(`${ZOD[i][0]}︎ ${SIGNS[LANG][i]}`, x, y);
}

// Gezegen sahnesi: yönettiği burçlar gezegenin yanında, gezegenden küçük, kutuya ve gezegene binmeden
const tmp = new THREE.Vector3(), upV = new THREE.Vector3();
function toScreen(v){ tmp.copy(v).project(camera); return [(tmp.x + 1) / 2 * W, (1 - tmp.y) / 2 * H, tmp.z]; }
// Gezegenin ekrandaki yeri ve burçlar için sol/sağ boşluklar
function regionFor(b){
  const [cx, cy, cz] = toScreen(b.obj.position);
  upV.set(0, 1, 0).applyQuaternion(camera.quaternion).multiplyScalar(b.r).add(b.obj.position);
  const [ux, uy] = toScreen(upV), rp = Math.hypot(ux - cx, uy - cy), reachP = rp * b.reach / b.r;
  const pe = els.panels[b.k], narrow = narrowMQ.matches;
  const pL = pe.offsetLeft, pR = pe.offsetLeft + pe.offsetWidth, pT = pe.offsetTop;
  const top = H * .1, bot = narrow ? pT - 14 : H * .9;
  let lx0 = 16, lx1 = cx - reachP * 1.06, rx0 = cx + reachP * 1.06, rx1 = W - 16;
  if (!narrow) { if (b.s === -1) lx0 = Math.max(lx0, pR + 14); else rx1 = Math.min(rx1, pL - 14); }
  return { cx, cy, cz, rp, top, bot, lx0, lx1, rx0, rx1 };
}
// Burçların tarafı her gezegen için bir kez, kameranın vardığı kadraja göre seçilir; sonra değişmez (sağa sola atlamaz)
function chooseSides(){
  if (!ready) return;
  BODIES.forEach(b => {
    camera.position.copy(b.arrKey.p); camera.lookAt(b.arrKey.l); camera.updateMatrixWorld();
    const g = regionFor(b); b.useR = (g.rx1 - g.rx0) >= (g.lx1 - g.lx0);
  });
}
function drawPlanetSigns(b, gp, alpha, time){
  const startGp = b.arr + .02 * SEG; if (gp < startGp || alpha <= 0) return;
  const m = Math.min(W, H), n = b.signs.length;
  const { cz, rp, top, bot, lx0, lx1, rx0, rx1 } = regionFor(b); if (cz > 1) return;
  const useR = b.useR, x0 = useR ? rx0 : lx0, x1 = useR ? rx1 : lx1;
  const w = Math.max(0, x1 - x0), cellH = Math.max(40, bot - top) / n;
  let sc = Math.min(rp * .55, w / 2.5, cellH / 3.6, m * .12); sc = Math.max(sc, m * .035);
  const x = w > 0 ? (x0 + x1) / 2 : (useR ? rx0 + sc * 1.2 : lx1 - sc * 1.2);
  fx.save(); fx.textAlign = 'center'; fx.textBaseline = 'middle';
  b.signs.forEach((si, j) => {
    const life = (gp - startGp - j * .14 * SEG) * .9; if (life <= 0) return;   // eski sürümle aynı patlama hızı
    const y = top + (j + .5) * cellH - sc * .3;
    drawSign(si, x, y, sc, life, alpha, 1, time);
    drawSignLabel(si, x, y + sc * 1.35, Math.max(13, Math.min(16, m * .02)), clamp((life - .008) / .008) * alpha);
  });
  fx.restore();
}

// Final: 12 burç sağda solda yeniden patlar, sonra daire olup gözün irisine küçülür
const SPOT = [[.12,.17],[.86,.83],[.28,.86],[.74,.15],[.42,.12],[.58,.88],[.08,.84],[.92,.17],[.3,.14],[.7,.86],[.56,.13],[.44,.87]];
const BURST0 = .725, BURSTGAP = .0028;
function drawZodiac(t, time){
  const m = Math.min(W, H), Rg = m * .28;
  const gth = easeIO(ss(.76, .82, t));
  const rev = easeIO(ss(.835, .93, t));          // göz geri gelirken
  let cx = W / 2, cy = H / 2, R = Rg;
  if (t >= .83) {
    const s0 = eyeBase(), sBig = Rg / EYE.iris, s = sBig * Math.pow(s0 / sBig, rev);
    const [fx0, fy0] = framedPupil(EYE.finalVT);
    cx = lerp(W / 2, fx0, rev); cy = lerp(H / 2, fy0, rev); R = EYE.iris * s;
  }
  fx.save(); fx.textAlign = 'center'; fx.textBaseline = 'middle';
  if (gth > 0) {
    fx.strokeStyle = `rgba(217,183,122,${.8 * gth * (1 - rev)})`; fx.lineWidth = 1.3; fx.shadowColor = 'rgba(217,183,122,.8)'; fx.shadowBlur = 14;
    fx.beginPath(); fx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + gth * TAU); fx.stroke(); fx.shadowBlur = 0;
  }
  ZOD.forEach((z, i) => {
    const life = t - (BURST0 + i * BURSTGAP); if (life <= 0) return;
    const ang = -Math.PI / 2 + i * TAU / 12 + time * .02 * rev;
    const x = lerp(SPOT[i][0] * W, cx + Math.cos(ang) * R, gth), y = lerp(SPOT[i][1] * H, cy + Math.sin(ang) * R, gth);
    const sc = lerp(m * .06, R * .12, gth);
    const fade = 1 - rev * .45;
    const idle = gth > 0 ? 1 : lerp(1, .8, clamp((life - .02) / .02));
    drawSign(i, x, y, sc, life, fade, idle, time);
    const la = clamp((life - .008) / .008) * idle * (1 - rev);
    const lx = lerp(x, cx + Math.cos(ang) * R * 1.26, gth), ly = lerp(y + sc * 1.4, cy + Math.sin(ang) * R * 1.26, gth);
    drawSignLabel(i, lx, ly, lerp(Math.max(13, m * .02), Math.max(11, Math.min(13, R * .055)), gth), la);
  });
  fx.restore();
}
function drawFinalEye(t){
  const a = ss(.83, .865, t); if (a <= 0) return;
  const rev = easeIO(ss(.835, .93, t)), m = Math.min(W, H), Rg = m * .28;
  const s0 = eyeBase(), sBig = Rg / EYE.iris, s = sBig * Math.pow(s0 / sBig, rev);
  const [fx0, fy0] = framedPupil(EYE.finalVT);
  const ax = lerp(W / 2, fx0, rev), ay = lerp(H / 2, fy0, rev);
  const [px, py] = pupilAt(EYE.finalVT);
  fx.globalAlpha = a; drawVideoAt(px, py, ax, ay, s); fx.globalAlpha = 1;
}

/* ===================== Gezegen adları, kutular, bölüm noktaları ===================== */
const narrowMQ = matchMedia('(max-width:860px)');
const els = { names: {}, panels: {}, nav: [] };
const ui = $('#planetUI');
BODIES.forEach(b => {
  const n = document.createElement('div'); n.className = 'pname'; ui.appendChild(n); els.names[b.k] = n;
  const p = document.createElement('div'); p.className = 'panel'; p.dataset.side = b.s === 1 ? 'right' : 'left';
  p.innerHTML = '<p class="eyebrow"></p><h3></h3><p class="txt"></p><div class="keys"></div>';
  ui.appendChild(p); els.panels[b.k] = p;
});
// Gezegen şeridi (çerçevenin altında): tıklayınca kısa kararma, doğrudan o gezegen; sonra burçlar normal hızda patlar
const pnav = $('#pnav'), veil = $('#veil');
BODIES.forEach(b => {
  const d = document.createElement('button'); d.type = 'button';
  d.innerHTML = `<span class="sym" aria-hidden="true">${b.sym}&#xFE0E;</span><span class="nm"></span>`;
  d.addEventListener('click', () => jumpTo(b));
  pnav.appendChild(d); els.nav.push(d);
});
let jumpTimer = 0;
function jumpTo(b){
  stopAuto(false); interrupted = false; held = false; syncMusic();
  const land = uFromGp(b.arr), settle = uFromGp(Math.min(1, b.arr + .45 * SEG));
  veil.style.opacity = 1; clearTimeout(jumpTimer);
  jumpTimer = setTimeout(() => {
    tTarget = tDisp = land; introDone = true;
    playTo(settle);
    veil.style.opacity = 0;
  }, reduced ? 0 : 300);
}

function applyLang(l){
  LANG = l;
  BODIES.forEach(b => {
    const T2 = PTXT[l][b.k], names = b.signs.map(i => SIGNS[l][i]).join(tr('join'));
    els.names[b.k].innerHTML = `${T2.n}<small>${b.sym}&#xFE0E;</small>`;
    const p = els.panels[b.k];
    p.querySelector('.eyebrow').textContent = `${tr(b.signs.length > 1 ? 'rulesN' : 'rules1')} · ${names}`;
    p.querySelector('h3').textContent = T2.h; p.querySelector('.txt').textContent = T2.p; p.querySelector('.keys').textContent = T2.k;
  });
  els.nav.forEach((d, i) => { d.querySelector('.nm').textContent = PTXT[l][BODIES[i].k].n; });
  if (loadFailed) $('#loading').textContent = tr('loadErr');
  btnKey = ''; syncUI(); syncMute();
}

/* ===================== Kontrol: fare gösterinin üstündeyken tekerlek yukarı = ileri ===================== */
let tTarget = 0, tDisp = 0, auto = null, lastTarget = T.introEnd, interrupted = false, introDone = false, ready = false, loadFailed = false;
const playBtn = $('#play'), hint = $('#hint');
function durFor(from, target){
  const introPart = Math.max(0, Math.min(target, T.introEnd) - from);
  return introPart / T.introEnd * INTRO_MS + Math.max(0, target - Math.max(from, T.introEnd)) / RATE * 1000;
}
function playTo(target, dur){
  auto = { from: tTarget, target, start: performance.now(), fixed: dur !== undefined, dur: dur ?? Math.max(1200, durFor(tTarget, target)) };
  lastTarget = target; interrupted = false; syncUI();
}
function stopAuto(byUser){ if (!auto) return; auto = null; interrupted = byUser; syncUI(); }
// Tek düğme: oynarken Duraklat, yarıda durunca Devam et, başta ve sonda Oynat
let btnKey = '';
function syncUI(){
  const k = auto ? 'pause' : (tTarget > .005 && tTarget < .99 ? 'resume' : 'play');
  if (k !== btnKey) { btnKey = k; playBtn.classList.toggle('playing', !!auto); playBtn.setAttribute('aria-label', tr(k)); }
}
/* ===================== Müzik =====================
   Sayfa sessiz açılır (tarayıcılar sesli otomatik oynatmaya izin vermez). Ses düğmesiyle açılır, döngüde kesintisiz çalar.
   Gösteride kaydırma/geri sarma ve gezegen şeridi müziği etkilemez; müzik geri sarmaz.
   Durdurur: oynat/duraklat düğmesi, gösterinin ekrandan çıkması, Sagi'nin açılması, başka sekmeye geçmek, gösterinin bitmesi, başka sayfaya gitmek.
   held = kullanıcı oynat'a basana kadar beklet (duraklat, Sagi, sekme, gösteri sonu). Dosya ancak ses ilk açılınca yüklenir. */
const MUSIC_SRC = '/audio/gosteri.mp3', MUSIC_VOL = .4, FADE_MS = 1500;
const muteBtn = $('#mute'); let soundOn = false, held = false, music = null, vol = 0, fadeT = 0;
let scrollPaused = null, visible = true, sagiOpen = false;
function syncMute(){ muteBtn.setAttribute('aria-pressed', String(soundOn)); muteBtn.setAttribute('aria-label', tr(soundOn ? 'unmute' : 'mute')); }
function syncMusic(instant){
  const want = soundOn && !held && visible && !sagiOpen && !document.hidden;
  if (want && !music) { music = new Audio(MUSIC_SRC); music.loop = true; music.preload = 'auto'; music.volume = vol = 0; }
  if (!music) return;
  clearInterval(fadeT);
  const target = want ? MUSIC_VOL : 0;
  if (want && music.paused) music.play().catch(() => {});
  if (instant) { vol = target; music.volume = vol; if (!want) music.pause(); return; }
  // ses yavaşça açılır/kısılır (iPhone'da ses seviyesi değiştirilemez; orada sadece başlar/durur)
  const step = MUSIC_VOL / (FADE_MS / 50);
  fadeT = setInterval(() => {
    vol = target > vol ? Math.min(target, vol + step) : Math.max(target, vol - step);
    music.volume = vol;
    if (vol === target) { clearInterval(fadeT); if (!want) music.pause(); }
  }, 50);
}
muteBtn.addEventListener('click', () => {
  // ses açılırken gösteri oynamıyorsa (giriş bitip durmuş, duraklatılmış, Sagi/sekme sonrası ya da bitmiş) gösteri de kaldığı yerden başlar.
  // Gösteri bekletiliyorsa ses düğmesi sesi kapatmaz, ikisini birlikte başlatır.
  soundOn = held ? true : !soundOn; held = false;
  if (soundOn && !auto) { if (tTarget > .99) tTarget = tDisp = 0; playTo(1); }
  syncMute(); syncMusic();
});
// Sayfa aşağı kaydırılıp gösteri ekrandan çıkınca durur; geri gelince, kullanıcı kendisi durdurmadıysa kaldığı yerden devam eder
// çerçevenin yarısından azı görünür kalınca durur, yarısından fazlası görününce devam eder (Sagi açıksa beklemede kalır)
const io = new IntersectionObserver(([en]) => {
  visible = en.isIntersecting && en.intersectionRatio >= .5;
  if (!visible && auto && !auto.fixed) { scrollPaused = auto.target; stopAuto(false); }
  else if (visible && !sagiOpen && !held && scrollPaused !== null) { const t = scrollPaused; scrollPaused = null; if (!interrupted) playTo(t); }
  syncMusic();
}, { threshold: [0, .5, 1] });
io.observe(stage);
// Sagi sohbet penceresi açılınca gösteri ve müzik durur; kapanınca durgun kalır, kullanıcı oynat'a basınca devam eder
onWin('sagi', e => {
  sagiOpen = !!(e.detail && e.detail.open);
  if (sagiOpen) { if (auto && !auto.fixed) stopAuto(false); scrollPaused = null; held = true; }
  syncMusic();
});
// Başka sekmeye geçince gösteri ve müzik hemen durur; geri dönünce durgun kalır
document.addEventListener('visibilitychange', onDocVis);
function onDocVis(){ if (document.hidden) { stopAuto(false); scrollPaused = null; held = true; } syncMusic(document.hidden); }
function autoT(a, now){
  const el = now - a.start, k = clamp(el / a.dur);
  if (a.fixed) return { t: lerp(a.from, a.target, easeIO(k)), k, sp: 0 };
  if (a.from >= T.introEnd || a.target <= T.introEnd) return { t: lerp(a.from, a.target, k), k, sp: (a.target - a.from) / (a.dur / 1000) };
  const introMs = (T.introEnd - a.from) / T.introEnd * INTRO_MS;
  if (el < introMs) return { t: lerp(a.from, T.introEnd, el / introMs), k, sp: T.introEnd / (INTRO_MS / 1000) };
  return { t: lerp(T.introEnd, a.target, clamp((el - introMs) / (a.dur - introMs))), k, sp: RATE };
}
stage.addEventListener('wheel', e => {
  e.preventDefault(); stopAuto(true);
  const unit = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? H : 1;
  tTarget = clamp(tTarget - e.deltaY * unit * .00007);
}, { passive: false });
let drag = null;
stage.addEventListener('pointerdown', e => { if (e.target.closest('[data-ctrl]')) return; if (e.pointerType !== 'mouse') { drag = { y: e.clientY, t: tTarget }; stage.setPointerCapture(e.pointerId); } });
stage.addEventListener('pointermove', e => { if (!drag) return; tTarget = clamp(drag.t + (drag.y - e.clientY) / (H * 3.2)); });
['pointerup', 'pointercancel'].forEach(ev => stage.addEventListener(ev, () => { drag = null; }));
stage.addEventListener('keydown', e => {
  const step = { ArrowUp: .01, PageUp: .05, ArrowDown: -.01, PageDown: -.05 }[e.key];
  if (step === undefined) return; e.preventDefault(); stopAuto(true); tTarget = clamp(tTarget + step);
});
const stopper = e => { if (e.target && e.target.closest && e.target.closest('[data-ctrl]')) return; stopAuto(true); };
['pointerdown', 'keydown'].forEach(ev => onWin(ev, stopper, { passive: true }));
playBtn.addEventListener('click', () => {
  if (auto) { stopAuto(false); held = true; syncMusic(); return; }
  if (tTarget > .99) { tTarget = tDisp = 0; } held = false; playTo(1); syncMusic();
});

/* ===================== Çizim döngüsü ===================== */
let IMG = {};
function resize(){
  W = stage.clientWidth; H = stage.clientHeight; DPR = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(DPR); renderer.setSize(W, H, false);
  camera.aspect = W / H; camera.fov = W / H < 1 ? Math.min(85, 50 / (W / H) * .85) : 50; camera.updateProjectionMatrix(); fitFront();
  fxC.width = Math.round(W * DPR); fxC.height = Math.round(H * DPR);
  buildKeys(narrowMQ.matches);
  chooseSides();
}
// çerçeve hem pencereyle hem menü açılıp kapanınca boyut değiştirir
const ro = new ResizeObserver(resize); ro.observe(stage);
resize();
applyLang(LANG);

let last = performance.now(), hintShown = false;
function frame(now){
  const dt = Math.min(.05, (now - last) / 1000); last = now; const time = now / 1000;
  autoSpeed = 0;
  if (auto) {
    const r = autoT(auto, now); tTarget = r.t; autoSpeed = r.sp;
    if (r.k >= 1) {
      const ended = auto.target >= 1;
      if (auto.target >= T.introEnd) introDone = true; auto = null;
      // gösteri bitince başa döner ama oynamaz; ses kapanır
      if (ended) { tTarget = tDisp = 0; held = true; soundOn = false; syncMute(); syncMusic(); }
      syncUI();
    }
  }
  tDisp = auto ? tTarget : tDisp + (tTarget - tDisp) * Math.min(1, dt * 7);
  const u = tDisp, t = tOld(u), gp = (u - UA) / (UB - UA);
  autoSpeed *= oldRate(u);

  if (ready && stage.getBoundingClientRect().bottom > 0) {
    syncVideo(t);
    // arkada sıraya dizilen gezegenler burçların üstüne binmesin: her gezegen kendi sahnesinde ve ona giderken görünür
    BODIES.forEach(b => {
      if (!b.mesh) return;
      b.mesh.rotation.y += dt * b.spin;
      const o = ss(b.arr - .5 * SEG, b.arr - .3 * SEG, gp) * (1 - ss(b.arr + 1.25 * SEG, b.arr + 1.45 * SEG, gp));
      b.obj.visible = o > .001; b.mats.forEach(m => m.opacity = o);
    });
    poseAt(u, t); renderer.render(scene, camera);

    fx.setTransform(DPR, 0, 0, DPR, 0, 0); fx.globalAlpha = 1; fx.globalCompositeOperation = 'source-over';
    fx.clearRect(0, 0, W, H);
    if (t < .22) {
      if (t < .20) { fx.fillStyle = '#000'; fx.fillRect(0, 0, W, H); drawIrisDive(t); }
      drawCliffs(t);
    }
    if (t >= .79) { fx.fillStyle = `rgba(0,0,0,${ss(.79, .84, t)})`; fx.fillRect(0, 0, W, H); }
    if (t >= .83) drawFinalEye(t);
    if (t >= BURST0) drawZodiac(t, time);

    for (const b of BODIES) {
      const fd = .12 * SEG;
      const a = (u < UB + .002) ? ss(b.win[0], b.win[0] + fd, gp) * (b.win[1] >= 1 ? 1 - ss(1 - fd * .5, 1, gp) : 1 - ss(b.win[1] - fd, b.win[1], gp)) : 0;
      const nEl = els.names[b.k], pEl = els.panels[b.k];
      pEl.style.opacity = a; nEl.style.opacity = a;
      if (a > 0) {
        tmp.copy(b.obj.position); tmp.y += b.r * b.liftK; tmp.project(camera);
        nEl.style.transform = `translate(${(tmp.x + 1) / 2 * W}px, ${(1 - tmp.y) / 2 * H}px) translate(-50%, -100%)`;
        drawPlanetSigns(b, gp, a, time);
      }
    }
    let on = -1; if (u < UB && gp > -.3 * SEG) BODIES.forEach((b, i) => { if (gp >= b.arr - .5 * SEG) on = i; });
    els.nav.forEach((d, i) => { const o = i === on; d.classList.toggle('on', o); if (o) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });

    const showHint = introDone && !auto && t > .29 && t < .34;
    if (showHint !== hintShown) { hint.style.opacity = showHint ? 1 : 0; hintShown = showHint; }
    syncUI();
  }
  if (alive) raf = requestAnimationFrame(frame);
}

const PLANET_TEX = BODIES.filter(b => b.tex);
Promise.all([
  loadVideo(), fetch('/img/eye_track.json').then(r => r.json()), loadImg('/img/weic2205a.jpg'),
  loadTex(big ? '/img/8k_stars_milky_way.jpg' : '/img/4k_stars_milky_way.jpg'),
  loadTex('/img/2k_sun.jpg'), loadTex('/img/2k_saturn_ring_alpha.png'),
  loadTex('/img/weic2205a.jpg'), loadTex('/img/weic2216a.jpg'), loadTex('/img/heic1501a.jpg'),
  ...PLANET_TEX.map(b => loadTex('/img/' + b.tex))
]).then(([, track, cliffsImg, milky, sun, ring, cliffs, webbPillars, hubblePillars, ...ptex]) => {
  if (!alive) return;
  TRACK = track; IMG = { cliffs: cliffsImg };
  const tx = { milky, sun, ring, cliffs, webbPillars, hubblePillars };
  PLANET_TEX.forEach((b, i) => tx[b.k] = ptex[i]);
  buildScene(tx);
  ready = true; chooseSides();
  const ld = $('#loading'); ld.style.opacity = 0; setTimeout(() => { if (alive) ld.hidden = true; }, 900);
  // açılışta gösteri baştan sona kendiliğinden oynar (Güneş'te durmaz); duraklatma/durma kuralları yukarıda
  if (!reduced) setTimeout(() => { if (!interrupted && tTarget < .01) playTo(1); }, 600);
}).catch(() => { if (!alive) return; loadFailed = true; $('#loading').textContent = tr('loadErr'); });

raf = requestAnimationFrame(frame);

return {
  setLang: l => { if (alive) applyLang(l); },
  destroy(){
    alive = false; cancelAnimationFrame(raf);
    winL.forEach(([ev, fn, opt]) => removeEventListener(ev, fn, opt));
    io.disconnect(); ro.disconnect(); clearTimeout(jumpTimer); clearInterval(fadeT);
    document.removeEventListener('visibilitychange', onDocVis);
    if (music) { try { music.pause(); music.removeAttribute('src'); music.load(); } catch (e) {} }
    ui.innerHTML = ''; pnav.innerHTML = '';
    try { vid.pause(); vid.removeAttribute('src'); vid.load(); } catch (e) {}
    renderer.dispose();
  }
};
}
