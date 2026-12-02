/* ============================================================================
   Монстры, ИИ, урон, добыча
   ========================================================================== */

const MONSTER_TYPES = {
  ghoul: {
    name: 'Упырь', hp: 60, speed: 3.3, damage: 7, radius: 0.62,
    scale: 1.0, attackRange: 2.05, attackCd: 1.95, windup: 0.55,
    robe: 0x333a34, hood: 0x20261f, eye: 0xff5b45, float: false,
  },
  wraith: {
    name: 'Тень', hp: 42, speed: 4.7, damage: 6, radius: 0.56,
    scale: 1.0, attackRange: 1.95, attackCd: 1.6, windup: 0.45,
    robe: 0x29233c, hood: 0x171225, eye: 0xc79cff, float: true,
  },
  brute: {
    name: 'Мясник', hp: 175, speed: 2.45, damage: 14, radius: 0.95,
    scale: 1.55, attackRange: 2.45, attackCd: 2.4, windup: 0.72,
    robe: 0x3b302a, hood: 0x241c18, eye: 0xff6a3a, float: false,
  },
  boss: {
    name: 'Пожиратель плоти', hp: 430, speed: 2.8, damage: 22, radius: 1.3,
    scale: 2.2, attackRange: 2.9, attackCd: 2.35, windup: 0.85,
    robe: 0x3a1f23, hood: 0x1b0f12, eye: 0xff3826, float: false, boss: true,
  },
};

const monsterAssets = {};
function getMonsterAssets(type) {
  if (monsterAssets[type]) return monsterAssets[type];
  const d = MONSTER_TYPES[type];
  const robeMat = new THREE.MeshStandardMaterial({
    color: d.robe, roughness: 0.95, metalness: 0.03,
    emissive: d.robe, emissiveIntensity: 0.38,
  });
  const hoodMat = new THREE.MeshStandardMaterial({
    color: d.hood, roughness: 0.96, metalness: 0.02,
    emissive: d.hood, emissiveIntensity: 0.42,
  });
  const eyeMat = new THREE.MeshBasicMaterial({ color: d.eye });
  const clawMat = new THREE.MeshStandardMaterial({ color: 0x8b8374, roughness: 0.65, metalness: 0.2 });
  const bossMat = new THREE.MeshStandardMaterial({ color: 0x3a2020, roughness: 0.8, metalness: 0.25 });
  const assets = {
    robe: new THREE.ConeGeometry(0.62, 1.45, 8),
    head: new THREE.SphereGeometry(0.31, 10, 8),
    hood: new THREE.ConeGeometry(0.5, 0.76, 8),
    eye: new THREE.SphereGeometry(0.055, 7, 5),
    arm: new THREE.CapsuleGeometry(0.085, 0.42, 4, 6),
    horn: new THREE.ConeGeometry(0.1, 0.42, 5),
    ring: new THREE.RingGeometry(1.0, 1.16, 32),
    robeMat, hoodMat, eyeMat, clawMat, bossMat,
  };
  monsterAssets[type] = assets;
  return assets;
}

function randomMonsterSpawn() {
  let best = null;
  let bestScore = -Infinity;
  for (let attempt = 0; attempt < 18; attempt++) {
    const a = rand(0, TAU);
    const r = rand(16, 29);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    let minDist = Infinity;
    for (const p of G.players) {
      if (p.dead) continue;
      minDist = Math.min(minDist, Math.hypot(p.root.position.x - x, p.root.position.z - z));
    }
    if (minDist > bestScore) {
      bestScore = minDist;
      best = { x, z };
    }
    if (minDist > 10) break;
  }
  return best || { x: rand(-20, 20), z: rand(-20, 20) };
}

function spawnMonster(type) {
  const def = MONSTER_TYPES[type];
  const level = G.level;
  const hpMul = 1 + (level - 1) * 0.24;
  const dmgMul = 1 + (level - 1) * 0.13;
  const speedAdd = Math.min(1.5, (level - 1) * 0.09);
  const variant = def.boss ? 1 : rand(0.92, 1.08);

  const assets = getMonsterAssets(type);
  const root = new THREE.Group();
  const visual = new THREE.Group();
  root.add(visual);

  const robe = mesh(assets.robe, assets.robeMat, 0, 0.73, 0);
  visual.add(robe);

  const head = mesh(assets.head, assets.hoodMat, 0, 1.66, 0.06);
  visual.add(head);

  const hood = mesh(assets.hood, assets.hoodMat, 0, 1.86, -0.05);
  hood.rotation.y = rand(0, TAU);
  visual.add(hood);

  const eyeL = new THREE.Mesh(assets.eye, assets.eyeMat);
  eyeL.position.set(-0.12, 1.68, 0.33);
  const eyeR = new THREE.Mesh(assets.eye, assets.eyeMat);
  eyeR.position.set(0.12, 1.68, 0.33);
  visual.add(eyeL, eyeR);

  const eyeGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: type === 'wraith' ? purpleGlowTex : redGlowTex,
    color: def.eye, transparent: true, opacity: 0.6,
    depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  eyeGlow.position.set(0, 1.68, 0.36);
  eyeGlow.scale.set(1.15, 1.15, 1);
  visual.add(eyeGlow);

  const arms = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.47, 1.3, 0.02);
    pivot.rotation.z = side * 0.15;
    const arm = mesh(assets.arm, assets.hoodMat, 0, -0.25, 0.02);
    pivot.add(arm);
    if (type === 'brute' || type === 'boss') {
      const claw = mesh(new THREE.ConeGeometry(0.06, 0.22, 4), assets.clawMat, 0, -0.53, 0.07);
      claw.rotation.x = Math.PI;
      pivot.add(claw);
    }
    visual.add(pivot);
    arms.push(pivot);
  }

  if (type === 'brute' || type === 'boss') {
    for (const side of [-1, 1]) {
      const horn = mesh(assets.horn, assets.clawMat, side * 0.28, 2.05, 0.02);
      horn.rotation.z = side * -0.55;
      horn.rotation.x = -0.15;
      visual.add(horn);
    }
  }
  if (type === 'brute') {
    const shoulder = mesh(new THREE.BoxGeometry(0.85, 0.18, 0.5), assets.bossMat, 0, 1.45, 0);
    visual.add(shoulder);
  }

  if (type === 'boss') {
    const ring = new THREE.Mesh(assets.ring, new THREE.MeshBasicMaterial({
      color: 0xb01e22, transparent: true, opacity: 0.4, side: THREE.DoubleSide,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.045;
    root.add(ring);
    const aura = new THREE.Sprite(new THREE.SpriteMaterial({
      map: redGlowTex, color: 0xff4433, transparent: true, opacity: 0.32,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    aura.position.y = 1.6;
    aura.scale.set(5.5, 5.5, 1);
    visual.add(aura);
  }

  let hpBar = null;
  if (!def.boss) {
    const barCanvas = document.createElement('canvas');
    barCanvas.width = 128;
    barCanvas.height = 16;
    const barCtx = barCanvas.getContext('2d');
    const barTex = new THREE.CanvasTexture(barCanvas);
    barTex.colorSpace = THREE.SRGBColorSpace;
    hpBar = new THREE.Sprite(new THREE.SpriteMaterial({
      map: barTex, transparent: true, depthWrite: false, depthTest: false,
    }));
    hpBar.position.y = 2.32;
    hpBar.scale.set(1.75, 0.2, 1);
    hpBar.visible = false;
    hpBar.renderOrder = 14;
    hpBar.userData = { canvas: barCanvas, ctx: barCtx, tex: barTex };
    root.add(hpBar);
  }

  const scale = def.scale * variant;
  root.scale.setScalar(scale);
  const spawn = randomMonsterSpawn();
  root.position.set(spawn.x, 0, spawn.z);
  visual.scale.setScalar(0.05);
  scene.add(root);

  const m = {
    type, def, root, visual, arms, eyes: [eyeL, eyeR], robe, hpBar,
    eyeGlow,
    radius: def.radius,
    hp: Math.round(def.hp * hpMul),
    maxHp: Math.round(def.hp * hpMul),
    damage: def.damage * dmgMul,
    speed: def.speed + speedAdd,
    baseScale: 1,
    spawnT: 0.65,
    spawnMax: 0.65,
    dead: false,
    deathT: 0.9,
    attackCd: rand(0.2, 0.8),
    windup: 0,
    lunge: 0,
    hitFlash: 0,
    bobPhase: rand(0, TAU),
    walkPhase: rand(0, TAU),
    kb: new THREE.Vector3(),
    floorY: def.float ? 0.35 : 0,
  };
  G.monsters.push(m);

  spawnBurst(new THREE.Vector3(spawn.x, 1, spawn.z), type === 'wraith' ? 0x7b55c8 : 0x67202a, 12, 3.2, 0.8, -1);

  if (def.boss) {
    G.boss = m;
    ui.bossName.textContent = 'ПОЖИРАТЕЛЬ ПЛОТИ';
    ui.bossBar.classList.remove('hidden');
    ui.bossFill.style.width = '100%';
    announce('ПОЖИРАТЕЛЬ ПЛОТИ', 'Он чувствует ваш страх', 2.4);
    AudioSys.bossAppear();
  }
  return m;
}

function updateMonsterHpBar(m) {
  if (!m.hpBar) return;
  const pct = clamp(m.hp / m.maxHp, 0, 1);
  const { canvas, ctx, tex } = m.hpBar.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(3,2,4,.82)';
  ctx.fillRect(1, 3, 126, 10);
  ctx.fillStyle = 'rgba(0,0,0,.9)';
  ctx.fillRect(1, 1, 126, 3);
  const grad = ctx.createLinearGradient(0, 0, 0, 16);
  grad.addColorStop(0, '#d94a45');
  grad.addColorStop(0.55, '#9a1f2a');
  grad.addColorStop(1, '#4a0c13');
  ctx.fillStyle = grad;
  ctx.fillRect(2, 4, 124 * pct, 8);
  ctx.strokeStyle = 'rgba(212,176,108,.34)';
  ctx.lineWidth = 1;
  ctx.strokeRect(1.5, 3.5, 125, 9);
  tex.needsUpdate = true;
  m.hpBar.visible = m.hp < m.maxHp && !m.dead;
}

function findNearestLivingPlayer(pos) {
  let best = null;
  let bestDist = Infinity;
  for (const p of G.players) {
    if (p.dead) continue;
    const d = Math.hypot(p.root.position.x - pos.x, p.root.position.z - pos.z);
    if (d < bestDist) {
      bestDist = d;
      best = p;
    }
  }
  return best;
}

function updateMonsters(dt) {
  // очередь спавна
  if (G.spawnQueue.length > 0) {
    G.spawnTimer -= dt;
    if (G.spawnTimer <= 0) {
      const alive = G.monsters.reduce((n, m) => n + (m.dead ? 0 : 1), 0);
      if (alive < 9) {
        const type = G.spawnQueue.shift();
        spawnMonster(type);
        G.spawnTimer = 0.68;
        updateObjective();
      }
    }
  }

  for (let i = G.monsters.length - 1; i >= 0; i--) {
    const m = G.monsters[i];
    updateMonster(m, dt);
    if (m.dead) {
      m.deathT -= dt;
      const t = 1 - clamp(m.deathT / 0.9, 0, 1);
      m.visual.rotation.z = lerp(0, Math.PI * 0.56, smoothstep(0, 0.6, t));
      m.visual.position.y = lerp(m.floorY, -0.55, smoothstep(0.3, 1, t));
      m.visual.scale.setScalar(Math.max(0.05, m.baseScale * (1 - t * 0.28)));
      if (m.deathT <= 0) {
        scene.remove(m.root);
        G.monsters.splice(i, 1);
      }
    }
  }

  // расталкивание
  for (let i = 0; i < G.monsters.length; i++) {
    const a = G.monsters[i];
    if (a.dead || a.spawnT > 0) continue;
    for (let j = i + 1; j < G.monsters.length; j++) {
      const b = G.monsters[j];
      if (b.dead || b.spawnT > 0) continue;
      let dx = b.root.position.x - a.root.position.x;
      let dz = b.root.position.z - a.root.position.z;
      let dist = Math.hypot(dx, dz);
      const min = (a.radius + b.radius) * 0.82;
      if (dist < 0.001) {
        dx = rand(-1, 1);
        dz = rand(-1, 1);
        dist = 1;
      }
      if (dist < min) {
        const push = (min - dist) * 0.5;
        const nx = dx / dist;
        const nz = dz / dist;
        a.root.position.x -= nx * push;
        a.root.position.z -= nz * push;
        b.root.position.x += nx * push;
        b.root.position.z += nz * push;
      }
    }
  }

  for (const m of G.monsters) {
    const r = Math.hypot(m.root.position.x, m.root.position.z);
    if (r > 35.5) {
      m.root.position.x = (m.root.position.x / r) * 35.5;
      m.root.position.z = (m.root.position.z / r) * 35.5;
    }
  }

  if (G.boss && !G.boss.dead) {
    ui.bossFill.style.width = `${clamp((G.boss.hp / G.boss.maxHp) * 100, 0, 100)}%`;
  }
}

function updateMonster(m, dt) {
  if (m.spawnT > 0) {
    m.spawnT -= dt;
    const t = 1 - clamp(m.spawnT / m.spawnMax, 0, 1);
    m.visual.scale.setScalar(m.baseScale * smoothstep(0, 1, t));
    m.visual.position.y = m.floorY + (1 - t) * 0.35;
    if (m.spawnT <= 0) {
      m.visual.scale.setScalar(m.baseScale);
      m.visual.position.y = m.floorY;
    }
    return;
  }
  if (m.dead) return;

  m.attackCd = Math.max(0, m.attackCd - dt);
  m.lunge = Math.max(0, m.lunge - dt);
  m.hitFlash = Math.max(0, m.hitFlash - dt);
  m.bobPhase += dt * (m.def.float ? 2.1 : 5.6);

  const target = findNearestLivingPlayer(m.root.position);
  if (!target) {
    m.visual.rotation.x = damp(m.visual.rotation.x, 0, 6, dt);
    m.visual.position.y = damp(m.visual.position.y, m.floorY + Math.sin(m.bobPhase) * 0.05, 6, dt);
    return;
  }

  const dx = target.root.position.x - m.root.position.x;
  const dz = target.root.position.z - m.root.position.z;
  const dist = Math.hypot(dx, dz) || 1;
  const nx = dx / dist;
  const nz = dz / dist;
  const desiredFacing = Math.atan2(nx, nz);
  m.root.rotation.y = angleLerp(m.root.rotation.y, desiredFacing, 1 - Math.exp(-7 * dt));

  // отталкивание от героя, чтобы не залезать в модель
  const minDist = m.radius + 0.55;
  if (dist < minDist) {
    m.root.position.x -= nx * (minDist - dist) * 0.6;
    m.root.position.z -= nz * (minDist - dist) * 0.6;
  }

  if (m.windup > 0) {
    // замах
    m.windup -= dt;
    m.visual.rotation.x = damp(m.visual.rotation.x, -0.35, 12, dt);
    m.eyes[0].scale.setScalar(1.7 + Math.sin(G.time * 20) * 0.25);
    m.eyes[1].scale.copy(m.eyes[0].scale);
    if (m.windup <= 0) {
      m.windup = 0;
      m.lunge = 0.24;
      m.attackCd = m.def.attackCd;
      if (!target.dead) {
        const curDist = Math.hypot(target.root.position.x - m.root.position.x, target.root.position.z - m.root.position.z);
        if (curDist < m.def.attackRange + 0.85) {
          hurtPlayer(target, m.damage, m.root.position);
        }
      }
    }
  } else if (m.attackCd <= 0 && dist < m.def.attackRange) {
    m.windup = m.def.windup;
    m.eyes[0].scale.setScalar(1.8);
    m.eyes[1].scale.setScalar(1.8);
  } else {
    if (dist > m.def.attackRange * 0.8) {
      const spd = m.speed * (m.hitFlash > 0 ? 0.55 : 1);
      m.root.position.x += nx * spd * dt;
      m.root.position.z += nz * spd * dt;
      m.walkPhase += dt * spd * 2.0;
    }
    m.visual.rotation.x = damp(m.visual.rotation.x, m.lunge > 0 ? 0.38 : 0, 9, dt);
    m.eyes[0].scale.setScalar(damp(m.eyes[0].scale.x, 1, 10, dt));
    m.eyes[1].scale.copy(m.eyes[0].scale);
  }

  // отбрасывание
  m.root.position.x += m.kb.x * dt;
  m.root.position.z += m.kb.z * dt;
  m.kb.multiplyScalar(Math.exp(-6.5 * dt));

  // походка и парение
  const bob = m.def.float ? 0.35 + Math.sin(m.bobPhase) * 0.12 : Math.sin(m.bobPhase) * 0.035;
  m.visual.position.y = damp(m.visual.position.y, bob, 8, dt);
  if (!m.def.float) {
    m.visual.rotation.z = Math.sin(m.walkPhase) * 0.055;
  } else {
    m.visual.rotation.z = Math.sin(m.bobPhase * 0.7) * 0.08;
  }
  const armSwing = Math.sin(m.walkPhase) * 0.4;
  m.arms[0].rotation.x = damp(m.arms[0].rotation.x, armSwing, 8, dt);
  m.arms[1].rotation.x = damp(m.arms[1].rotation.x, -armSwing, 8, dt);

  if (m.hitFlash > 0) {
    m.visual.scale.set(m.baseScale * 1.07, m.baseScale * 0.9, m.baseScale * 1.07);
  } else if (m.spawnT <= 0) {
    m.visual.scale.x = damp(m.visual.scale.x, m.baseScale, 12, dt);
    m.visual.scale.y = damp(m.visual.scale.y, m.baseScale, 12, dt);
    m.visual.scale.z = damp(m.visual.scale.z, m.baseScale, 12, dt);
  }
}

function damageMonster(m, dmg, p) {
  if (m.dead) return;
  m.hp -= dmg;
  m.hitFlash = 0.14;
  m.lunge = Math.max(m.lunge, 0.12);
  updateMonsterHpBar(m);
  const dx = m.root.position.x - p.root.position.x;
  const dz = m.root.position.z - p.root.position.z;
  const len = Math.hypot(dx, dz) || 1;
  const force = m.def.boss ? 1.2 : 4.3;
  m.kb.x += (dx / len) * force;
  m.kb.z += (dz / len) * force;

  showDamageNumber(
    m.root.position.clone().add(new THREE.Vector3(0, 1.65 * m.root.scale.y, 0)),
    `${Math.round(dmg)}`, p.index, 'enemy'
  );
  spawnBurst(
    m.root.position.clone().add(new THREE.Vector3(rand(-0.2, 0.2), 1.1 * m.root.scale.y, rand(-0.2, 0.2))),
    0x8d1c24, 7, 3.6, 0.45, 10
  );

  if (m.hp <= 0) killMonster(m, p);
}

function killMonster(m, killer) {
  if (m.dead) return;
  m.dead = true;
  m.deathT = 0.9;
  G.kills++;
  m.eyes[0].scale.setScalar(1);
  m.eyes[1].scale.setScalar(1);
  if (m.hpBar) m.hpBar.visible = false;
  if (m.eyeGlow) m.eyeGlow.visible = false;

  spawnBurst(m.root.position.clone().add(new THREE.Vector3(0, 1.2 * m.root.scale.y, 0)), 0x7d1720, 15, 5, 0.8, 9);
  spawnBurst(m.root.position.clone().add(new THREE.Vector3(0, 1.8 * m.root.scale.y, 0)), 0xb8d4ff, 7, 2.1, 1.35, -1.5);
  if (Math.random() < 0.32) spawnPickup(m.root.position.clone());

  AudioSys.enemyDeath(!!m.def.boss);

  if (m.def.boss) {
    if (G.boss === m) G.boss = null;
    ui.bossBar.classList.add('hidden');
    G.shake[0] = Math.max(G.shake[0], 1.1);
    G.shake[1] = Math.max(G.shake[1], 1.1);
    announce('ПОЖИРАТЕЛЬ ПОВЕРЖЕН', 'Врата открываются. Тьма ждёт.', 2.8);
  }

  updateHUD();
  updateObjective();
  checkLevelClear();
}

function buildLevelQueue(level) {
  const count = Math.min(4 + level * 2, 18);
  const queue = [];
  for (let i = 0; i < count; i++) {
    let type = 'ghoul';
    if (level >= 4 && i % 6 === 5) type = 'brute';
    else if (level >= 2 && i % 3 === 2) type = 'wraith';
    queue.push(type);
  }
  if (level % 3 === 0) queue.push('boss');
  return queue;
}

function clearMonsters() {
  for (const m of G.monsters) scene.remove(m.root);
  G.monsters.length = 0;
  G.boss = null;
  ui.bossBar.classList.add('hidden');
}

/* ---------------------------------------------------------------------------
   Кровавые сферы
   ------------------------------------------------------------------------- */
const pickupGeo = new THREE.IcosahedronGeometry(0.17, 0);
const pickupMat = new THREE.MeshStandardMaterial({
  color: 0xd42b37, emissive: 0xa50f1e, emissiveIntensity: 1.6, roughness: 0.28, metalness: 0.1,
});
const pickupHaloMat = new THREE.SpriteMaterial({
  map: redGlowTex, color: 0xff5360, transparent: true, opacity: 0.6,
  depthWrite: false, blending: THREE.AdditiveBlending,
});

function spawnPickup(pos) {
  if (G.pickups.length >= 6) {
    const old = G.pickups.shift();
    scene.remove(old.group);
  }
  const group = new THREE.Group();
  const orb = new THREE.Mesh(pickupGeo, pickupMat);
  orb.castShadow = false;
  const halo = new THREE.Sprite(pickupHaloMat.clone());
  halo.scale.set(1.3, 1.3, 1);
  group.add(orb, halo);
  group.position.set(pos.x, 0.65, pos.z);
  scene.add(group);
  G.pickups.push({
    group, orb, halo,
    life: 14,
    phase: rand(0, TAU),
    baseY: 0.65,
  });
}

function updatePickups(dt) {
  for (let i = G.pickups.length - 1; i >= 0; i--) {
    const it = G.pickups[i];
    it.life -= dt;
    it.phase += dt;
    it.group.position.y = it.baseY + Math.sin(it.phase * 2.2) * 0.12;
    it.orb.rotation.y += dt * 2.4;
    it.orb.rotation.x += dt * 1.1;
    it.halo.material.opacity = 0.42 + Math.sin(it.phase * 3) * 0.14;
    if (it.life < 2) it.group.visible = Math.sin(it.life * 14) > -0.2;

    let picked = false;
    for (const p of G.players) {
      if (p.dead || p.hp >= p.maxHp) continue;
      const d = Math.hypot(p.root.position.x - it.group.position.x, p.root.position.z - it.group.position.z);
      if (d < 1.35) {
        const heal = Math.min(18, p.maxHp - p.hp);
        p.hp += heal;
        showDamageNumber(
          p.root.position.clone().add(new THREE.Vector3(0, 2.3, 0)),
          `+${Math.round(heal)}`, p.index, 'heal'
        );
        spawnBurst(it.group.position.clone(), 0xb02a32, 10, 2.6, 0.6, -2);
        AudioSys.pickup();
        picked = true;
        updateHUD();
        break;
      }
    }

    if (picked || it.life <= 0) {
      scene.remove(it.group);
      G.pickups.splice(i, 1);
    }
  }
}

function clearPickups() {
  for (const it of G.pickups) scene.remove(it.group);
  G.pickups.length = 0;
}
