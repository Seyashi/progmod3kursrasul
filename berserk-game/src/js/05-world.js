/* ============================================================================
   Мир: небо, арена, руины, огни, туман, портал
   ========================================================================== */

let portalGroup = null;
let portalRings = [];
let portalMotes = null;
let portalLight = null;
let portalDisc = null;
const torchFlames = [];
const mistPlanes = [];
let embers = null;
let emberData = null;
let emberPositions = null;

const stoneMat = new THREE.MeshStandardMaterial({ color: 0x2a282d, roughness: 0.92, metalness: 0.04 });
const darkStoneMat = new THREE.MeshStandardMaterial({ color: 0x19181d, roughness: 0.96, metalness: 0.02 });
const ironMat = new THREE.MeshStandardMaterial({ color: 0x141216, roughness: 0.62, metalness: 0.7 });

function paintGround(ctx, w, h) {
  ctx.fillStyle = '#18161c';
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 8000; i++) {
    const v = Math.random();
    ctx.fillStyle = v > 0.5 ? 'rgba(255,240,225,.025)' : 'rgba(0,0,0,.07)';
    ctx.fillRect(Math.random() * w, Math.random() * h, rand(0.5, 2.2), rand(0.5, 2.2));
  }

  const cell = 64;
  for (let gy = -1; gy < h / cell + 1; gy++) {
    for (let gx = -1; gx < w / cell + 1; gx++) {
      const x = gx * cell + rand(-4, 4);
      const y = gy * cell + rand(-4, 4);
      ctx.beginPath();
      ctx.moveTo(x + rand(2, 10), y + rand(2, 8));
      ctx.lineTo(x + cell + rand(-10, -2), y + rand(2, 10));
      ctx.lineTo(x + cell + rand(-9, -2), y + cell + rand(-10, -2));
      ctx.lineTo(x + rand(2, 9), y + cell + rand(-10, -2));
      ctx.closePath();
      ctx.fillStyle = `hsl(${rand(235, 275)}, ${rand(4, 10)}%, ${rand(9, 16)}%)`;
      ctx.fill();
      ctx.strokeStyle = 'rgba(2,2,4,.72)';
      ctx.lineWidth = rand(0.8, 2.6);
      ctx.stroke();
      if (Math.random() < 0.15) {
        ctx.strokeStyle = 'rgba(160,140,120,.045)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + rand(5, 20), y + rand(5, 20));
        ctx.lineTo(x + rand(30, 55), y + rand(25, 55));
        ctx.stroke();
      }
    }
  }

  for (let i = 0; i < 40; i++) {
    ctx.strokeStyle = `rgba(2,2,3,${rand(0.25, 0.6)})`;
    ctx.lineWidth = rand(0.7, 2.1);
    ctx.beginPath();
    let x = rand(0, w);
    let y = rand(0, h);
    ctx.moveTo(x, y);
    for (let j = 0; j < 7; j++) {
      x += rand(-25, 25);
      y += rand(-25, 25);
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  for (let i = 0; i < 28; i++) {
    const x = rand(0, w);
    const y = rand(0, h);
    const r = rand(12, 50);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${rand(20, 45) | 0}, ${rand(28, 52) | 0}, ${rand(18, 30) | 0}, ${rand(0.08, 0.2)})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }

  for (let i = 0; i < 14; i++) {
    const x = rand(0, w);
    const y = rand(0, h);
    ctx.fillStyle = `rgba(${rand(45, 80) | 0}, 8, 12, ${rand(0.04, 0.12)})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rand(8, 28), rand(4, 12), rand(0, TAU), 0, TAU);
    ctx.fill();
  }
}

function buildSky() {
  const skyTex = makeCanvasTexture(64, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#010103');
    g.addColorStop(0.36, '#03040a');
    g.addColorStop(0.58, '#08070f');
    g.addColorStop(0.73, '#170c10');
    g.addColorStop(0.85, '#0c080c');
    g.addColorStop(1, '#040406');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(140, 32, 20),
    new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false })
  );
  sky.renderOrder = -10;
  scene.add(sky);

  const starGeo = new THREE.BufferGeometry();
  const starPos = [];
  for (let i = 0; i < 700; i++) {
    const a = rand(0, TAU);
    const y = rand(8, 115);
    const r = Math.sqrt(Math.max(0, 115 * 115 - y * y));
    starPos.push(Math.cos(a) * r, y, Math.sin(a) * r);
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
    color: 0xaebbd8, size: 0.5, map: softDotTex, transparent: true, opacity: 0.65,
    depthWrite: false, blending: THREE.AdditiveBlending, fog: false, sizeAttenuation: true,
  }));
  scene.add(stars);

  const moonGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture('rgba(205,222,255,.95)', 'rgba(120,150,220,.16)', 'rgba(80,100,180,0)'),
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0.9,
  }));
  moonGlow.position.set(-58, 48, -88);
  moonGlow.scale.set(58, 58, 1);
  scene.add(moonGlow);

  const moon = new THREE.Mesh(
    new THREE.CircleGeometry(5.4, 48),
    new THREE.MeshBasicMaterial({ color: 0xc6d4e9, fog: false })
  );
  moon.position.set(-58, 48, -88);
  moon.lookAt(0, 6, 0);
  scene.add(moon);
}

function buildGround() {
  const groundTex = makeCanvasTexture(512, 512, paintGround);
  groundTex.wrapS = groundTex.wrapT = THREE.RepeatWrapping;
  groundTex.repeat.set(10, 10);
  groundTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(150, 150),
    new THREE.MeshStandardMaterial({ map: groundTex, color: 0xd8d2c8, roughness: 0.97, metalness: 0.04 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const runeMat = new THREE.MeshBasicMaterial({
    color: 0x7a2028, transparent: true, opacity: 0.34,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });
  for (const [inner, outer, op] of [[4.7, 4.82, 0.45], [5.4, 5.48, 0.27], [6.2, 6.25, 0.18]]) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(inner, outer, 96), runeMat.clone());
    ring.material.opacity = op;
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.025;
    scene.add(ring);
  }

  const runeGeo = new THREE.PlaneGeometry(0.16, 0.62);
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * TAU;
    const r = 5.85;
    const rune = new THREE.Mesh(runeGeo, runeMat.clone());
    rune.material.opacity = rand(0.12, 0.35);
    rune.position.set(Math.cos(a) * r, 0.028, Math.sin(a) * r);
    rune.rotation.set(-Math.PI / 2, 0, -a - Math.PI / 2);
    scene.add(rune);
  }

  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: purpleGlowTex, transparent: true, opacity: 0.1, depthWrite: false,
    blending: THREE.AdditiveBlending, color: 0x8a4050,
  }));
  glow.position.set(0, 0.25, 0);
  glow.scale.set(22, 22, 1);
  scene.add(glow);
}

function buildProps() {
  // Круг стоячих камней
  const stoneGeo = new THREE.BoxGeometry(1, 1, 1);
  const stones = new THREE.InstancedMesh(stoneGeo, darkStoneMat, 30);
  stones.castShadow = true;
  stones.receiveShadow = true;
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * TAU + rand(-0.04, 0.04);
    const r = rand(40, 44);
    const h = rand(1.8, 6.6);
    dummy.position.set(Math.cos(a) * r, h / 2, Math.sin(a) * r);
    dummy.rotation.set(rand(-0.06, 0.06), rand(0, TAU), rand(-0.09, 0.09));
    dummy.scale.set(rand(0.8, 2.1), h, rand(0.65, 1.2));
    dummy.updateMatrix();
    stones.setMatrixAt(i, dummy.matrix);
  }
  stones.instanceMatrix.needsUpdate = true;
  scene.add(stones);

  // Разрушенные колонны
  const pillarGeo = new THREE.CylinderGeometry(0.62, 0.82, 4.5, 7);
  const capGeo = new THREE.BoxGeometry(1.8, 0.4, 1.8);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.35;
    const r = rand(34, 37);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const h = rand(0.55, 1.15);
    const pillar = mesh(pillarGeo, stoneMat, x, 2.25 * h, z);
    pillar.scale.y = h;
    pillar.rotation.z = rand(-0.04, 0.04);
    scene.add(pillar);
    if (Math.random() < 0.55) {
      const cap = mesh(capGeo, stoneMat, x + rand(-0.3, 0.3), 4.5 * h + 0.2, z + rand(-0.3, 0.3));
      cap.rotation.y = rand(0, TAU);
      cap.rotation.z = rand(-0.15, 0.15);
      scene.add(cap);
    }
    for (let j = 0; j < 2; j++) {
      const rubble = mesh(stoneGeo, stoneMat, x + rand(-2.5, 2.5), rand(0.15, 0.45), z + rand(-2.5, 2.5));
      rubble.scale.set(rand(0.8, 1.8), rand(0.3, 0.8), rand(0.8, 1.6));
      rubble.rotation.set(rand(0, 1), rand(0, TAU), rand(0, 1));
      scene.add(rubble);
    }
  }

  // Надгробия
  const graveGeo = new THREE.BoxGeometry(1, 1, 1);
  const graveMat = new THREE.MeshStandardMaterial({ color: 0x242229, roughness: 0.94 });
  for (let i = 0; i < 14; i++) {
    const a = rand(0, TAU);
    const r = rand(20, 33);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const g = mesh(graveGeo, graveMat, x, rand(0.4, 0.65), z);
    g.scale.set(rand(0.55, 0.95), rand(0.8, 1.5), rand(0.12, 0.2));
    g.rotation.y = rand(0, TAU);
    g.rotation.z = rand(-0.08, 0.08);
    scene.add(g);
    if (Math.random() < 0.4) {
      const c1 = mesh(graveGeo, graveMat, x, g.position.y + 0.55, z);
      c1.scale.set(0.7, 0.12, 0.16);
      c1.rotation.y = g.rotation.y;
      const c2 = mesh(graveGeo, graveMat, x, g.position.y + 0.55, z);
      c2.scale.set(0.12, 0.7, 0.16);
      c2.rotation.y = g.rotation.y;
      c2.position.y += 0.2;
      scene.add(c1, c2);
    }
  }

  // Мёртвые деревья
  const trunkGeo = new THREE.CylinderGeometry(0.42, 0.7, 5, 5);
  const branchGeo = new THREE.CylinderGeometry(0.12, 0.3, 2.6, 5);
  const treeMat = new THREE.MeshStandardMaterial({ color: 0x100e10, roughness: 0.98 });
  for (let i = 0; i < 11; i++) {
    const a = rand(0, TAU);
    const r = rand(47, 62);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const s = rand(0.8, 1.7);
    const trunk = mesh(trunkGeo, treeMat, x, 2.5 * s, z);
    trunk.scale.set(s * rand(0.7, 1.1), s * rand(0.9, 1.3), s * rand(0.7, 1.1));
    trunk.rotation.z = rand(-0.08, 0.08);
    scene.add(trunk);
    for (let j = 0; j < 3; j++) {
      const br = mesh(branchGeo, treeMat, x, 0, z);
      br.position.y = rand(3, 5) * s;
      br.position.x += rand(-0.3, 0.3) * s;
      br.position.z += rand(-0.3, 0.3) * s;
      br.rotation.z = rand(0.5, 1.35) * (Math.random() < 0.5 ? 1 : -1);
      br.rotation.y = rand(0, TAU);
      br.scale.setScalar(s * rand(0.6, 1.1));
      scene.add(br);
    }
  }

  // Руины арки
  const archX = -29;
  const archZ = -21;
  const archRot = -0.5;
  const archMat = stoneMat.clone();
  archMat.color = new THREE.Color(0x232127);
  for (const off of [-2.3, 2.3]) {
    const col = mesh(new THREE.BoxGeometry(1.3, 5.6, 1.3), archMat, archX + Math.cos(archRot) * off, 2.8, archZ + Math.sin(archRot) * off);
    col.rotation.y = archRot;
    scene.add(col);
  }
  const lintel = mesh(new THREE.BoxGeometry(6.3, 0.9, 1.5), archMat, archX, 5.6, archZ);
  lintel.rotation.y = archRot;
  scene.add(lintel);

  const broken = mesh(new THREE.BoxGeometry(1.4, 3.4, 1.4), archMat, 25, 1.7, -25);
  broken.rotation.x = 0.28;
  broken.rotation.z = -0.15;
  scene.add(broken);
}

function buildTorches() {
  const poleGeo = new THREE.CylinderGeometry(0.07, 0.1, 2.2, 6);
  const bowlGeo = new THREE.CylinderGeometry(0.34, 0.2, 0.28, 8);
  const flameGeo = new THREE.ConeGeometry(0.24, 0.85, 8);
  const flames = [
    new THREE.MeshBasicMaterial({ color: 0xff6a1e, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }),
    new THREE.MeshBasicMaterial({ color: 0xffc35a, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }),
  ];
  const positions = [
    [-19, -12], [19, -12], [-17, 16], [17, 16],
  ];
  for (let i = 0; i < positions.length; i++) {
    const [x, z] = positions[i];
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const pole = mesh(poleGeo, ironMat, 0, 1.1, 0);
    g.add(pole);
    const bowl = mesh(bowlGeo, ironMat, 0, 2.25, 0);
    g.add(bowl);
    const outer = new THREE.Mesh(flameGeo, flames[0].clone());
    outer.position.y = 2.85;
    const inner = new THREE.Mesh(flameGeo, flames[1].clone());
    inner.position.y = 2.72;
    inner.scale.set(0.55, 0.8, 0.55);
    g.add(outer, inner);
    // Освещают только две дальние жаровни, остальные — огонь без источника.
    if (i < 2) {
      const light = new THREE.PointLight(0xff7a33, 70, 20, 2);
      light.position.y = 2.9;
      g.add(light);
      torchFlames.push({ outer, inner, light, phase: rand(0, TAU), base: 70 });
    } else {
      torchFlames.push({ outer, inner, light: null, phase: rand(0, TAU), base: 0 });
    }
    scene.add(g);
  }
}

function buildEmbers() {
  const count = 240;
  emberPositions = new Float32Array(count * 3);
  emberData = [];
  for (let i = 0; i < count; i++) {
    const a = rand(0, TAU);
    const r = Math.sqrt(Math.random()) * 42;
    emberPositions[i * 3] = Math.cos(a) * r;
    emberPositions[i * 3 + 1] = rand(0.4, 15);
    emberPositions[i * 3 + 2] = Math.sin(a) * r;
    emberData.push({ speed: rand(0.25, 1.1), sway: rand(0.4, 1.5), phase: rand(0, TAU) });
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(emberPositions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xff7a3c, size: 0.16, map: softDotTex, transparent: true, opacity: 0.7,
    depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
  });
  embers = new THREE.Points(geo, mat);
  embers.frustumCulled = false;
  scene.add(embers);
}

function buildMist() {
  const mistTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < 34; i++) {
      const x = rand(30, w - 30);
      const y = rand(30, h - 30);
      const r = rand(25, 85);
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(190,200,225,.11)');
      g.addColorStop(0.6, 'rgba(150,160,190,.04)');
      g.addColorStop(1, 'rgba(120,130,160,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
  });
  for (let i = 0; i < 5; i++) {
    const mat = new THREE.MeshBasicMaterial({
      map: mistTex, transparent: true, opacity: 0.36, depthWrite: false,
      blending: THREE.AdditiveBlending, color: 0x6d7891,
    });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), mat);
    plane.rotation.x = -Math.PI / 2;
    plane.rotation.z = rand(0, TAU);
    plane.position.set(rand(-16, 16), rand(0.2, 0.7), rand(-16, 16));
    plane.renderOrder = 2;
    scene.add(plane);
    mistPlanes.push({ plane, phase: rand(0, TAU) });
  }
}

function buildPortal() {
  portalGroup = new THREE.Group();
  portalGroup.visible = false;
  scene.add(portalGroup);

  const discTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(225,215,255,.95)');
    g.addColorStop(0.18, 'rgba(170,125,255,.7)');
    g.addColorStop(0.52, 'rgba(90,45,165,.32)');
    g.addColorStop(0.78, 'rgba(60,25,115,.16)');
    g.addColorStop(1, 'rgba(20,5,40,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = `rgba(210,190,255,${rand(0.08, 0.25)})`;
      ctx.lineWidth = rand(1, 2.2);
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, rand(25, 110), rand(0, TAU), rand(0, TAU));
      ctx.stroke();
    }
  });
  portalDisc = new THREE.Mesh(
    new THREE.CircleGeometry(2.45, 48),
    new THREE.MeshBasicMaterial({ map: discTex, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
  );
  portalDisc.rotation.x = -Math.PI / 2;
  portalDisc.position.y = 0.06;
  portalGroup.add(portalDisc);

  const ringMat = new THREE.MeshBasicMaterial({ color: 0x9a6cff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.075, 8, 72), ringMat);
  ring1.rotation.x = -Math.PI / 2;
  ring1.position.y = 0.12;
  portalGroup.add(ring1);
  portalRings.push(ring1);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.045, 8, 64), ringMat.clone());
  ring2.material.color.setHex(0xd6c6ff);
  ring2.material.opacity = 0.5;
  ring2.rotation.x = -Math.PI / 2;
  ring2.position.y = 0.18;
  portalGroup.add(ring2);
  portalRings.push(ring2);

  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(1.9, 2.5, 9, 28, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x8d5cff, transparent: true, opacity: 0.055, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  beam.position.y = 4.5;
  portalGroup.add(beam);

  const moteCount = 90;
  const mp = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    const a = rand(0, TAU);
    const r = rand(1.2, 2.55);
    mp[i * 3] = Math.cos(a) * r;
    mp[i * 3 + 1] = rand(0.2, 8);
    mp[i * 3 + 2] = Math.sin(a) * r;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(mp, 3));
  portalMotes = new THREE.Points(moteGeo, new THREE.PointsMaterial({
    color: 0xcbb6ff, size: 0.13, map: softDotTex, transparent: true, opacity: 0.8,
    depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  portalGroup.add(portalMotes);

  portalLight = new THREE.PointLight(0x8f58ff, 45, 24, 2);
  portalLight.position.y = 2.2;
  portalGroup.add(portalLight);

  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: purpleGlowTex, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  glow.position.y = 1.2;
  glow.scale.set(12, 12, 1);
  portalGroup.add(glow);
}

function initWorld() {
  buildSky();
  buildGround();
  buildProps();
  buildTorches();
  buildEmbers();
  buildMist();
  buildPortal();
}

function updateAmbient(dt) {
  const t = G.time;

  for (const f of torchFlames) {
    const flicker = 0.82 + Math.sin(t * 9 + f.phase) * 0.1 + Math.sin(t * 23 + f.phase * 2) * 0.07 + rand(-0.03, 0.03);
    f.outer.scale.set(flicker, 0.9 + Math.sin(t * 11 + f.phase) * 0.12, flicker);
    f.inner.scale.set(0.5 * flicker, 0.65 + Math.cos(t * 14 + f.phase) * 0.12, 0.5 * flicker);
    if (f.light) f.light.intensity = f.base * (0.8 + flicker * 0.25);
  }
  centerLight.intensity = 38 + Math.sin(t * 1.7) * 6 + Math.sin(t * 4.3) * 3;

  if (embers) {
    const pos = emberPositions;
    for (let i = 0; i < emberData.length; i++) {
      const d = emberData[i];
      pos[i * 3 + 1] += d.speed * dt;
      pos[i * 3] += Math.sin(t * 0.6 + d.phase) * d.sway * dt;
      if (pos[i * 3 + 1] > 16) {
        const a = rand(0, TAU);
        const r = Math.sqrt(Math.random()) * 40;
        pos[i * 3] = Math.cos(a) * r;
        pos[i * 3 + 1] = 0.2;
        pos[i * 3 + 2] = Math.sin(a) * r;
      }
    }
    embers.geometry.attributes.position.needsUpdate = true;
    embers.material.opacity = 0.55 + Math.sin(t * 0.9) * 0.12;
  }

  for (const m of mistPlanes) {
    m.plane.rotation.z += dt * 0.012;
    m.plane.position.x += Math.sin(t * 0.08 + m.phase) * dt * 0.06;
    m.plane.material.opacity = 0.28 + Math.sin(t * 0.22 + m.phase) * 0.06;
  }

  if (portalGroup && portalGroup.visible) {
    portalRings[0].rotation.z += dt * 0.5;
    portalRings[1].rotation.z -= dt * 0.8;
    portalMotes.rotation.y += dt * 0.35;
    const s = 1 + Math.sin(t * 2.4) * 0.035;
    portalDisc.scale.setScalar(s);
    portalLight.intensity = 40 + Math.sin(t * 3.1) * 10;
    portalGroup.children.forEach((child) => {
      if (child.isSprite) child.material.opacity = 0.42 + Math.sin(t * 1.8) * 0.12;
    });
  }

  updateBursts(dt);
}
