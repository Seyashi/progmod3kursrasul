import * as THREE from 'three';

/* ============================================================================
   БЕРСЕРК: ДВЕ СУДЬБЫ
   Тёмное фэнтези, кооперативная 3D-арена на одном экране.
   ========================================================================== */

const TAU = Math.PI * 2;
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (a, b, speed, dt) => lerp(a, b, 1 - Math.exp(-speed * dt));
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
const smoothstep = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const angleLerp = (a, b, t) => {
  let d = ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI;
  return a + d * t;
};
const roman = (n) => {
  if (n < 1) return '0';
  if (n > 20) return String(n);
  return ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
    'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'][n];
};

const FACE = window.FACE_DATA || {};

const ui = {
  vignettes: [$('vignette-guts'), $('vignette-griffith')],
  level: $('level-text'),
  objective: $('objective-text'),
  souls: $('soul-count'),
  bossBar: $('boss-bar'),
  bossName: $('boss-name'),
  bossFill: $('boss-fill'),
  msg: $('center-msg'),
  msgTitle: $('msg-title'),
  msgSub: $('msg-sub'),
  channel: $('portal-channel'),
  channelPct: $('portal-pct'),
  channelFill: $('portal-fill'),
  hud: $('hud'),
  huds: [$('hud-guts'), $('hud-griffith')],
  hpFills: [$('hpfill-guts'), $('hpfill-griffith')],
  hpTexts: [$('hp-guts'), $('hp-griffith')],
  statuses: [$('status-guts'), $('status-griffith')],
  reviveNotes: [$('revive-guts'), $('revive-griffith')],
  hudPortraits: [$('hud-portrait-guts'), $('hud-portrait-griffith')],
  menu: $('menu'),
  menuPortraits: [$('menu-portrait-guts'), $('menu-portrait-griffith')],
  pause: $('pause'),
  gameover: $('gameover'),
  startBtn: $('start-btn'),
  resumeBtn: $('resume-btn'),
  pauseMenuBtn: $('pause-menu-btn'),
  restartBtn: $('restart-btn'),
  overMenuBtn: $('over-menu-btn'),
  bestScore: $('best-score'),
  overLevel: $('over-level'),
  overKills: $('over-kills'),
  overBest: $('over-best'),
  fade: $('fade'),
};

function loadBestLevel() {
  try {
    return clamp(parseInt(localStorage.getItem('berserk-two-fates-best') || '0', 10) || 0, 0, 9999);
  } catch (e) {
    return 0;
  }
}

const inputState = [
  { up: false, down: false, left: false, right: false, attack: false },
  { up: false, down: false, left: false, right: false, attack: false },
];
function resetInputs() {
  for (const s of inputState) {
    s.up = s.down = s.left = s.right = s.attack = false;
  }
}

const G = {
  state: 'menu',
  time: 0,
  level: 1,
  kills: 0,
  best: loadBestLevel(),
  players: [],
  monsters: [],
  spawnQueue: [],
  spawnTimer: 0,
  pickups: [],
  bursts: [],
  portalActive: false,
  portalProgress: 0,
  hudTimer: 0,
  boss: null,
  shake: [0, 0],
  allDeadTimer: 0,
  transitionTimer: 0,
  nextLevel: 0,
  gameoverShown: false,
};

const ARENA_RADIUS = 33.5;
const PLAY_RADIUS = 34.5;

/* ---------------------------------------------------------------------------
   Renderer / scene / cameras
   ------------------------------------------------------------------------- */
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
// Тени обновляем один раз за кадр: сцена рендерится дважды для сплитскрина.
renderer.shadowMap.autoUpdate = false;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
renderer.domElement.id = 'game-canvas';
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x05050a);
scene.fog = new THREE.FogExp2(0x06060b, 0.0185);

const camera1 = new THREE.PerspectiveCamera(52, 1, 0.1, 240);
const camera2 = new THREE.PerspectiveCamera(52, 1, 0.1, 240);
const menuCamera = new THREE.PerspectiveCamera(50, 1, 0.1, 260);
camera1.position.set(-5, 11, 19);
camera2.position.set(5, 11, 19);
menuCamera.position.set(0, 16, 30);
menuCamera.lookAt(0, 1.2, 0);

/* ---------------------------------------------------------------------------
   Lighting
   ------------------------------------------------------------------------- */
const hemi = new THREE.HemisphereLight(0x4c5a84, 0x140d10, 1.0);
scene.add(hemi);

const moonLight = new THREE.DirectionalLight(0xb8cbef, 2.75);
moonLight.position.set(-26, 38, 20);
moonLight.castShadow = true;
moonLight.shadow.mapSize.set(1024, 1024);
moonLight.shadow.camera.left = -48;
moonLight.shadow.camera.right = 48;
moonLight.shadow.camera.top = 48;
moonLight.shadow.camera.bottom = -48;
moonLight.shadow.camera.near = 1;
moonLight.shadow.camera.far = 110;
moonLight.shadow.bias = -0.0006;
moonLight.shadow.normalBias = 0.025;
scene.add(moonLight);

const rimLight = new THREE.DirectionalLight(0x8f2c28, 0.55);
rimLight.position.set(28, 12, -34);
scene.add(rimLight);

const centerLight = new THREE.PointLight(0x7e2330, 46, 27, 2);
centerLight.position.set(0, 4.5, 0);
scene.add(centerLight);

// Заполняющий свет со стороны зрителя: дешёвый directional вместо двух point.
const fillLight = new THREE.DirectionalLight(0x93a9d6, 0.48);
fillLight.position.set(0, 22, 36);
scene.add(fillLight);

/* ---------------------------------------------------------------------------
   Small helpers, textures
   ------------------------------------------------------------------------- */
function mesh(geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function makeCanvasTexture(w, h, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return tex;
}

function glowTexture(inner = 'rgba(255,255,255,1)', mid = 'rgba(255,255,255,.35)', outer = 'rgba(255,255,255,0)') {
  return makeCanvasTexture(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, inner);
    g.addColorStop(0.35, mid);
    g.addColorStop(1, outer);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

const softDotTex = glowTexture('rgba(255,255,255,1)', 'rgba(255,255,255,.4)', 'rgba(255,255,255,0)');
const redGlowTex = glowTexture('rgba(255,90,70,1)', 'rgba(210,30,30,.3)', 'rgba(160,0,0,0)');
const purpleGlowTex = glowTexture('rgba(190,150,255,1)', 'rgba(120,70,220,.28)', 'rgba(60,20,120,0)');

/* ---------------------------------------------------------------------------
   Shared game-space effects (particles, damage numbers)
   ------------------------------------------------------------------------- */
function spawnBurst(pos, color, count = 10, speed = 4, life = 0.6, gravity = 10) {
  if (G.bursts.length > 45) {
    const old = G.bursts.shift();
    scene.remove(old.points);
    old.points.geometry.dispose();
    old.points.material.dispose();
  }
  const positions = new Float32Array(count * 3);
  const velocities = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = rand(-0.12, 0.12);
    positions[i * 3 + 1] = rand(-0.1, 0.25);
    positions[i * 3 + 2] = rand(-0.12, 0.12);
    const theta = rand(0, TAU);
    const phi = rand(-0.5, 1.0);
    const sp = rand(speed * 0.35, speed);
    velocities[i * 3] = Math.cos(theta) * Math.cos(phi) * sp;
    velocities[i * 3 + 1] = Math.sin(phi) * sp + 1;
    velocities[i * 3 + 2] = Math.sin(theta) * Math.cos(phi) * sp;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color,
    size: 0.16,
    map: softDotTex,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });
  const points = new THREE.Points(geo, mat);
  points.position.copy(pos);
  points.frustumCulled = false;
  scene.add(points);
  G.bursts.push({ points, positions, velocities, life, maxLife: life, gravity });
}

function updateBursts(dt) {
  for (let i = G.bursts.length - 1; i >= 0; i--) {
    const b = G.bursts[i];
    b.life -= dt;
    const pos = b.positions;
    const vel = b.velocities;
    for (let j = 0; j < pos.length; j += 3) {
      pos[j] += vel[j] * dt;
      pos[j + 1] += vel[j + 1] * dt;
      pos[j + 2] += vel[j + 2] * dt;
      vel[j + 1] -= b.gravity * dt;
    }
    b.points.geometry.attributes.position.needsUpdate = true;
    b.points.material.opacity = clamp(b.life / b.maxLife, 0, 1) * 0.95;
    if (b.life <= 0) {
      scene.remove(b.points);
      b.points.geometry.dispose();
      b.points.material.dispose();
      G.bursts.splice(i, 1);
    }
  }
}

function showDamageNumber(worldPos, text, playerIndex, kind = 'enemy') {
  const cam = playerIndex === 0 ? camera1 : camera2;
  const v = worldPos.clone().project(cam);
  if (v.z > 1 || v.z < -1) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const half = w / 2;
  const x = playerIndex * half + (v.x * 0.5 + 0.5) * half;
  const y = (-v.y * 0.5 + 0.5) * h;
  if (x < playerIndex * half + 20 || x > (playerIndex + 1) * half - 20 || y < 20 || y > h - 20) return;

  const el = document.createElement('div');
  el.className = 'dmg-num' + (kind === 'player' ? ' player-dmg' : kind === 'heal' ? ' heal' : '');
  el.textContent = text;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  document.body.appendChild(el);
  const anim = el.animate(
    [
      { transform: 'translate(-50%, -50%) scale(.9)', opacity: 0 },
      { transform: 'translate(-50%, -75%) scale(1.06)', opacity: 1, offset: 0.18 },
      { transform: 'translate(-50%, -150%) scale(.92)', opacity: 0 },
    ],
    { duration: 850, easing: 'cubic-bezier(.18,.7,.35,1)' }
  );
  anim.onfinish = () => el.remove();
}

/* ---------------------------------------------------------------------------
   Ambient / util timers
   ------------------------------------------------------------------------- */
let msgTimer = null;
function announce(title, sub = '', duration = 2.6) {
  if (!ui.msg) return;
  ui.msgTitle.textContent = title || '';
  ui.msgSub.textContent = sub || '';
  ui.msgSub.style.display = sub ? '' : 'none';
  ui.msg.classList.add('show');
  if (msgTimer) clearTimeout(msgTimer);
  msgTimer = setTimeout(() => {
    ui.msg.classList.remove('show');
    msgTimer = null;
  }, duration * 1000);
}

window.__GAME_READY__ = false;
