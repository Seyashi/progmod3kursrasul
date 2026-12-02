/* ============================================================================
   Управление, камеры, рендер, запуск
   ========================================================================== */

const KEY_BINDINGS = {
  KeyW: [0, 'up'], KeyS: [0, 'down'], KeyA: [0, 'left'], KeyD: [0, 'right'],
  Space: [0, 'attack'],
  ArrowUp: [1, 'up'], ArrowDown: [1, 'down'], ArrowLeft: [1, 'left'], ArrowRight: [1, 'right'],
  Enter: [1, 'attack'], NumpadEnter: [1, 'attack'],
};

const PREVENT_KEYS = new Set(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

function applyKey(code, down) {
  const bind = KEY_BINDINGS[code];
  if (!bind) return false;
  inputState[bind[0]][bind[1]] = down;
  return true;
}

window.addEventListener('keydown', (event) => {
  if (PREVENT_KEYS.has(event.code)) event.preventDefault();
  if (event.repeat) return;

  if (G.state === 'menu' && (event.code === 'Enter' || event.code === 'NumpadEnter' || event.code === 'Space')) {
    event.preventDefault();
    startGame();
    return;
  }
  if (G.state === 'gameover' && (event.code === 'Enter' || event.code === 'NumpadEnter')) {
    event.preventDefault();
    startGame();
    return;
  }

  applyKey(event.code, true);

  if (event.code === 'KeyP' || event.code === 'Escape') {
    if (G.state === 'playing' || G.state === 'paused') {
      event.preventDefault();
      togglePause();
    }
    return;
  }
  if (event.code === 'KeyM') {
    AudioSys.init();
    AudioSys.toggleMute();
  }
});

window.addEventListener('keyup', (event) => {
  applyKey(event.code, false);
});

window.addEventListener('blur', () => {
  resetInputs();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    resetInputs();
    if (G.state === 'playing') togglePause();
  }
});

/* ---------------------------------------------------------------------------
   Камеры
   ------------------------------------------------------------------------- */
function updateThirdPersonCamera(cam, p, dt, index) {
  const shake = G.shake[index];
  const sx = (Math.random() - 0.5) * shake * 0.85;
  const sz = (Math.random() - 0.5) * shake * 0.55;
  const targetX = p.root.position.x;
  const targetZ = p.root.position.z + 9.9;
  cam.position.x = damp(cam.position.x, targetX + sx, 5.4, dt);
  cam.position.z = damp(cam.position.z, targetZ + sz, 5.4, dt);
  cam.position.y = damp(cam.position.y, 8.4, 5.4, dt);
  cam.lookAt(p.root.position.x + sx * 0.35, 1.55, p.root.position.z + sz * 0.35);
}

function updateMenuCamera(dt) {
  const t = G.time;
  const radius = 27.5 + Math.sin(t * 0.07) * 2.5;
  const angle = t * 0.052 + 0.65;
  menuCamera.position.set(Math.cos(angle) * radius, 13.8 + Math.sin(t * 0.11) * 1.1, Math.sin(angle) * radius);
  menuCamera.lookAt(0, 1.3, 0);
  menuCamera.aspect = window.innerWidth / window.innerHeight;
  menuCamera.updateProjectionMatrix();
}

function updateMenuIdle(dt) {
  for (const p of G.players) {
    p.visual.position.y = Math.sin(G.time * 1.5 + p.index) * 0.014;
    p.cape.rotation.x = 0.12 + Math.sin(G.time * 1.2 + p.index) * 0.03;
    p.cape.rotation.z = Math.sin(G.time * 0.8 + p.index) * 0.03;
    p.swordPivot.rotation.y = p.swordIdle.y + Math.sin(G.time * 0.6 + p.index) * 0.03;
    p.ring.material.opacity = 0.28 + Math.sin(G.time * 2.2 + p.index) * 0.06;
  }
}

/* ---------------------------------------------------------------------------
   Рендер
   ------------------------------------------------------------------------- */
function renderFrame() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.shadowMap.needsUpdate = true;
  renderer.setScissorTest(true);

  if (G.state === 'menu') {
    menuCamera.aspect = w / h;
    menuCamera.updateProjectionMatrix();
    renderer.setViewport(0, 0, w, h);
    renderer.setScissor(0, 0, w, h);
    renderer.render(scene, menuCamera);
  } else {
    const half = Math.floor(w / 2);
    camera1.aspect = half / h;
    camera1.updateProjectionMatrix();
    camera2.aspect = (w - half) / h;
    camera2.updateProjectionMatrix();

    renderer.setViewport(0, 0, half, h);
    renderer.setScissor(0, 0, half, h);
    renderer.render(scene, camera1);

    renderer.setViewport(half, 0, w - half, h);
    renderer.setScissor(half, 0, w - half, h);
    renderer.render(scene, camera2);
  }
  renderer.setScissorTest(false);
}

/* ---------------------------------------------------------------------------
   Инициализация
   ------------------------------------------------------------------------- */
function bindButton(id, handler) {
  const btn = $(id);
  if (!btn) return;
  btn.addEventListener('click', (event) => {
    event.preventDefault();
    if (btn.blur) btn.blur();
    handler();
  });
}

function onResize() {
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
}

function init() {
  initWorld();
  initPlayers();

  camera1.position.set(G.players[0].root.position.x, 8.4, G.players[0].root.position.z + 9.9);
  camera2.position.set(G.players[1].root.position.x, 8.4, G.players[1].root.position.z + 9.9);

  bindButton('start-btn', startGame);
  bindButton('restart-btn', startGame);
  bindButton('resume-btn', togglePause);
  bindButton('pause-menu-btn', returnToMenu);
  bindButton('over-menu-btn', returnToMenu);

  window.addEventListener('resize', onResize);

  updateHUD();
  updateObjective();
  updateBestLabels();

  window.__GAME_READY__ = true;
  // Отладочный доступ: удобно проверять сцену, не трогая игровой код.
  window.__BERSERK__ = {
    G, scene, camera1, camera2, menuCamera, renderer, startGame, startLevel,
    spawnMonster, damageMonster, openPortal, togglePause, hurtPlayer,
  };
  requestAnimationFrame(animate);
}

let lastTime = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;
  G.time += dt;

  updateAmbient(dt);

  if (G.state === 'playing') {
    updateGame(dt);
  } else if (G.state === 'menu') {
    updateMenuIdle(dt);
    updateMenuCamera(dt);
  }

  if (G.state === 'playing' || G.state === 'transition') {
    updateThirdPersonCamera(camera1, G.players[0], dt, 0);
    updateThirdPersonCamera(camera2, G.players[1], dt, 1);
  }

  renderFrame();
}

init();
