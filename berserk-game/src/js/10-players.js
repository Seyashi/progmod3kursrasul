/* ============================================================================
   Герои: портреты, модели, анимации, ближний бой
   ========================================================================== */

const PLAYER_DEFS = {
  guts: {
    name: 'ГАТС', title: 'ЧЁРНЫЙ МЕЧНИК',
    maxHp: 150, speed: 8.2, damage: 38, range: 3.45, arc: 2.35,
    cooldown: 0.64, attackDur: 0.44,
    accent: 0xff7b3d, accentCss: '#ff9a63',
    armor: 0x4d4a57, trim: 0x96754a, cloth: 0x3a2830,
    hair: 0x121016, skin: 0xc59b79, frame: 0x6d5434,
    swordLen: 3.05, swordWidth: 0.56,
    start: { x: -4.5, z: 8 },
  },
  griffith: {
    name: 'ГРИФФИТ', title: 'БЕЛЫЙ ЯСТРЕБ',
    maxHp: 125, speed: 9.1, damage: 26, range: 3.15, arc: 2.1,
    cooldown: 0.43, attackDur: 0.34,
    accent: 0x9ec7ff, accentCss: '#b9d8ff',
    armor: 0xa2aeba, trim: 0xc9a357, cloth: 0xc6ced8,
    hair: 0xdde3ea, skin: 0xe0c4ba, frame: 0x9b7f43,
    swordLen: 2.55, swordWidth: 0.15,
    start: { x: 4.5, z: 8 },
  },
};

/* ---------------------------------------------------------------------------
   Процедурные портреты (если нет готовых изображений в assets)
   ------------------------------------------------------------------------- */
function makePortraitCanvas(kind) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (kind === 'guts') drawGutsPortrait(ctx);
  else drawGriffithPortrait(ctx);
  return canvas;
}

function portraitVignette(ctx) {
  const v = ctx.createRadialGradient(256, 240, 150, 256, 260, 370);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(0.72, 'rgba(0,0,0,.14)');
  v.addColorStop(1, 'rgba(0,0,0,.7)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, 512, 512);
}

function drawGutsPortrait(ctx) {
  // фон
  const bg = ctx.createRadialGradient(245, 210, 30, 256, 256, 380);
  bg.addColorStop(0, '#432823');
  bg.addColorStop(0.4, '#1b1215');
  bg.addColorStop(1, '#050407');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);
  const haze = ctx.createRadialGradient(390, 110, 10, 390, 110, 240);
  haze.addColorStop(0, 'rgba(170,180,215,.14)');
  haze.addColorStop(1, 'rgba(100,110,150,0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, 512, 512);

  // огромный меч за спиной
  ctx.save();
  ctx.translate(420, 390);
  ctx.rotate(-0.62);
  const bladeGrad = ctx.createLinearGradient(-34, 0, 40, 0);
  bladeGrad.addColorStop(0, '#0a0b0f');
  bladeGrad.addColorStop(0.35, '#6e737d');
  bladeGrad.addColorStop(0.52, '#aeb4bd');
  bladeGrad.addColorStop(0.68, '#3a3c44');
  bladeGrad.addColorStop(1, '#0b0b0e');
  ctx.fillStyle = bladeGrad;
  ctx.beginPath();
  ctx.moveTo(-37, 60);
  ctx.lineTo(-32, -365);
  ctx.lineTo(0, -430);
  ctx.lineTo(34, -360);
  ctx.lineTo(40, 60);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#17141a';
  ctx.fillRect(-55, 48, 112, 56);
  ctx.fillStyle = '#4b3b2b';
  ctx.fillRect(-11, 100, 22, 170);
  ctx.restore();

  // плечи и плащ
  ctx.fillStyle = '#0b090d';
  ctx.beginPath();
  ctx.ellipse(256, 486, 258, 168, 0, 0, TAU);
  ctx.fill();

  // нагрудник
  const chest = ctx.createLinearGradient(140, 350, 390, 500);
  chest.addColorStop(0, '#3b3a43');
  chest.addColorStop(0.4, '#1b1a20');
  chest.addColorStop(1, '#09080b');
  ctx.fillStyle = chest;
  ctx.beginPath();
  ctx.moveTo(145, 430);
  ctx.quadraticCurveTo(256, 368, 367, 430);
  ctx.lineTo(405, 512);
  ctx.lineTo(107, 512);
  ctx.closePath();
  ctx.fill();

  // наплечники
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(256 + side * 150, 438);
    ctx.rotate(side * 0.12);
    const pg = ctx.createLinearGradient(-70, -40, 70, 70);
    pg.addColorStop(0, '#50505b');
    pg.addColorStop(0.45, '#222228');
    pg.addColorStop(1, '#08080b');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.moveTo(-76, 8);
    ctx.quadraticCurveTo(-55, -58, 28, -48);
    ctx.quadraticCurveTo(84, -28, 72, 40);
    ctx.quadraticCurveTo(12, 20, -76, 8);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(160,145,120,.16)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  // шея
  const neck = ctx.createLinearGradient(210, 290, 305, 380);
  neck.addColorStop(0, '#c89e7d');
  neck.addColorStop(0.55, '#8d624a');
  neck.addColorStop(1, '#4d3126');
  ctx.fillStyle = neck;
  ctx.beginPath();
  ctx.moveTo(213, 276);
  ctx.lineTo(300, 276);
  ctx.lineTo(320, 372);
  ctx.quadraticCurveTo(256, 405, 192, 372);
  ctx.closePath();
  ctx.fill();

  // волосы — масса за головой
  ctx.fillStyle = '#0a090d';
  ctx.beginPath();
  ctx.moveTo(142, 250);
  ctx.quadraticCurveTo(108, 116, 202, 84);
  ctx.quadraticCurveTo(328, 42, 390, 150);
  ctx.lineTo(370, 268);
  ctx.quadraticCurveTo(342, 220, 318, 190);
  ctx.lineTo(192, 190);
  ctx.quadraticCurveTo(168, 226, 142, 250);
  ctx.closePath();
  ctx.fill();

  // лицо
  const skin = ctx.createLinearGradient(160, 160, 350, 340);
  skin.addColorStop(0, '#d6ac8a');
  skin.addColorStop(0.42, '#bc8e6d');
  skin.addColorStop(0.75, '#8a5f47');
  skin.addColorStop(1, '#5d3d2e');
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.moveTo(178, 158);
  ctx.quadraticCurveTo(210, 108, 262, 108);
  ctx.quadraticCurveTo(325, 108, 340, 168);
  ctx.quadraticCurveTo(354, 250, 326, 307);
  ctx.quadraticCurveTo(302, 355, 256, 366);
  ctx.quadraticCurveTo(206, 355, 181, 305);
  ctx.quadraticCurveTo(160, 248, 178, 158);
  ctx.closePath();
  ctx.fill();

  // уши
  ctx.fillStyle = '#a7775a';
  ctx.beginPath();
  ctx.ellipse(170, 234, 15, 34, -0.15, 0, TAU);
  ctx.ellipse(344, 234, 15, 34, 0.15, 0, TAU);
  ctx.fill();

  // тени скул и лба
  const shadow = ctx.createRadialGradient(318, 280, 10, 318, 280, 130);
  shadow.addColorStop(0, 'rgba(40,20,14,.5)');
  shadow.addColorStop(1, 'rgba(40,20,14,0)');
  ctx.fillStyle = shadow;
  ctx.fillRect(160, 110, 220, 280);
  ctx.fillStyle = 'rgba(255,220,180,.12)';
  ctx.beginPath();
  ctx.ellipse(220, 195, 26, 46, 0.35, 0, TAU);
  ctx.fill();

  // брови
  ctx.strokeStyle = '#191114';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(189, 200);
  ctx.quadraticCurveTo(217, 187, 243, 196);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(275, 196);
  ctx.quadraticCurveTo(306, 184, 330, 204);
  ctx.stroke();

  // правый (для зрителя) глаз
  ctx.fillStyle = '#e8d8c4';
  ctx.beginPath();
  ctx.ellipse(298, 225, 26, 15, 0.04, 0, TAU);
  ctx.fill();
  const iris = ctx.createRadialGradient(300, 226, 2, 300, 226, 11);
  iris.addColorStop(0, '#e5a74c');
  iris.addColorStop(0.65, '#8b521d');
  iris.addColorStop(1, '#2b1608');
  ctx.fillStyle = iris;
  ctx.beginPath();
  ctx.arc(300, 226, 10.5, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#080605';
  ctx.beginPath();
  ctx.arc(300, 226, 4.4, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(30,18,14,.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(298, 225, 26, 3.3, 6.1);
  ctx.stroke();

  // левый глаз — шрам и бельмо
  const blind = ctx.createRadialGradient(213, 225, 1, 213, 225, 18);
  blind.addColorStop(0, '#d8cec0');
  blind.addColorStop(0.55, '#a9988c');
  blind.addColorStop(1, '#6f5647');
  ctx.fillStyle = blind;
  ctx.beginPath();
  ctx.ellipse(214, 226, 24, 14, -0.06, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(80,60,50,.55)';
  ctx.beginPath();
  ctx.arc(214, 226, 9.5, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(42,26,20,.72)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(192, 224);
  ctx.lineTo(237, 228);
  ctx.stroke();

  // глубокий шрам
  ctx.strokeStyle = 'rgba(92,38,33,.9)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(248, 130);
  ctx.quadraticCurveTo(232, 186, 214, 218);
  ctx.quadraticCurveTo(194, 258, 208, 300);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(230,174,146,.32)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(252, 134);
  ctx.quadraticCurveTo(237, 186, 219, 218);
  ctx.stroke();

  // нос
  ctx.strokeStyle = 'rgba(65,38,28,.55)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(259, 227);
  ctx.quadraticCurveTo(245, 262, 255, 272);
  ctx.quadraticCurveTo(266, 280, 277, 273);
  ctx.stroke();
  ctx.fillStyle = 'rgba(40,22,16,.5)';
  ctx.beginPath();
  ctx.ellipse(243, 269, 6, 4, 0.2, 0, TAU);
  ctx.ellipse(272, 269, 6, 4, -0.2, 0, TAU);
  ctx.fill();

  // рот и щетина
  ctx.strokeStyle = '#4a2b23';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(218, 317);
  ctx.quadraticCurveTo(254, 326, 298, 312);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(40,22,18,.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(240, 311);
  ctx.lineTo(262, 313);
  ctx.stroke();
  ctx.fillStyle = 'rgba(45,28,22,.35)';
  for (let i = 0; i < 180; i++) {
    const x = rand(188, 326);
    const y = rand(300, 355);
    if (Math.abs(x - 256) < 48 && y < 329) continue;
    ctx.fillRect(x, y, rand(1, 3), rand(1, 2.5));
  }

  // кровавый след
  ctx.strokeStyle = 'rgba(95,17,22,.42)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(320, 280);
  ctx.quadraticCurveTo(310, 310, 319, 330);
  ctx.stroke();

  // чёлка
  ctx.fillStyle = '#09080c';
  ctx.beginPath();
  ctx.moveTo(158, 195);
  ctx.lineTo(176, 122);
  ctx.lineTo(198, 168);
  ctx.lineTo(219, 100);
  ctx.lineTo(244, 158);
  ctx.lineTo(268, 94);
  ctx.lineTo(290, 160);
  ctx.lineTo(318, 110);
  ctx.lineTo(334, 172);
  ctx.lineTo(354, 146);
  ctx.lineTo(348, 208);
  ctx.quadraticCurveTo(300, 166, 256, 170);
  ctx.quadraticCurveTo(206, 170, 174, 214);
  ctx.closePath();
  ctx.fill();

  // пряди у висков
  ctx.strokeStyle = '#0b0a0e';
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(182, 190);
  ctx.lineTo(166, 292);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(335, 190);
  ctx.lineTo(350, 280);
  ctx.stroke();

  // воротник
  ctx.fillStyle = '#131116';
  ctx.beginPath();
  ctx.moveTo(150, 470);
  ctx.quadraticCurveTo(195, 388, 256, 395);
  ctx.quadraticCurveTo(318, 388, 362, 470);
  ctx.lineTo(406, 512);
  ctx.lineTo(106, 512);
  ctx.closePath();
  ctx.fill();

  portraitVignette(ctx);
}

function drawGriffithPortrait(ctx) {
  // фон
  const bg = ctx.createRadialGradient(256, 190, 20, 256, 250, 390);
  bg.addColorStop(0, '#4a5d78');
  bg.addColorStop(0.4, '#1c2431');
  bg.addColorStop(1, '#05060a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // лунный ореол
  const halo = ctx.createRadialGradient(256, 180, 30, 256, 200, 250);
  halo.addColorStop(0, 'rgba(210,225,250,.23)');
  halo.addColorStop(0.55, 'rgba(150,175,220,.08)');
  halo.addColorStop(1, 'rgba(100,120,170,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, 512, 512);

  // пыль
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(220,230,255,${rand(0.05, 0.3)})`;
    ctx.beginPath();
    ctx.arc(rand(30, 480), rand(30, 420), rand(0.5, 2.2), 0, TAU);
    ctx.fill();
  }

  // длинные волосы за фигурой
  const hairBack = ctx.createLinearGradient(140, 100, 380, 480);
  hairBack.addColorStop(0, '#f2f3f7');
  hairBack.addColorStop(0.4, '#d6dae2');
  hairBack.addColorStop(0.75, '#9299a9');
  hairBack.addColorStop(1, '#5b6070');
  ctx.fillStyle = hairBack;
  ctx.beginPath();
  ctx.moveTo(256, 84);
  ctx.quadraticCurveTo(380, 88, 402, 216);
  ctx.quadraticCurveTo(430, 344, 388, 470);
  ctx.quadraticCurveTo(356, 420, 342, 350);
  ctx.quadraticCurveTo(330, 430, 300, 476);
  ctx.quadraticCurveTo(278, 400, 268, 350);
  ctx.quadraticCurveTo(248, 424, 216, 480);
  ctx.quadraticCurveTo(188, 404, 184, 344);
  ctx.quadraticCurveTo(160, 410, 126, 466);
  ctx.quadraticCurveTo(92, 340, 118, 214);
  ctx.quadraticCurveTo(140, 96, 256, 84);
  ctx.closePath();
  ctx.fill();

  // плащ из белых перьев
  ctx.fillStyle = '#10141c';
  ctx.beginPath();
  ctx.ellipse(256, 500, 260, 176, 0, 0, TAU);
  ctx.fill();
  for (let i = 0; i < 26; i++) {
    const side = i < 13 ? -1 : 1;
    const idx = i % 13;
    const x = 256 + side * (90 + idx * 11);
    const y = 470 - idx * 7;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(side * (0.4 + idx * 0.03));
    const fg = ctx.createLinearGradient(0, -40, 0, 40);
    fg.addColorStop(0, 'rgba(250,250,250,.9)');
    fg.addColorStop(0.7, 'rgba(200,206,216,.55)');
    fg.addColorStop(1, 'rgba(140,148,164,0)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.ellipse(0, 0, 16, 54, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  // шея
  const neck = ctx.createLinearGradient(222, 300, 300, 390);
  neck.addColorStop(0, '#f2e3da');
  neck.addColorStop(0.6, '#d7b9ae');
  neck.addColorStop(1, '#8f6a62');
  ctx.fillStyle = neck;
  ctx.beginPath();
  ctx.moveTo(222, 286);
  ctx.lineTo(298, 286);
  ctx.lineTo(310, 388);
  ctx.quadraticCurveTo(256, 408, 202, 386);
  ctx.closePath();
  ctx.fill();

  // высокий воротник и доспех
  const armor = ctx.createLinearGradient(160, 390, 360, 512);
  armor.addColorStop(0, '#e9ecf1');
  armor.addColorStop(0.45, '#aab4c1');
  armor.addColorStop(1, '#424b59');
  ctx.fillStyle = armor;
  ctx.beginPath();
  ctx.moveTo(170, 512);
  ctx.lineTo(188, 410);
  ctx.quadraticCurveTo(224, 370, 256, 398);
  ctx.quadraticCurveTo(292, 370, 328, 410);
  ctx.lineTo(348, 512);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(206,174,94,.75)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(198, 438);
  ctx.quadraticCurveTo(256, 468, 320, 436);
  ctx.stroke();
  ctx.fillStyle = 'rgba(218,187,104,.85)';
  ctx.beginPath();
  ctx.save();
  ctx.translate(256, 464);
  ctx.rotate(Math.PI / 4);
  ctx.fillRect(-9, -9, 18, 18);
  ctx.restore();

  // лицо
  const skin = ctx.createLinearGradient(185, 140, 330, 330);
  skin.addColorStop(0, '#f6e9e0');
  skin.addColorStop(0.55, '#e3cbc1');
  skin.addColorStop(1, '#a9857d');
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.moveTo(194, 168);
  ctx.quadraticCurveTo(218, 120, 256, 118);
  ctx.quadraticCurveTo(302, 118, 320, 172);
  ctx.quadraticCurveTo(338, 248, 316, 300);
  ctx.quadraticCurveTo(294, 350, 256, 358);
  ctx.quadraticCurveTo(216, 349, 196, 298);
  ctx.quadraticCurveTo(176, 240, 194, 168);
  ctx.closePath();
  ctx.fill();

  // мягкие тени
  const sh = ctx.createRadialGradient(312, 275, 8, 312, 275, 114);
  sh.addColorStop(0, 'rgba(100,65,60,.28)');
  sh.addColorStop(1, 'rgba(100,65,60,0)');
  ctx.fillStyle = sh;
  ctx.fillRect(180, 120, 180, 260);
  ctx.fillStyle = 'rgba(255,245,235,.22)';
  ctx.beginPath();
  ctx.ellipse(220, 215, 22, 48, 0.32, 0, TAU);
  ctx.fill();

  // уши
  ctx.fillStyle = '#dcbfb4';
  ctx.beginPath();
  ctx.ellipse(186, 242, 11, 27, -0.1, 0, TAU);
  ctx.ellipse(326, 242, 11, 27, 0.1, 0, TAU);
  ctx.fill();

  // брови
  ctx.strokeStyle = '#a99b96';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(208, 208);
  ctx.quadraticCurveTo(226, 201, 246, 207);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(268, 207);
  ctx.quadraticCurveTo(288, 200, 308, 209);
  ctx.stroke();

  // глаза
  for (const [ex, dir] of [[226, 1], [286, -1]]) {
    ctx.fillStyle = '#f7f4ef';
    ctx.beginPath();
    ctx.ellipse(ex, 229, 20, 10, 0.02 * dir, 0, TAU);
    ctx.fill();
    const iris = ctx.createRadialGradient(ex, 229, 1, ex, 229, 8);
    iris.addColorStop(0, '#bfe1ff');
    iris.addColorStop(0.5, '#6498ce');
    iris.addColorStop(1, '#253f60');
    ctx.fillStyle = iris;
    ctx.beginPath();
    ctx.arc(ex, 229, 7.5, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#0b1622';
    ctx.beginPath();
    ctx.arc(ex, 229, 3.2, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    ctx.beginPath();
    ctx.arc(ex - 2, 226, 1.6, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(80,64,64,.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ex, 230, 21, 3.3, 6.1);
    ctx.stroke();
  }

  // нос
  ctx.strokeStyle = 'rgba(150,105,96,.5)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(256, 235);
  ctx.quadraticCurveTo(250, 262, 254, 272);
  ctx.quadraticCurveTo(260, 276, 264, 273);
  ctx.stroke();
  ctx.fillStyle = 'rgba(130,85,80,.22)';
  ctx.beginPath();
  ctx.ellipse(250, 273, 4, 2.5, 0, 0, TAU);
  ctx.fill();

  // губы — едва заметная улыбка
  const lips = ctx.createLinearGradient(236, 305, 276, 315);
  lips.addColorStop(0, '#b97f7c');
  lips.addColorStop(0.5, '#d5a09a');
  lips.addColorStop(1, '#9f6968');
  ctx.fillStyle = lips;
  ctx.beginPath();
  ctx.moveTo(233, 309);
  ctx.quadraticCurveTo(256, 300, 281, 308);
  ctx.quadraticCurveTo(260, 321, 233, 309);
  ctx.fill();
  ctx.strokeStyle = 'rgba(95,55,55,.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(236, 309);
  ctx.quadraticCurveTo(256, 306, 276, 309);
  ctx.stroke();

  // волосы спереди
  const hairFront = ctx.createLinearGradient(150, 80, 360, 260);
  hairFront.addColorStop(0, '#ffffff');
  hairFront.addColorStop(0.35, '#e8ebf0');
  hairFront.addColorStop(0.72, '#b8c0cc');
  hairFront.addColorStop(1, '#7e8492');
  ctx.fillStyle = hairFront;
  ctx.beginPath();
  ctx.moveTo(182, 250);
  ctx.quadraticCurveTo(150, 128, 228, 92);
  ctx.quadraticCurveTo(296, 64, 344, 128);
  ctx.quadraticCurveTo(362, 170, 342, 208);
  ctx.quadraticCurveTo(326, 162, 296, 162);
  ctx.lineTo(270, 198);
  ctx.quadraticCurveTo(252, 160, 226, 150);
  ctx.quadraticCurveTo(210, 190, 196, 250);
  ctx.closePath();
  ctx.fill();

  // длинные пряди по сторонам лица
  ctx.strokeStyle = 'rgba(236,239,244,.9)';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(186, 170);
  ctx.quadraticCurveTo(160, 270, 176, 392);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(326, 170);
  ctx.quadraticCurveTo(350, 276, 334, 402);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(160,169,185,.55)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(176, 210);
  ctx.quadraticCurveTo(164, 300, 174, 380);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(336, 210);
  ctx.quadraticCurveTo(348, 304, 338, 386);
  ctx.stroke();

  // тонкий золотой обруч
  ctx.strokeStyle = 'rgba(221,186,101,.85)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(204, 171);
  ctx.quadraticCurveTo(256, 150, 310, 172);
  ctx.stroke();
  ctx.fillStyle = '#d9b763';
  ctx.beginPath();
  ctx.save();
  ctx.translate(256, 157);
  ctx.rotate(Math.PI / 4);
  ctx.fillRect(-4, -4, 8, 8);
  ctx.restore();
  ctx.fillStyle = 'rgba(165,214,255,.95)';
  ctx.beginPath();
  ctx.arc(256, 157, 2.8, 0, TAU);
  ctx.fill();

  portraitVignette(ctx);
}

const portraitCanvas = {};
const portraitSrc = {};
const faceSrc = {};

function preparePortraits() {
  for (const kind of ['guts', 'griffith']) {
    if (FACE[kind]) {
      portraitSrc[kind] = FACE[kind];
      faceSrc[kind] = FACE[`${kind}Face`] || FACE[kind];
      continue;
    }
    const canvas = makePortraitCanvas(kind);
    portraitCanvas[kind] = canvas;
    portraitSrc[kind] = canvas.toDataURL('image/jpeg', 0.94);
    const faceCanvas = document.createElement('canvas');
    faceCanvas.width = 256;
    faceCanvas.height = 256;
    const fctx = faceCanvas.getContext('2d');
    const crop = kind === 'guts'
      ? { x: 145, y: 66, w: 225, h: 260 }
      : { x: 122, y: 62, w: 268, h: 306 };
    fctx.drawImage(canvas, crop.x, crop.y, crop.w, crop.h, 0, 0, 256, 256);
    faceSrc[kind] = faceCanvas.toDataURL('image/jpeg', 0.94);
  }
  ui.menuPortraits[0].src = portraitSrc.guts;
  ui.menuPortraits[1].src = portraitSrc.griffith;
  ui.hudPortraits[0].src = portraitSrc.guts;
  ui.hudPortraits[1].src = portraitSrc.griffith;
}

preparePortraits();

const faceTexture = {};
const facePlaneMaterial = {};
for (const kind of ['guts', 'griffith']) {
  const tex = new THREE.TextureLoader().load(faceSrc[kind]);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  faceTexture[kind] = tex;
  facePlaneMaterial[kind] = new THREE.MeshStandardMaterial({
    map: tex,
    color: 0xa8a8a8,
    emissive: 0xffffff,
    emissiveMap: tex,
    emissiveIntensity: 0.05,
    roughness: 0.85,
    metalness: 0.02,
  });
}

/* ---------------------------------------------------------------------------
   Модели героев
   ------------------------------------------------------------------------- */
function makeNameSprite(text, color) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 512, 128);
  ctx.font = '700 52px Cinzel, Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,.95)';
  ctx.shadowBlur = 18;
  ctx.fillStyle = color;
  ctx.fillText(text, 256, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.5, depthTest: true, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.7, 0.68, 1);
  sprite.position.y = 4.0;
  sprite.renderOrder = 30;
  return sprite;
}

function makeSlashGeometry(inner, outer, arc, segments = 22) {
  const positions = [];
  for (let i = 0; i < segments; i++) {
    const a0 = -arc / 2 + (arc * i) / segments;
    const a1 = -arc / 2 + (arc * (i + 1)) / segments;
    const p = (r, a) => [Math.sin(a) * r, 0, Math.cos(a) * r];
    const i0 = p(inner, a0);
    const o0 = p(outer, a0);
    const i1 = p(inner, a1);
    const o1 = p(outer, a1);
    positions.push(...i0, ...o0, ...i1, ...o0, ...o1, ...i1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  return geo;
}

function buildSword(d, kind) {
  const group = new THREE.Group();
  const bladeMat = new THREE.MeshStandardMaterial({
    color: kind === 'guts' ? 0xaeb5c0 : 0xd4dbe6,
    metalness: 0.55, roughness: kind === 'guts' ? 0.36 : 0.24,
    emissive: 0x2a2f3a, emissiveIntensity: 0.85,
  });
  const hiltMat = new THREE.MeshStandardMaterial({ color: 0x2b2118, roughness: 0.8 });
  const guardMat = new THREE.MeshStandardMaterial({ color: d.trim, metalness: 0.85, roughness: 0.35 });

  const handle = mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.36, 7), hiltMat, 0, 0.18, 0);
  const pommel = mesh(new THREE.SphereGeometry(0.075, 7, 6), guardMat, 0, -0.02, 0);
  const guard = mesh(new THREE.BoxGeometry(kind === 'guts' ? 0.58 : 0.3, 0.08, 0.16), guardMat, 0, 0.36, 0);
  const blade = mesh(new THREE.BoxGeometry(d.swordWidth, d.swordLen, 0.085), bladeMat, 0, 0.36 + d.swordLen / 2, 0);
  group.add(handle, pommel, guard, blade);

  if (kind === 'guts') {
    const fuller = mesh(new THREE.BoxGeometry(0.08, d.swordLen * 0.72, 0.012),
      new THREE.MeshStandardMaterial({ color: 0x2b2e35, metalness: 0.7, roughness: 0.5 }),
      0, 0.42 + d.swordLen / 2, 0.05);
    group.add(fuller);
    const notch = mesh(new THREE.BoxGeometry(0.14, 0.18, 0.11), new THREE.MeshStandardMaterial({ color: 0x6f757e, metalness: 0.9, roughness: 0.4 }), 0.2, 0.4 + d.swordLen * 0.68, 0);
    group.add(notch);
  } else {
    const tip = mesh(new THREE.ConeGeometry(0.09, 0.34, 4), bladeMat, 0, 0.36 + d.swordLen + 0.1, 0);
    tip.scale.set(0.85, 1, 0.48);
    group.add(tip);
  }
  return group;
}

function makeCape(kind, color) {
  const width = kind === 'guts' ? 0.92 : 0.86;
  const length = kind === 'guts' ? 1.38 : 1.22;
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0);
  shape.lineTo(width / 2, 0);
  shape.lineTo(width * 0.42, -length * 0.62);
  shape.lineTo(width * 0.34, -length * 0.9);
  shape.lineTo(width * 0.26, -length * 0.82);
  shape.lineTo(width * 0.18, -length * 1.02);
  shape.lineTo(width * 0.05, -length * 0.88);
  shape.lineTo(-width * 0.08, -length * 0.98);
  shape.lineTo(-width * 0.2, -length * 0.84);
  shape.lineTo(-width * 0.32, -length * 0.95);
  shape.lineTo(-width * 0.4, -length * 0.66);
  shape.closePath();
  const geo = new THREE.ShapeGeometry(shape);
  const mat = new THREE.MeshStandardMaterial({
    color, roughness: 0.92, metalness: 0.02, side: THREE.DoubleSide,
    emissive: kind === 'guts' ? 0x140d11 : 0x1a1e24, emissiveIntensity: 0.4,
  });
  const cape = new THREE.Mesh(geo, mat);
  cape.castShadow = true;
  cape.position.set(0, 2.08, -0.34);
  cape.rotation.x = 0.12;
  return cape;
}

function buildPlayer(kind, index) {
  const d = PLAYER_DEFS[kind];
  const root = new THREE.Group();
  root.position.set(d.start.x, 0, d.start.z);
  root.rotation.y = Math.PI;
  root.scale.setScalar(kind === 'guts' ? 1.06 : 1.0);
  const visual = new THREE.Group();
  // Чуть вытягиваем силуэт: меньше «чиби», больше сурового воина.
  visual.scale.set(0.84, 1.14, 0.84);
  root.add(visual);

  const armorMat = new THREE.MeshStandardMaterial({
    color: d.armor, metalness: 0.62, roughness: 0.42,
    emissive: kind === 'guts' ? 0x0c0a0d : 0x11151c, emissiveIntensity: kind === 'guts' ? 0.55 : 0.28,
  });
  const trimMat = new THREE.MeshStandardMaterial({ color: d.trim, metalness: 0.87, roughness: 0.3 });
  const clothMat = new THREE.MeshStandardMaterial({ color: d.cloth, metalness: 0.03, roughness: 0.95 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x131116, metalness: 0.3, roughness: 0.75 });
  const skinMat = new THREE.MeshStandardMaterial({ color: d.skin, metalness: 0, roughness: 0.72 });
  const hairMat = new THREE.MeshStandardMaterial({ color: d.hair, metalness: 0.06, roughness: 0.78 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0c0b10, metalness: 0.2, roughness: 0.9 });

  // ноги
  const legs = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.19, 0.94, 0);
    const thigh = mesh(new THREE.CapsuleGeometry(0.145, 0.48, 4, 8), clothMat, 0, -0.33, 0);
    const boot = mesh(new THREE.BoxGeometry(0.27, 0.2, 0.43), bootMat, 0, -0.76, 0.07);
    const knee = mesh(new THREE.SphereGeometry(0.14, 8, 6), armorMat, 0, -0.3, 0.11);
    knee.scale.set(1, 1.2, 1);
    pivot.add(thigh, boot, knee);
    visual.add(pivot);
    legs.push(pivot);
  }

  // нижняя часть доспеха
  const skirt = mesh(new THREE.CylinderGeometry(0.4, 0.55, 0.52, 9, 1, true), kind === 'guts' ? clothMat : armorMat, 0, 0.84, 0);
  visual.add(skirt);
  const belt = mesh(new THREE.BoxGeometry(0.8, 0.12, 0.5), trimMat, 0, 1.06, 0);
  visual.add(belt);
  if (kind === 'guts') {
    const buckle = mesh(new THREE.BoxGeometry(0.14, 0.14, 0.06), trimMat, 0, 1.06, 0.27);
    buckle.rotation.z = Math.PI / 4;
    visual.add(buckle);
  } else {
    const brooch = mesh(new THREE.OctahedronGeometry(0.11, 0), trimMat, 0, 1.52, 0.4);
    visual.add(brooch);
  }

  // торс
  const torso = mesh(new THREE.CapsuleGeometry(0.34, 0.64, 5, 12), armorMat, 0, 1.52, 0);
  visual.add(torso);
  const chestPlate = mesh(new THREE.BoxGeometry(0.5, 0.55, 0.2), kind === 'guts' ? darkMat : armorMat, 0, 1.56, 0.28);
  chestPlate.rotation.x = -0.04;
  visual.add(chestPlate);

  // плечи
  for (const side of [-1, 1]) {
    const pad = mesh(new THREE.SphereGeometry(0.28, 10, 8), armorMat, side * 0.46, 1.9, 0);
    pad.scale.set(1.15, 0.72, 1.05);
    visual.add(pad);
    if (kind === 'guts') {
      const spike = mesh(new THREE.ConeGeometry(0.1, 0.3, 5), trimMat, side * 0.6, 2.02, 0);
      spike.rotation.z = side * -0.7;
      visual.add(spike);
    }
  }

  // левая рука
  const armL = new THREE.Group();
  armL.position.set(-0.51, 1.9, 0);
  const upperArm = mesh(new THREE.CapsuleGeometry(0.1, 0.4, 4, 8), kind === 'guts' ? clothMat : armorMat, 0, -0.28, 0);
  const hand = mesh(new THREE.SphereGeometry(0.1, 8, 6), skinMat, 0, -0.55, 0.02);
  armL.add(upperArm, hand);
  visual.add(armL);

  // правая рука с оружием
  const swordPivot = new THREE.Group();
  swordPivot.position.set(0.51, 1.9, 0.02);
  const armR = mesh(new THREE.CapsuleGeometry(0.105, 0.4, 4, 8), kind === 'guts' ? clothMat : armorMat, 0, -0.27, 0);
  const handR = mesh(new THREE.SphereGeometry(0.105, 8, 6), skinMat, 0, -0.55, 0.02);
  const sword = buildSword(d, kind);
  sword.position.set(0, -0.58, 0.02);
  swordPivot.add(armR, handR, sword);
  visual.add(swordPivot);
  const swordIdle = kind === 'guts'
    ? { x: -0.85, y: 0.5, z: -0.35 }
    : { x: -0.6, y: 0.28, z: -0.28 };
  swordPivot.rotation.set(swordIdle.x, swordIdle.y, swordIdle.z);

  // голова
  const headGroup = new THREE.Group();
  headGroup.position.y = 2.37;
  headGroup.scale.setScalar(0.9);
  const head = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.8, 0.56),
    [skinMat, skinMat, hairMat, skinMat, darkMat, hairMat]
  );
  head.castShadow = true;
  head.receiveShadow = true;
  headGroup.add(head);

  const earGeo = new THREE.SphereGeometry(0.075, 8, 6);
  const earL = mesh(earGeo, skinMat, -0.37, 0, 0);
  const earR = mesh(earGeo, skinMat, 0.37, 0, 0);
  headGroup.add(earL, earR);

  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.72), facePlaneMaterial[kind]);
  face.position.set(0, -0.005, 0.292);
  headGroup.add(face);

  // Шлемный обод и нащёчники: лицо не выглядит вставленной картиной.
  const helmMat = new THREE.MeshStandardMaterial({
    color: kind === 'guts' ? 0x2c2b33 : 0xc3cbd6,
    metalness: 0.82, roughness: 0.32,
  });
  // тёмная глазница за портретом, чтобы лицо читалось как лицо, а не наклейка
  const faceBack = mesh(new THREE.BoxGeometry(0.66, 0.76, 0.02), darkMat, 0, -0.005, 0.27);
  headGroup.add(faceBack);
  const brow = mesh(new THREE.BoxGeometry(0.66, 0.085, 0.06), helmMat, 0, 0.405, 0.294);
  brow.rotation.x = 0.12;
  headGroup.add(brow);
  for (const side of [-1, 1]) {
    const cheek = mesh(new THREE.BoxGeometry(0.075, 0.44, 0.08), helmMat, side * 0.316, -0.13, 0.285);
    cheek.rotation.y = side * 0.14;
    headGroup.add(cheek);
  }

  // волосы
  if (kind === 'guts') {
    const hairTop = mesh(new THREE.BoxGeometry(0.76, 0.2, 0.64), hairMat, 0, 0.45, -0.03);
    headGroup.add(hairTop);
    const backHair = mesh(new THREE.BoxGeometry(0.72, 0.45, 0.18), hairMat, 0, -0.12, -0.33);
    headGroup.add(backHair);
    for (let i = 0; i < 6; i++) {
      const spike = mesh(new THREE.ConeGeometry(rand(0.1, 0.16), rand(0.24, 0.42), 5), hairMat, rand(-0.28, 0.28), 0.58, rand(-0.25, 0.15));
      spike.rotation.z = rand(-0.6, 0.6);
      spike.rotation.x = rand(-0.45, 0.3);
      headGroup.add(spike);
    }
    for (const side of [-1, 1]) {
      const sideburn = mesh(new THREE.BoxGeometry(0.12, 0.42, 0.42), hairMat, side * 0.36, -0.13, -0.02);
      headGroup.add(sideburn);
    }
  } else {
    const hairTop = mesh(new THREE.BoxGeometry(0.78, 0.22, 0.66), hairMat, 0, 0.44, -0.03);
    headGroup.add(hairTop);
    const hairBack = mesh(new THREE.BoxGeometry(0.6, 1.3, 0.22), hairMat, 0, -0.36, -0.36);
    headGroup.add(hairBack);
    for (const side of [-1, 1]) {
      const strand = mesh(new THREE.BoxGeometry(0.13, 0.95, 0.26), hairMat, side * 0.36, -0.28, 0.02);
      strand.rotation.z = side * 0.03;
      headGroup.add(strand);
      const fringe = mesh(new THREE.ConeGeometry(0.1, 0.4, 4), hairMat, side * 0.22, 0.5, 0.26);
      fringe.rotation.z = side * 0.5;
      headGroup.add(fringe);
    }
    const feather = mesh(new THREE.ConeGeometry(0.09, 0.55, 4), new THREE.MeshStandardMaterial({ color: 0xf2f3f5, roughness: 0.85 }), 0.6, 2.15, -0.15);
    feather.rotation.z = -0.5;
    visual.add(feather);
  }
  visual.add(headGroup);

  // плащ
  const capeMatColor = kind === 'guts' ? 0x46313a : 0xbcc5cf;
  const cape = makeCape(kind, capeMatColor);
  visual.add(cape);

  // след атаки
  const trailMat = new THREE.MeshBasicMaterial({
    color: d.accent, transparent: true, opacity: 0, side: THREE.DoubleSide,
    depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const trail = new THREE.Mesh(makeSlashGeometry(0.95, d.range + 0.25, d.arc, 28), trailMat);
  trail.position.y = 1.55;
  trail.visible = false;
  trail.renderOrder = 8;
  root.add(trail);

  // кольцо на земле
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.75, 0.88, 40),
    new THREE.MeshBasicMaterial({ color: d.accent, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.035;
  root.add(ring);

  // кольцо возрождения
  const reviveRing = new THREE.Mesh(
    new THREE.RingGeometry(1.0, 1.22, 40),
    new THREE.MeshBasicMaterial({ color: 0xe7cd92, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  reviveRing.rotation.x = -Math.PI / 2;
  reviveRing.position.y = 0.04;
  root.add(reviveRing);

  // один тёплый/холодный отсвет на героя — дешево и читаемо
  const accentLight = new THREE.PointLight(d.accent, 10, 7, 2);
  accentLight.position.set(0, 1.9, 0.6);
  root.add(accentLight);

  const label = makeNameSprite(d.name, d.accentCss);
  root.add(label);

  scene.add(root);

  return {
    kind, index, def: d, root, visual, legs, armL, swordPivot, sword, swordIdle,
    trail, trailMat, ring, reviveRing, accentLight, label, cape, headGroup,
    facing: Math.PI, hp: d.maxHp, maxHp: d.maxHp,
    attackCd: 0, attackTimer: 0, attackDidHit: false,
    hurtFlash: 0, invuln: 0, dead: false, deathT: 0, reviveTimer: 0,
    moving: false, walkPhase: rand(0, TAU), bobPhase: rand(0, TAU),
    kb: new THREE.Vector3(),
    mats: { armor: armorMat, trim: trimMat, cloth: clothMat, face: facePlaneMaterial[kind] },
  };
}

function initPlayers() {
  G.players = [buildPlayer('guts', 0), buildPlayer('griffith', 1)];
}

/* ---------------------------------------------------------------------------
   Анимация и бой
   ------------------------------------------------------------------------- */
function startPlayerAttack(p) {
  // лёгкий автонаклон к ближайшей цели, чтобы бой не превращался в пляску
  let best = null;
  let bestDist = p.def.range + 1.7;
  for (const m of G.monsters) {
    if (m.dead || m.spawnT > 0) continue;
    const dx = m.root.position.x - p.root.position.x;
    const dz = m.root.position.z - p.root.position.z;
    const dist = Math.hypot(dx, dz) - m.radius;
    if (dist < bestDist) {
      bestDist = dist;
      best = { dx, dz };
    }
  }
  if (best) {
    p.facing = Math.atan2(best.dx, best.dz);
    p.root.rotation.y = p.facing;
  }
  p.attackTimer = p.def.attackDur;
  p.attackCd = p.def.cooldown;
  p.attackDidHit = false;
  AudioSys.swing(p.kind);
}

function updatePlayerAttack(p, dt) {
  if (p.attackTimer <= 0) {
    p.swordPivot.rotation.x = damp(p.swordPivot.rotation.x, p.swordIdle.x, 10, dt);
    p.swordPivot.rotation.y = damp(p.swordPivot.rotation.y, p.swordIdle.y, 10, dt);
    p.swordPivot.rotation.z = damp(p.swordPivot.rotation.z, p.swordIdle.z, 10, dt);
    p.trail.visible = false;
    return;
  }
  p.attackTimer = Math.max(0, p.attackTimer - dt);
  const t = 1 - p.attackTimer / p.def.attackDur;
  const wind = smoothstep(0, 0.22, t);
  const follow = smoothstep(0.2, 0.68, t);
  const recovery = smoothstep(0.74, 1, t);
  const swingY = lerp(1.2, -1.5, follow);
  p.swordPivot.rotation.x = lerp(lerp(p.swordIdle.x, 1.48, wind), p.swordIdle.x, recovery);
  p.swordPivot.rotation.y = lerp(swingY, p.swordIdle.y, recovery);
  p.swordPivot.rotation.z = lerp(lerp(p.swordIdle.z, 0.3, wind), p.swordIdle.z, recovery);
  p.trail.visible = t > 0.16 && t < 0.75;
  if (p.trail.visible) {
    p.trail.material.opacity = Math.sin(clamp((t - 0.16) / 0.59, 0, 1) * Math.PI) * 0.45;
    p.trail.rotation.y = lerp(0.7, -0.7, follow);
    p.trail.scale.setScalar(lerp(0.85, 1.05, follow));
  }
  if (!p.attackDidHit && t >= 0.34) {
    p.attackDidHit = true;
    meleeHit(p);
  }
}

function meleeHit(p) {
  const px = p.root.position.x;
  const pz = p.root.position.z;
  const fx = Math.sin(p.facing);
  const fz = Math.cos(p.facing);
  let hits = 0;
  for (const m of G.monsters) {
    if (m.dead || m.spawnT > 0) continue;
    const dx = m.root.position.x - px;
    const dz = m.root.position.z - pz;
    const dist = Math.hypot(dx, dz);
    if (dist > p.def.range + m.radius) continue;
    const dot = dist < 0.001 ? 1 : (dx * fx + dz * fz) / dist;
    if (dot < Math.cos(p.def.arc / 2)) continue;
    const dmg = p.def.damage * rand(0.88, 1.12);
    damageMonster(m, dmg, p);
    hits++;
  }
  if (hits > 0) {
    G.shake[p.index] = Math.max(G.shake[p.index], 0.28);
    AudioSys.hit(p.def.damage > 30);
  }
}

function hurtPlayer(p, amount, sourcePos) {
  if (p.dead || p.invuln > 0 || G.state !== 'playing') return;
  p.hp = Math.max(0, p.hp - amount);
  p.invuln = 0.95;
  p.hurtFlash = 0.55;
  G.shake[p.index] = Math.max(G.shake[p.index], 0.8);
  const dx = p.root.position.x - sourcePos.x;
  const dz = p.root.position.z - sourcePos.z;
  const len = Math.hypot(dx, dz) || 1;
  p.kb.x += (dx / len) * 5.2;
  p.kb.z += (dz / len) * 5.2;
  AudioSys.hurt();
  showDamageNumber(
    p.root.position.clone().add(new THREE.Vector3(0, 2.2 * p.root.scale.y, 0)),
    `-${Math.round(amount)}`, p.index, 'player'
  );
  spawnBurst(p.root.position.clone().add(new THREE.Vector3(0, 1.4, 0)), 0xa32026, 8, 3, 0.45, 8);
  if (p.hp <= 0) downPlayer(p);
}

function downPlayer(p) {
  p.dead = true;
  p.deathT = 0;
  p.reviveTimer = 0;
  p.attackTimer = 0;
  p.attackCd = 0.5;
  p.kb.set(0, 0, 0);
  p.trail.visible = false;
  p.mats.armor.emissive.setHex(0x000000);
  p.mats.armor.emissiveIntensity = 0;
  AudioSys.playerDown();
  announce(`${p.def.name} ПАЛ`, 'Товарищ может вернуть его в строй', 2.4);
}

function revivePlayer(p) {
  p.dead = false;
  p.deathT = 0;
  p.reviveTimer = 0;
  p.hp = Math.round(p.maxHp * 0.55);
  p.invuln = 2.6;
  p.hurtFlash = 0;
  p.visual.rotation.z = 0;
  p.visual.position.y = 0;
  p.reviveRing.material.opacity = 0;
  spawnBurst(p.root.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xe7cd92, 18, 3, 0.9, -2);
  AudioSys.revive();
  announce(`${p.def.name} ВОЗРОЖДЁН`, 'Проклятие не отпускает', 2.0);
}

function updatePlayers(dt) {
  for (const p of G.players) updatePlayer(p, dt);

  // мягкое расталкивание героев
  const [a, b] = G.players;
  if (!a.dead && !b.dead) {
    const dx = b.root.position.x - a.root.position.x;
    const dz = b.root.position.z - a.root.position.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 0.001 && dist < 1.25) {
      const push = (1.25 - dist) * 0.5;
      const nx = dx / dist;
      const nz = dz / dist;
      a.root.position.x -= nx * push;
      a.root.position.z -= nz * push;
      b.root.position.x += nx * push;
      b.root.position.z += nz * push;
    }
  }

  // возрождение
  for (let i = 0; i < 2; i++) {
    const dead = G.players[i];
    const mate = G.players[1 - i];
    if (!dead.dead) {
      dead.reviveRing.material.opacity = 0;
      continue;
    }
    if (!mate.dead) {
      const dist = dead.root.position.distanceTo(mate.root.position);
      if (dist < 3.1) {
        dead.reviveTimer = Math.min(3, dead.reviveTimer + dt);
        dead.reviveRing.material.opacity = 0.35 + Math.sin(G.time * 6) * 0.18;
      } else {
        dead.reviveTimer = Math.max(0, dead.reviveTimer - dt * 1.4);
        dead.reviveRing.material.opacity = dead.reviveTimer > 0 ? 0.2 : 0;
      }
      if (dead.reviveTimer >= 3) revivePlayer(dead);
    } else {
      dead.reviveRing.material.opacity = 0;
    }
  }

  ui.vignettes[0].style.opacity = clamp(G.players[0].hurtFlash * 1.35 + (G.players[0].hp < 35 && !G.players[0].dead ? 0.18 : 0), 0, 0.85);
  ui.vignettes[1].style.opacity = clamp(G.players[1].hurtFlash * 1.35 + (G.players[1].hp < 30 && !G.players[1].dead ? 0.18 : 0), 0, 0.85);
}

function updatePlayer(p, dt) {
  p.attackCd = Math.max(0, p.attackCd - dt);
  p.invuln = Math.max(0, p.invuln - dt);
  p.hurtFlash = Math.max(0, p.hurtFlash - dt);

  if (p.dead) {
    p.deathT = Math.min(1, p.deathT + dt * 2.4);
    p.visual.rotation.z = damp(p.visual.rotation.z, Math.PI * 0.47, 7, dt);
    p.visual.position.y = damp(p.visual.position.y, 0.14, 7, dt);
    p.reviveRing.rotation.z += dt * 1.5;
    p.reviveRing.scale.setScalar(1 + (p.reviveTimer / 3) * 0.25);
    return;
  }

  p.visual.rotation.z = damp(p.visual.rotation.z, 0, 12, dt);
  p.visual.position.y = damp(p.visual.position.y, 0, 12, dt);

  const inp = inputState[p.index];
  let mx = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
  let mz = (inp.down ? 1 : 0) - (inp.up ? 1 : 0);
  const mag = Math.hypot(mx, mz);
  const attacking = p.attackTimer > 0;
  const speed = p.def.speed * (attacking ? 0.34 : 1);
  p.moving = mag > 0.01;
  if (p.moving) {
    mx /= mag;
    mz /= mag;
    p.root.position.x += mx * speed * dt;
    p.root.position.z += mz * speed * dt;
    p.facing = angleLerp(p.facing, Math.atan2(mx, mz), 1 - Math.exp(-13 * dt));
    p.walkPhase += dt * speed * 1.7;
  }

  p.root.position.x += p.kb.x * dt;
  p.root.position.z += p.kb.z * dt;
  p.kb.multiplyScalar(Math.exp(-7 * dt));

  const r = Math.hypot(p.root.position.x, p.root.position.z);
  if (r > PLAY_RADIUS) {
    p.root.position.x = (p.root.position.x / r) * PLAY_RADIUS;
    p.root.position.z = (p.root.position.z / r) * PLAY_RADIUS;
  }
  p.root.rotation.y = p.facing;

  if (inp.attack && p.attackCd <= 0 && p.attackTimer <= 0 && G.state === 'playing') {
    startPlayerAttack(p);
  }
  updatePlayerAttack(p, dt);

  const sw = Math.sin(p.walkPhase);
  p.legs[0].rotation.x = damp(p.legs[0].rotation.x, p.moving ? sw * 0.62 : 0, 14, dt);
  p.legs[1].rotation.x = damp(p.legs[1].rotation.x, p.moving ? -sw * 0.62 : 0, 14, dt);
  p.armL.rotation.x = damp(p.armL.rotation.x, p.moving ? -sw * 0.45 : 0, 12, dt);

  if (p.attackTimer <= 0) {
    const bob = p.moving ? Math.abs(Math.sin(p.walkPhase)) * 0.035 : Math.sin(G.time * 1.8 + p.index) * 0.012;
    p.visual.position.y = damp(p.visual.position.y, bob, 8, dt);
  }
  p.cape.rotation.x = 0.12 + (p.moving ? 0.12 : 0) + Math.sin(G.time * 1.6 + p.index) * 0.03;
  p.cape.rotation.z = Math.sin(G.time * 0.9 + p.index) * 0.035;

  p.mats.armor.emissive.setHex(p.hurtFlash > 0 ? 0x5a0c0c : 0x000000);
  p.mats.armor.emissiveIntensity = p.hurtFlash > 0 ? 0.85 : 0;

  p.ring.material.opacity = 0.3 + Math.sin(G.time * 3 + p.index) * 0.08;
  p.ring.scale.setScalar(1 + Math.sin(G.time * 2.2 + p.index) * 0.03);
  p.accentLight.intensity = p.hurtFlash > 0 ? 18 : 10;
}

function resetPlayersForLevel(initial) {
  for (const p of G.players) {
    p.hp = initial ? p.maxHp : Math.min(p.maxHp, p.hp + 34);
    if (!initial && p.dead) {
      p.dead = false;
      p.visual.rotation.z = 0;
      p.visual.position.y = 0;
    }
    if (initial) {
      p.hp = p.maxHp;
    }
    p.dead = false;
    p.reviveTimer = 0;
    p.deathT = 0;
    p.attackCd = 0;
    p.attackTimer = 0;
    p.attackDidHit = false;
    p.hurtFlash = 0;
    p.invuln = 1.8;
    p.kb.set(0, 0, 0);
    p.visual.rotation.set(0, 0, 0);
    p.visual.position.y = 0;
    p.swordPivot.rotation.set(p.swordIdle.x, p.swordIdle.y, p.swordIdle.z);
    p.trail.visible = false;
    p.root.position.set(p.def.start.x, 0, p.def.start.z);
    p.facing = Math.PI;
    p.root.rotation.y = p.facing;
    p.moving = false;
    p.reviveRing.material.opacity = 0;
    p.reviveRing.scale.setScalar(1);
    p.mats.armor.emissive.setHex(0x000000);
    p.mats.armor.emissiveIntensity = 0;
  }
}
