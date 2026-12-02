/* ============================================================================
   Звук, интерфейс, волны, портал, состояния игры
   ========================================================================== */

const LEVEL_NAMES = [
  'Арена Теней', 'Сад Гниющих', 'Костяной Двор', 'Пепельная Цитадель',
  'Проклятый Колизей', 'Провал Бездны', 'Зал Мёртвых Королей', 'Кровавый Разлом',
  'Тронный Пик', 'Сердце Тьмы',
];

const AudioSys = (() => {
  let ctx = null;
  let master = null;
  let noiseBuf = null;
  let muted = false;

  function init() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.5;
      master.connect(ctx.destination);
      const len = Math.floor(ctx.sampleRate * 1.4);
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      startAmbience();
    } catch (e) {
      ctx = null;
    }
  }

  function ok() {
    return !!(ctx && !muted && ctx.state !== 'closed');
  }

  function tone(freq, freqEnd, dur, gain, type = 'sine', delay = 0) {
    if (!ok()) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), t0);
    if (freqEnd) osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  function hiss(dur, gain, freq, freqEnd, type = 'bandpass', delay = 0, q = 1) {
    if (!ok()) return;
    const t0 = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(freq, t0);
    if (freqEnd) filter.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t0 + dur);
    filter.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(master);
    src.start(t0);
    src.stop(t0 + dur + 0.05);
  }

  function startAmbience() {
    const bus = ctx.createGain();
    bus.gain.value = 0.09;
    bus.connect(master);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 180;
    filter.connect(bus);

    const o1 = ctx.createOscillator();
    o1.type = 'sine';
    o1.frequency.value = 43;
    const g1 = ctx.createGain();
    g1.gain.value = 0.38;
    o1.connect(g1);
    g1.connect(filter);
    o1.start();

    const o2 = ctx.createOscillator();
    o2.type = 'triangle';
    o2.frequency.value = 64.4;
    o2.detune.value = -7;
    const g2 = ctx.createGain();
    g2.gain.value = 0.18;
    o2.connect(g2);
    g2.connect(filter);
    o2.start();

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.06;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 80;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    const wind = ctx.createBufferSource();
    wind.buffer = noiseBuf;
    wind.loop = true;
    const wf = ctx.createBiquadFilter();
    wf.type = 'lowpass';
    wf.frequency.value = 420;
    const wg = ctx.createGain();
    wg.gain.value = 0.14;
    wind.connect(wf);
    wf.connect(wg);
    wg.connect(bus);
    wind.start();
  }

  function toggleMute() {
    muted = !muted;
    if (ctx && master) master.gain.value = muted ? 0 : 0.5;
    return muted;
  }

  return {
    init,
    toggleMute,
    isMuted: () => muted,
    swing(kind) {
      hiss(0.18, 0.11, kind === 'guts' ? 650 : 1050, 190, 'bandpass', 0, 1.1);
      tone(kind === 'guts' ? 135 : 195, 60, 0.15, 0.035, 'triangle');
    },
    hit(heavy) {
      hiss(0.08, 0.1, 2100, 600, 'highpass');
      tone(110, 42, 0.17, heavy ? 0.12 : 0.075, 'sine');
      if (heavy) hiss(0.16, 0.06, 900, 150, 'bandpass', 0.02);
    },
    hurt() {
      tone(165, 65, 0.22, 0.07, 'sawtooth');
      hiss(0.16, 0.07, 500, 160, 'lowpass');
    },
    enemyDeath(boss) {
      tone(155, 38, boss ? 0.75 : 0.4, boss ? 0.1 : 0.05, 'sawtooth');
      hiss(boss ? 0.7 : 0.35, 0.05, 700, 100, 'lowpass');
      if (boss) {
        tone(68, 28, 1.4, 0.12, 'sine', 0.1);
        hiss(1.2, 0.05, 300, 60, 'lowpass', 0.1);
      }
    },
    playerDown() {
      tone(115, 30, 0.9, 0.09, 'sawtooth');
      hiss(0.9, 0.05, 380, 70, 'lowpass');
    },
    revive() {
      [220, 294, 370, 440].forEach((f, i) => tone(f, f * 1.5, 0.45, 0.04, 'sine', i * 0.1));
      hiss(0.5, 0.03, 1200, 3000, 'bandpass', 0.1);
    },
    pickup() {
      tone(620, 880, 0.12, 0.045, 'sine');
      tone(880, 1240, 0.16, 0.035, 'sine', 0.08);
    },
    portal() {
      tone(90, 180, 1.1, 0.06, 'sine');
      tone(270, 540, 1.3, 0.025, 'triangle', 0.1);
      hiss(1.2, 0.045, 500, 3200, 'bandpass', 0.05, 0.6);
    },
    levelUp() {
      tone(98, 98, 1.2, 0.06, 'sine');
      tone(147, 146, 1.1, 0.035, 'sine', 0.03);
      hiss(0.8, 0.03, 300, 900, 'lowpass', 0.1);
    },
    bossAppear() {
      tone(55, 30, 1.5, 0.12, 'sine');
      hiss(1.3, 0.08, 260, 70, 'lowpass');
      tone(82, 41, 1.1, 0.05, 'sawtooth', 0.15);
    },
    gameOver() {
      tone(90, 24, 2.2, 0.1, 'sawtooth');
      tone(136, 32, 2.0, 0.045, 'sine', 0.15);
      hiss(1.6, 0.045, 300, 50, 'lowpass');
    },
  };
})();

/* ---------------------------------------------------------------------------
   HUD
   ------------------------------------------------------------------------- */
function updateBestLabels() {
  ui.bestScore.textContent = G.best > 0
    ? `Лучший результат: уровень ${roman(G.best)}`
    : 'Лучший результат: —';
}

function saveBest() {
  if (G.level > G.best) G.best = G.level;
  try {
    localStorage.setItem('berserk-two-fates-best', String(G.best));
  } catch (e) { /* ignore */ }
  updateBestLabels();
}

function updateHUD() {
  if (!G.players.length) return;
  ui.level.textContent = `УРОВЕНЬ ${roman(G.level)}`;
  ui.souls.textContent = String(G.kills);

  for (let i = 0; i < 2; i++) {
    const p = G.players[i];
    const pct = clamp((p.hp / p.maxHp) * 100, 0, 100);
    ui.hpFills[i].style.width = `${pct}%`;
    ui.hpTexts[i].textContent = `${Math.ceil(p.hp)} / ${p.maxHp}`;
    ui.huds[i].classList.toggle('dead', p.dead);

    let status = p.def.title;
    let note = '';
    if (p.dead) {
      status = 'ПАЛ';
      if (p.reviveTimer > 0) {
        note = `ВОЗРОЖДЕНИЕ ${Math.round((p.reviveTimer / 3) * 100)}%`;
      } else {
        note = 'ТОВАРИЩ МОЖЕТ ВОЗРОДИТЬ';
      }
    } else if (p.hp < p.maxHp * 0.3) {
      status = `${p.def.title} · РАНЕН`;
    } else if (p.invuln > 1.2) {
      status = `${p.def.title} · ЗАЩИЩЁН`;
    }
    ui.statuses[i].textContent = status;
    ui.reviveNotes[i].textContent = note;
  }
}

function updateObjective() {
  if (G.portalActive) {
    ui.objective.textContent = 'Врата открыты — войдите в портал';
    return;
  }
  const alive = G.monsters.reduce((n, m) => n + (m.dead ? 0 : 1), 0);
  const remaining = alive + G.spawnQueue.length;
  if (G.boss && !G.boss.dead) {
    ui.objective.textContent = `Порождений тьмы: ${remaining} · БОСС`;
  } else {
    ui.objective.textContent = `Порождений тьмы осталось: ${remaining}`;
  }
}

function removeDamageNumbers() {
  document.querySelectorAll('.dmg-num').forEach((el) => el.remove());
}

function clearBursts() {
  for (const b of G.bursts) {
    scene.remove(b.points);
    b.points.geometry.dispose();
    b.points.material.dispose();
  }
  G.bursts.length = 0;
}

/* ---------------------------------------------------------------------------
   Уровни и портал
   ------------------------------------------------------------------------- */
function startLevel(level, initial) {
  G.level = level;
  G.portalActive = false;
  G.portalProgress = 0;
  G.allDeadTimer = 0;
  G.spawnQueue = buildLevelQueue(level);
  G.spawnTimer = 1.1;

  clearMonsters();
  clearPickups();
  removeDamageNumbers();
  if (portalGroup) portalGroup.visible = false;
  ui.channel.classList.add('hidden');
  ui.bossBar.classList.add('hidden');

  resetPlayersForLevel(initial);
  saveBest();
  updateHUD();
  updateObjective();
  updateBestLabels();

  announce(`УРОВЕНЬ ${roman(level)}`, LEVEL_NAMES[(level - 1) % LEVEL_NAMES.length], 2.7);
  AudioSys.levelUp();
}

function openPortal() {
  if (G.portalActive || G.state !== 'playing') return;
  G.portalActive = true;
  G.portalProgress = 0;
  if (portalGroup) portalGroup.visible = true;
  ui.channel.classList.add('hidden');
  updateObjective();
  announce('ВРАТА ОТКРЫТЫ', 'Войдите в портал, чтобы спуститься глубже', 3.0);
  AudioSys.portal();
}

function checkLevelClear() {
  if (G.state !== 'playing' || G.portalActive) return;
  if (G.spawnQueue.length > 0) return;
  if (G.monsters.some((m) => !m.dead)) return;
  if (G.monsters.length === 0) return;
  openPortal();
}

function updatePortal(dt) {
  if (!G.portalActive) {
    if (!ui.channel.classList.contains('hidden')) ui.channel.classList.add('hidden');
    return;
  }
  let inside = false;
  for (const p of G.players) {
    if (p.dead) continue;
    const d = Math.hypot(p.root.position.x, p.root.position.z);
    if (d < 2.75) inside = true;
  }
  if (inside) G.portalProgress = Math.min(1.6, G.portalProgress + dt);
  else G.portalProgress = Math.max(0, G.portalProgress - dt * 1.6);

  if (G.portalProgress > 0.03) {
    ui.channel.classList.remove('hidden');
    const pct = Math.round((G.portalProgress / 1.6) * 100);
    ui.channelPct.textContent = `${pct}%`;
    ui.channelFill.style.width = `${pct}%`;
  } else {
    ui.channel.classList.add('hidden');
  }

  if (G.portalProgress >= 1.6) {
    beginTransition();
  }
}

function beginTransition() {
  if (G.state !== 'playing') return;
  G.state = 'transition';
  resetInputs();
  ui.channel.classList.add('hidden');
  ui.fade.classList.add('on');
  AudioSys.portal();
  const next = G.level + 1;
  setTimeout(() => {
    if (G.state !== 'transition') return;
    startLevel(next, false);
    G.state = 'playing';
    setTimeout(() => {
      if (G.state === 'playing') ui.fade.classList.remove('on');
    }, 260);
  }, 720);
}

/* ---------------------------------------------------------------------------
   Основной цикл игры
   ------------------------------------------------------------------------- */
function updateGame(dt) {
  updatePlayers(dt);
  updateMonsters(dt);
  updatePickups(dt);
  updatePortal(dt);
  G.hudTimer += dt;
  if (G.hudTimer >= 0.08) {
    updateHUD();
    G.hudTimer = 0;
  }

  G.shake[0] = Math.max(0, G.shake[0] - dt * 2.4);
  G.shake[1] = Math.max(0, G.shake[1] - dt * 2.4);

  if (!G.portalActive) checkLevelClear();

  const allDead = G.players.length === 2 && G.players.every((p) => p.dead);
  if (allDead) {
    G.allDeadTimer += dt;
    if (G.allDeadTimer > 1.7 && G.state === 'playing') showGameOver();
  } else {
    G.allDeadTimer = 0;
  }
}

/* ---------------------------------------------------------------------------
   Состояния
   ------------------------------------------------------------------------- */
function startGame() {
  AudioSys.init();
  clearMonsters();
  clearPickups();
  clearBursts();
  removeDamageNumbers();

  G.kills = 0;
  G.allDeadTimer = 0;
  G.portalActive = false;
  G.portalProgress = 0;
  G.gameoverShown = false;

  if (portalGroup) portalGroup.visible = false;
  ui.menu.classList.add('hidden');
  ui.gameover.classList.add('hidden');
  ui.pause.classList.add('hidden');
  ui.channel.classList.add('hidden');
  ui.fade.classList.remove('on');
  ui.msg.classList.remove('show');
  document.body.classList.remove('in-menu');

  G.state = 'playing';
  startLevel(1, true);
  resetInputs();
  updateHUD();
  updateObjective();
  updateBestLabels();

  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
}

function showGameOver() {
  if (G.state === 'gameover') return;
  G.state = 'gameover';
  resetInputs();
  G.allDeadTimer = 0;
  saveBest();
  AudioSys.gameOver();
  ui.overLevel.textContent = roman(G.level);
  ui.overKills.textContent = String(G.kills);
  ui.overBest.textContent = roman(G.best);
  ui.gameover.classList.remove('hidden');
  ui.pause.classList.add('hidden');
  ui.channel.classList.add('hidden');
  ui.msg.classList.remove('show');
}

function togglePause() {
  if (G.state === 'playing') {
    G.state = 'paused';
    resetInputs();
    ui.pause.classList.remove('hidden');
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  } else if (G.state === 'paused') {
    ui.pause.classList.add('hidden');
    G.state = 'playing';
    resetInputs();
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }
}

function returnToMenu() {
  G.state = 'menu';
  resetInputs();
  clearMonsters();
  clearPickups();
  clearBursts();
  removeDamageNumbers();
  G.portalActive = false;
  G.portalProgress = 0;
  G.kills = 0;
  G.level = 1;
  G.spawnQueue = [];
  G.spawnTimer = 0;
  G.allDeadTimer = 0;
  if (portalGroup) portalGroup.visible = false;
  ui.bossBar.classList.add('hidden');
  ui.channel.classList.add('hidden');
  ui.pause.classList.add('hidden');
  ui.gameover.classList.add('hidden');
  ui.menu.classList.remove('hidden');
  ui.fade.classList.remove('on');
  ui.msg.classList.remove('show');
  ui.vignettes[0].style.opacity = 0;
  ui.vignettes[1].style.opacity = 0;
  document.body.classList.add('in-menu');

  for (const p of G.players) {
    p.hp = p.maxHp;
  }
  resetPlayersForLevel(true);
  updateHUD();
  updateObjective();
  updateBestLabels();
}
