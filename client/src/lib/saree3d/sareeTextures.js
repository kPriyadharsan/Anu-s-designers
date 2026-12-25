import * as THREE from 'three';

/**
 * Diffused luxury studio softbox environment tuned for deep bridal crimson silk
 * and finely woven antique champagne-gold zari (luminous zari gleams, velvety ruby troughs).
 */
export function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#180e0e');

  const panelGeo = new THREE.PlaneGeometry(1, 1);

  const addPanel = (color, intensity, position, lookAt, scale) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(panelGeo, mat);
    mesh.position.set(...position);
    mesh.scale.set(...scale);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
  };

  // Broad warm overhead champagne diffuser (sculpts rounded top shoulder & gold zari edge)
  addPanel('#ffefc8', 1.85, [0, 8.2, 2.6], [0, 0, 0], [16, 10, 1]);
  // Sculpting warm golden front-right key bounce (rich sparkle across diagonal gold border)
  addPanel('#ffe09e', 2.2, [8.2, 3.4, 6.8], [0, 0, 0], [11, 11, 1]);
  // Restrained warm cream left bounce (reveals stepped pallu layers without washing out red!)
  addPanel('#f6cfb8', 1.05, [-8.6, 1.4, 5.0], [0, 0, 0], [10, 10, 1]);
  // Deep ruby shadow bounce keeps pleat troughs rich velvety crimson
  addPanel('#780d0e', 1.25, [-5.2, -3.6, 4.0], [0, 0, 0], [12, 8, 1]);
  // Crisp warm-ivory rear rim diffuser tracing shoulder roll & rear pleats during 360° spin
  addPanel('#f4e6cf', 1.95, [-3.0, 4.8, -7.8], [0, 0, 0], [14, 8, 1]);
  addPanel('#dfb160', 1.3, [5.6, -4.5, -6.5], [0, 0, 0], [12, 7, 1]);

  const rt = pmrem.fromScene(envScene, 0.06);

  envScene.traverse((obj) => {
    if (obj.isMesh && obj.material) {
      obj.material.dispose();
    }
  });
  panelGeo.dispose();
  pmrem.dispose();

  return rt;
}

function makeCanvas(width, height) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  return [c, c.getContext('2d', { willReadFrequently: true })];
}

function configureTexture(canvas, isSRGB, maxAnisotropy) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = maxAnisotropy;
  tex.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function paintCrimsonSilkBase(cctx, mctx, rctx, bctx, width, height) {
  // Deep, rich bridal vermilion-crimson silk (zero orange/salmon wash under ACES)
  const silkGrad = cctx.createLinearGradient(0, 0, width, height);
  silkGrad.addColorStop(0.0, '#960908');
  silkGrad.addColorStop(0.22, '#bd110b');
  silkGrad.addColorStop(0.48, '#7b0506');
  silkGrad.addColorStop(0.75, '#a80c09');
  silkGrad.addColorStop(1.0, '#620305');
  cctx.fillStyle = silkGrad;
  cctx.fillRect(0, 0, width, height);

  // Subtle organic handloom tonal dye variation
  for (let i = 0; i < 88; i++) {
    const y = (i / 88) * height;
    const h = 5 + (i % 5) * 8;
    const a = 0.025 + (i % 3) * 0.014;
    cctx.fillStyle = i % 2 === 0 ? `rgba(218, 28, 18, ${a})` : `rgba(48, 2, 4, ${a + 0.018})`;
    cctx.fillRect(0, y, width, h);
  }

  // Lustrous mulberry silk dielectric values (rich satin curve, velvety shadow troughs)
  mctx.fillStyle = '#0a0a0a'; // ~0.04
  mctx.fillRect(0, 0, width, height);
  rctx.fillStyle = '#7e7e7e'; // ~0.49 luminous silk luster
  rctx.fillRect(0, 0, width, height);
  bctx.fillStyle = '#707070';
  bctx.fillRect(0, 0, width, height);

  // Fine handloom horizontal weft & vertical warp slub threads
  for (let y = 0; y < height; y += 2) {
    const k = (y * 37 + (y % 7) * 11) % 19;
    const light = k < 9;
    cctx.fillStyle = light ? 'rgba(235, 62, 40, 0.042)' : 'rgba(38, 1, 2, 0.062)';
    cctx.fillRect(0, y, width, 1);
    rctx.fillStyle = light ? 'rgba(108, 108, 108, 0.38)' : 'rgba(154, 154, 154, 0.38)';
    rctx.fillRect(0, y, width, 1);
    bctx.fillStyle = light ? 'rgba(148, 148, 148, 0.35)' : 'rgba(84, 84, 84, 0.35)';
    bctx.fillRect(0, y, width, 1);
  }
  for (let x = 0; x < width; x += 3) {
    const k = (x * 53 + (x % 5) * 13) % 17;
    const light = k < 8;
    cctx.fillStyle = light ? 'rgba(220, 72, 42, 0.025)' : 'rgba(34, 1, 2, 0.045)';
    cctx.fillRect(x, 0, 1, height);
    bctx.fillStyle = light ? 'rgba(154, 154, 154, 0.25)' : 'rgba(78, 78, 78, 0.25)';
    bctx.fillRect(x, 0, 1, height);
  }
}

function addThreadWeaveOverlay(cctx, bctx, width, height) {
  // Subtle micro weft hatch across gold zari so every motif feels woven from spun gold thread
  cctx.fillStyle = 'rgba(92, 48, 8, 0.11)';
  bctx.fillStyle = 'rgba(76, 76, 76, 0.26)';
  for (let y = 0; y < height; y += 3) {
    cctx.fillRect(0, y, width, 1);
    bctx.fillRect(0, y, width, 1);
  }
  cctx.fillStyle = 'rgba(78, 8, 6, 0.06)';
  for (let x = 0; x < width; x += 4) {
    cctx.fillRect(x, 0, 1, height);
  }
}

function paletteFor(mode) {
  if (mode === 'color') {
    return {
      bright: '#fae8a8',
      mid: '#d9a43b',
      antique: '#9e6a1a',
      dark: '#633c09',
      ruby: '#7d0806',
    };
  }
  if (mode === 'metal') {
    return {
      bright: '#e4e4e4',
      mid: '#c8c8c8',
      antique: '#9c9c9c',
      dark: '#6c6c6c',
      ruby: '#101010',
    };
  }
  if (mode === 'rough') {
    return {
      bright: '#464646',
      mid: '#585858',
      antique: '#6e6e6e',
      dark: '#888888',
      ruby: '#8f8f8f',
    };
  }
  return {
    bright: '#ececec',
    mid: '#cecece',
    antique: '#a4a4a4',
    dark: '#6c6c6c',
    ruby: '#545454',
  };
}

/**
 * Draws an intricate miniature woven Banarasi filigree rosette medallion.
 * Refined bronze-amber carving creates authentic woven metallic relief without looking flat.
 */
function drawFiligreeRosette(ctx, cx, cy, r, mode) {
  const p = paletteFor(mode);
  ctx.save();
  ctx.translate(cx, cy);

  // Carved bronze outer bed
  ctx.fillStyle = p.dark;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  const petals = 10;
  for (let i = 0; i < petals; i++) {
    ctx.save();
    ctx.rotate((i / petals) * Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? p.bright : p.mid;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.22);
    ctx.quadraticCurveTo(r * 0.34, -r * 0.62, 0, -r * 0.92);
    ctx.quadraticCurveTo(-r * 0.34, -r * 0.62, 0, -r * 0.22);
    ctx.fill();

    // Fine embossed vein dot
    ctx.fillStyle = p.dark;
    ctx.beginPath();
    ctx.arc(0, -r * 0.56, r * 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.strokeStyle = p.bright;
  ctx.lineWidth = Math.max(1, r * 0.09);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.38, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = p.antique;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = p.bright;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.11, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Draws the reference saree's signature lush, full-bodied ornate Banarasi floral-bouquet
 * brocade motif (dense scalloped gold teardrop/pineapple cluster with carved crimson veins).
 */
function drawBrocadeBouquet(ctx, cx, cy, scaleX, scaleY, angle, mode) {
  const p = paletteFor(mode);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.scale(scaleX, scaleY);

  // Subtle woven crimson-bronze shadow outline (NOT a heavy opaque brown blob in macro close-ups)
  if (mode === 'color') {
    ctx.strokeStyle = 'rgba(110, 62, 12, 0.45)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -96);
    ctx.bezierCurveTo(38, -68, 60, -14, 48, 34);
    ctx.bezierCurveTo(38, 66, 16, 76, 0, 74);
    ctx.bezierCurveTo(-16, 76, -38, 66, -48, 34);
    ctx.bezierCurveTo(-60, -14, -38, -68, 0, -96);
    ctx.stroke();
  }

  // Dense radiating fanned antique-gold scalloped petals filling the bouquet
  const ringDefs = [
    { y: 34, count: 7, span: 40, len: 30, w: 11.5 },
    { y: 12, count: 7, span: 44, len: 30, w: 11.0 },
    { y: -12, count: 7, span: 40, len: 28, w: 10.2 },
    { y: -36, count: 5, span: 30, len: 25, w: 9.2 },
    { y: -58, count: 5, span: 20, len: 22, w: 8.2 },
    { y: -76, count: 3, span: 10, len: 19, w: 7.0 },
  ];

  ringDefs.forEach((ring, ri) => {
    for (let i = 0; i < ring.count; i++) {
      const f = ring.count === 1 ? 0 : (i / (ring.count - 1)) * 2 - 1;
      const tilt = f * 0.92 + (ri % 2 === 0 ? 0.03 : -0.03);
      ctx.save();
      ctx.translate(f * ring.span, ring.y);
      ctx.rotate(tilt);

      ctx.fillStyle = Math.abs(f) > 0.55 ? p.mid : p.bright;
      ctx.beginPath();
      ctx.moveTo(0, ring.len * 0.25);
      ctx.quadraticCurveTo(ring.w, -ring.len * 0.3, 0, -ring.len);
      ctx.quadraticCurveTo(-ring.w, -ring.len * 0.3, 0, ring.len * 0.25);
      ctx.fill();

      // Delicate woven crimson thread stitch cut giving airy luxury brocade lightness
      ctx.strokeStyle = p.ruby;
      ctx.lineWidth = 1.65;
      ctx.beginPath();
      ctx.moveTo(0, -ring.len * 0.08);
      ctx.lineTo(0, -ring.len * 0.62);
      ctx.stroke();

      // Bright pearl tip highlight
      ctx.fillStyle = p.bright;
      ctx.beginPath();
      ctx.arc(0, -ring.len * 0.78, 1.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  });

  // Central decorative rosette bloom at base of the floral plume
  drawFiligreeRosette(ctx, 0, 22, 18.5, mode);
  drawFiligreeRosette(ctx, -20, 40, 11.5, mode);
  drawFiligreeRosette(ctx, 20, 40, 11.5, mode);

  // Subtle side vine tendrils curling off bottom flanks
  ctx.strokeStyle = p.mid;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(-42, 52);
  ctx.quadraticCurveTo(-56, 30, -44, 6);
  ctx.moveTo(42, 52);
  ctx.quadraticCurveTo(56, 30, 44, 6);
  ctx.stroke();

  // Sharp ornate gold jewel apex finial
  ctx.fillStyle = p.bright;
  ctx.beginPath();
  ctx.moveTo(0, -112);
  ctx.quadraticCurveTo(10, -90, 0, -76);
  ctx.quadraticCurveTo(-10, -90, 0, -112);
  ctx.fill();

  ctx.restore();
}

function drawMicroFloral(ctx, cx, cy, r, mode) {
  const p = paletteFor(mode);
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i / 6) * Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? p.bright : p.mid;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.14);
    ctx.quadraticCurveTo(r * 0.42, -r * 0.6, 0, -r);
    ctx.quadraticCurveTo(-r * 0.42, -r * 0.6, 0, -r * 0.14);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = p.dark;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = p.bright;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Paints the grand ornate Banarasi running antique-gold border along the leading pallu edge.
 * Dense interlocked vine scrolls, fine pearl bead tracks, and carved bronze relief!
 */
function paintRunningGoldBorder(cctx, mctx, rctx, bctx, x0, borderW, height) {
  const maps = [
    ['color', cctx],
    ['metal', mctx],
    ['rough', rctx],
    ['bump', bctx],
  ];

  const grad = cctx.createLinearGradient(x0, 0, x0 + borderW, 0);
  grad.addColorStop(0.0, '#aa731e');
  grad.addColorStop(0.11, '#f3da8e');
  grad.addColorStop(0.24, '#c48f2e');
  grad.addColorStop(0.50, '#fae8aa');
  grad.addColorStop(0.76, '#c28d2c');
  grad.addColorStop(0.89, '#f2d98d');
  grad.addColorStop(1.0, '#a6701c');
  cctx.fillStyle = grad;
  cctx.fillRect(x0, 0, borderW, height);

  mctx.fillStyle = '#cfcfcf';
  mctx.fillRect(x0, 0, borderW, height);
  rctx.fillStyle = '#505050';
  rctx.fillRect(x0, 0, borderW, height);
  bctx.fillStyle = '#bebebe';
  bctx.fillRect(x0, 0, borderW, height);

  // Fine shimmering brocade grain across width
  for (let y = 0; y < height; y += 5) {
    const even = ((y / 5) | 0) % 2 === 0;
    cctx.fillStyle = even ? 'rgba(255, 248, 212, 0.14)' : 'rgba(110, 66, 10, 0.14)';
    cctx.fillRect(x0, y, borderW, 2);
  }

  const paintStrip = (px, pw, col, met = '#121212', rgh = '#929292', bmp = '#585858') => {
    cctx.fillStyle = col;
    cctx.fillRect(px, 0, pw, height);
    mctx.fillStyle = met;
    mctx.fillRect(px, 0, pw, height);
    rctx.fillStyle = rgh;
    rctx.fillRect(px, 0, pw, height);
    bctx.fillStyle = bmp;
    bctx.fillRect(px, 0, pw, height);
  };

  // Multi-tiered crisp antique-bronze & crimson guard lines framing the broad filigree corridor
  paintStrip(x0, borderW * 0.025, '#780906');
  paintStrip(x0 + borderW * 0.072, borderW * 0.018, '#6e3f09', '#787878', '#808080', '#6c6c6c');
  paintStrip(x0 + borderW * 0.145, borderW * 0.02, '#7d0a06');
  paintStrip(x0 + borderW * 0.215, borderW * 0.016, '#693c09', '#767676', '#808080', '#6c6c6c');

  paintStrip(x0 + borderW * 0.769, borderW * 0.016, '#693c09', '#767676', '#808080', '#6c6c6c');
  paintStrip(x0 + borderW * 0.835, borderW * 0.02, '#7d0a06');
  paintStrip(x0 + borderW * 0.91, borderW * 0.018, '#6e3f09', '#787878', '#808080', '#6c6c6c');
  paintStrip(x0 + borderW * 0.975, borderW * 0.025, '#780906');

  maps.forEach(([mode, ctx]) => {
    const p = paletteFor(mode);

    // Dense side diamond & pearl bead tracks
    ctx.strokeStyle = p.dark;
    ctx.lineWidth = Math.max(1.2, borderW * 0.01);
    const smallStep = Math.round(borderW * 0.09);
    for (let y = 0; y < height + smallStep; y += smallStep) {
      // Left & right micro-diamond lattice rails
      [x0 + borderW * 0.114, x0 + borderW * 0.886].forEach((tx) => {
        ctx.beginPath();
        ctx.moveTo(tx - borderW * 0.022, y);
        ctx.lineTo(tx, y - smallStep * 0.45);
        ctx.lineTo(tx + borderW * 0.022, y);
        ctx.lineTo(tx, y + smallStep * 0.45);
        ctx.closePath();
        ctx.stroke();
      });

      // Outer luminous pearl bead chains
      ctx.fillStyle = p.bright;
      ctx.beginPath();
      ctx.arc(x0 + borderW * 0.048, y, borderW * 0.013, 0, Math.PI * 2);
      ctx.arc(x0 + borderW * 0.952, y, borderW * 0.013, 0, Math.PI * 2);
      ctx.arc(x0 + borderW * 0.184, y + smallStep * 0.5, borderW * 0.012, 0, Math.PI * 2);
      ctx.arc(x0 + borderW * 0.816, y + smallStep * 0.5, borderW * 0.012, 0, Math.PI * 2);
      ctx.fill();
    }

    // Intricate carved central vine-scrollwork & filigree medallion chain
    const midX = x0 + borderW * 0.5;
    const medStep = Math.round(borderW * 0.34);
    const medR = borderW * 0.145;

    ctx.strokeStyle = p.dark;
    ctx.lineWidth = Math.max(1.8, borderW * 0.018);
    ctx.beginPath();
    for (let y = -medStep; y <= height + medStep; y += medStep) {
      ctx.moveTo(midX - borderW * 0.22, y);
      ctx.bezierCurveTo(
        midX - borderW * 0.28,
        y + medStep * 0.38,
        midX + borderW * 0.28,
        y + medStep * 0.62,
        midX + borderW * 0.22,
        y + medStep
      );
      ctx.moveTo(midX + borderW * 0.22, y);
      ctx.bezierCurveTo(
        midX + borderW * 0.28,
        y + medStep * 0.38,
        midX - borderW * 0.28,
        y + medStep * 0.62,
        midX - borderW * 0.22,
        y + medStep
      );
    }
    ctx.stroke();

    // Alternating ornate filigree medallions + paired side buds (dense rich Benarasi rhythm!)
    for (let y = medStep * 0.5, i = 0; y < height + medStep; y += medStep, i++) {
      drawFiligreeRosette(ctx, midX, y, i % 2 === 0 ? medR * 1.15 : medR * 0.82, mode);
      drawMicroFloral(ctx, midX - borderW * 0.19, y - medStep * 0.5, medR * 0.38, mode);
      drawMicroFloral(ctx, midX + borderW * 0.19, y - medStep * 0.5, medR * 0.38, mode);
    }

    // Subtle delicate scalloped edge along inner border
    ctx.fillStyle = p.mid;
    for (let y = 0; y < height + 16; y += 16) {
      ctx.beginPath();
      ctx.moveTo(x0, y);
      ctx.lineTo(x0 - borderW * 0.032, y + 8);
      ctx.lineTo(x0, y + 16);
      ctx.closePath();
      ctx.fill();
    }
  });
}

/**
 * Refined brushed antique-gold horizontal bottom zari hem border — closely matching
 * the luminous continuous silk-gold band & delicate frieze of the reference image
 * (NO oversized cartoon daisy circles!).
 */
function paintHorizontalGoldBorder(cctx, mctx, rctx, bctx, width, yTop, bandH, isSkirt = true) {
  const maps = [
    ['color', cctx],
    ['metal', mctx],
    ['rough', rctx],
    ['bump', bctx],
  ];

  // Rich luminous multi-stop brushed-gold sheen
  const grad = cctx.createLinearGradient(0, yTop, 0, yTop + bandH);
  grad.addColorStop(0.0, '#b88226');
  grad.addColorStop(0.10, '#f8e4a0');
  grad.addColorStop(0.24, '#c99330');
  grad.addColorStop(0.50, '#fae9ad');
  grad.addColorStop(0.76, '#bc8627');
  grad.addColorStop(0.91, '#f4dc91');
  grad.addColorStop(1.0, '#9f6b18');
  cctx.fillStyle = grad;
  cctx.fillRect(0, yTop, width, bandH);

  mctx.fillStyle = '#d4d4d4';
  mctx.fillRect(0, yTop, width, bandH);
  rctx.fillStyle = '#4c4c4c';
  rctx.fillRect(0, yTop, width, bandH);
  bctx.fillStyle = '#c2c2c2';
  bctx.fillRect(0, yTop, width, bandH);

  // Fine vertical spun-gold thread striations catching soft light across every pleat ridge
  for (let x = 0; x < width; x += 4) {
    const k = ((x / 4) | 0) % 2 === 0;
    cctx.fillStyle = k ? 'rgba(255, 248, 210, 0.16)' : 'rgba(116, 72, 12, 0.14)';
    cctx.fillRect(x, yTop, 2, bandH);
  }

  const paintRow = (ry, rh, col, met = '#121212', rgh = '#929292', bmp = '#5c5c5c') => {
    cctx.fillStyle = col;
    cctx.fillRect(0, ry, width, rh);
    mctx.fillStyle = met;
    mctx.fillRect(0, ry, width, rh);
    rctx.fillStyle = rgh;
    rctx.fillRect(0, ry, width, rh);
    bctx.fillStyle = bmp;
    bctx.fillRect(0, ry, width, rh);
  };

  // Crisp traditional multi-line border dividers
  paintRow(yTop, bandH * 0.025, '#7c0906');
  paintRow(yTop + bandH * 0.175, bandH * 0.032, '#820a06');
  paintRow(yTop + bandH * 0.23, bandH * 0.022, '#6b3e0a', '#7c7c7c', '#7c7c7c', '#6c6c6c');
  paintRow(yTop + bandH * 0.77, bandH * 0.024, '#6b3e0a', '#7c7c7c', '#7c7c7c', '#6c6c6c');
  paintRow(yTop + bandH * 0.835, bandH * 0.03, '#820a06');
  paintRow(yTop + bandH * 0.96, bandH * 0.04, '#880c07');

  // Subtle translucent crimson ikat wave woven softly through the wide gold skirt border (matches reference!)
  if (isSkirt) {
    for (let x = 0; x < width; x += 2) {
      const wave1 = Math.sin((x / width) * Math.PI * 14) * bandH * 0.075;
      const wave2 = Math.cos((x / width) * Math.PI * 28) * bandH * 0.035;
      cctx.fillStyle = 'rgba(155, 16, 10, 0.36)';
      cctx.fillRect(x, yTop + bandH * 0.44 + wave1, 2, bandH * 0.048);
      cctx.fillStyle = 'rgba(130, 12, 8, 0.24)';
      cctx.fillRect(x, yTop + bandH * 0.56 + wave2, 2, bandH * 0.032);
    }
  }

  maps.forEach(([mode, ctx]) => {
    const p = paletteFor(mode);

    // Upper narrow geometric filigree diamond band
    const stripY = yTop + bandH * 0.10;
    const stepD = Math.max(20, Math.round(width / 32));
    ctx.strokeStyle = p.dark;
    ctx.lineWidth = Math.max(1.2, bandH * 0.01);
    for (let x = 0; x < width + stepD; x += stepD) {
      ctx.beginPath();
      ctx.moveTo(x, stripY);
      ctx.lineTo(x + stepD * 0.5, stripY - bandH * 0.046);
      ctx.lineTo(x + stepD, stripY);
      ctx.lineTo(x + stepD * 0.5, stripY + bandH * 0.046);
      ctx.closePath();
      ctx.stroke();

      ctx.fillStyle = p.bright;
      ctx.beginPath();
      ctx.arc(x + stepD * 0.5, stripY, bandH * 0.018, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle delicate repeating woven scroll-arch frieze across the wide corridor (refined, NOT giant daisies!)
    const mainY = yTop + bandH * 0.50;
    const archStep = Math.round(width / (isSkirt ? 21 : 14));
    ctx.strokeStyle = p.dark;
    ctx.lineWidth = Math.max(1.2, bandH * 0.01);
    for (let x = 0; x < width + archStep; x += archStep) {
      ctx.beginPath();
      ctx.moveTo(x, mainY + bandH * 0.16);
      ctx.bezierCurveTo(
        x + archStep * 0.2,
        mainY - bandH * 0.2,
        x + archStep * 0.8,
        mainY - bandH * 0.2,
        x + archStep,
        mainY + bandH * 0.16
      );
      ctx.stroke();
      drawMicroFloral(ctx, x + archStep * 0.5, mainY, bandH * (isSkirt ? 0.092 : 0.11), mode);
      ctx.fillStyle = p.bright;
      ctx.beginPath();
      ctx.arc(x, mainY - bandH * 0.12, bandH * 0.016, 0, Math.PI * 2);
      ctx.arc(x, mainY + bandH * 0.14, bandH * 0.016, 0, Math.PI * 2);
      ctx.fill();
    }

    // Bottom delicate pearl bead chain
    ctx.fillStyle = p.bright;
    for (let x = 0; x < width + 14; x += 14) {
      ctx.beginPath();
      ctx.arc(x + 7, yTop + bandH * 0.905, bandH * 0.02, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fine delicate golden temple-spire crest along top edge
    ctx.fillStyle = p.bright;
    const tick = 14;
    for (let x = 0; x < width + tick; x += tick) {
      ctx.beginPath();
      ctx.moveTo(x, yTop);
      ctx.lineTo(x + tick * 0.5, yTop - bandH * 0.036);
      ctx.lineTo(x + tick, yTop);
      ctx.closePath();
      ctx.fill();
    }
  });
}

/**
 * Generates high-resolution PBR textures for the sweeping diagonal PALLU layers.
 * u in [0, 0.70]: deep crimson silk with lush ornate Banarasi gold floral bouquets
 * u in [0.70, 1.0]: grand wide antique-gold filigree running zari border
 * v in [0, 0.175]: horizontal ornate gold zari end-hem border (where golden kuchu tassels hang)
 */
export function createPalluPBRTextures({ size = 1024, maxAnisotropy = 8 } = {}) {
  const [colorC, cctx] = makeCanvas(size, size);
  const [metalC, mctx] = makeCanvas(size, size);
  const [roughC, rctx] = makeCanvas(size, size);
  const [bumpC, bctx] = makeCanvas(size, size);

  paintCrimsonSilkBase(cctx, mctx, rctx, bctx, size, size);

  const maps = [
    ['color', cctx],
    ['metal', mctx],
    ['rough', rctx],
    ['bump', bctx],
  ];

  // Rich, dense diagonal arrangement of bold teardrop Banarasi floral-bouquet brocades (matches reference!)
  const bouquets = [
    // Prominent sweeping column flanking the wide running gold border
    { u: 0.55, v: 0.30, sx: 1.04, sy: 1.18, ang: 0.16 },
    { u: 0.55, v: 0.54, sx: 0.98, sy: 1.10, ang: 0.12 },
    { u: 0.56, v: 0.76, sx: 0.86, sy: 0.96, ang: 0.08 },
    // Middle lush floral column
    { u: 0.35, v: 0.32, sx: 0.96, sy: 1.10, ang: 0.24 },
    { u: 0.36, v: 0.58, sx: 0.90, sy: 1.02, ang: 0.19 },
    { u: 0.40, v: 0.80, sx: 0.78, sy: 0.88, ang: 0.14 },
    // Left stepped wing column (visible on palluStep1..3!)
    { u: 0.15, v: 0.31, sx: 0.94, sy: 1.06, ang: 0.26 },
    { u: 0.17, v: 0.56, sx: 0.84, sy: 0.96, ang: 0.22 },
    { u: 0.21, v: 0.78, sx: 0.74, sy: 0.84, ang: 0.16 },
    // Rich border-hugging lower clusters just above the tasseled hem
    { u: 0.06, v: 0.22, sx: 0.62, sy: 0.66, ang: 0.20 },
    { u: 0.25, v: 0.22, sx: 0.64, sy: 0.68, ang: 0.18 },
    { u: 0.45, v: 0.22, sx: 0.64, sy: 0.68, ang: 0.12 },
    { u: 0.64, v: 0.23, sx: 0.54, sy: 0.60, ang: 0.08 },
  ];

  const smallButtis = [
    [0.09, 0.44], [0.26, 0.44], [0.46, 0.44], [0.64, 0.44],
    [0.10, 0.68], [0.27, 0.68], [0.47, 0.68], [0.65, 0.66],
    [0.31, 0.89], [0.49, 0.89], [0.64, 0.88], [0.14, 0.88],
  ];

  const sScale = size / 1024;
  maps.forEach(([mode, ctx]) => {
    bouquets.forEach((b) => {
      drawBrocadeBouquet(ctx, b.u * size, (1 - b.v) * size, b.sx * sScale * 1.15, b.sy * sScale * 1.15, b.ang, mode);
    });
    smallButtis.forEach(([u, v]) => {
      drawMicroFloral(ctx, u * size, (1 - v) * size, 17 * sScale, mode);
    });
  });

  // Wide ornate horizontal end-hem gold zari border along bottom 17.5%
  const hemH = Math.round(size * 0.175);
  paintHorizontalGoldBorder(cctx, mctx, rctx, bctx, size, size - hemH, hemH, false);

  // Grand wide diagonal-running gold zari border along right 30% (u in [0.70, 1.0])
  const borderW = Math.round(size * 0.30);
  paintRunningGoldBorder(cctx, mctx, rctx, bctx, size - borderW, borderW, size);

  // Crisp square corner medallion anchoring junction of diagonal & bottom borders
  const cx = size - borderW * 0.5;
  const cy = size - hemH * 0.5;
  maps.forEach(([mode, ctx]) => {
    drawFiligreeRosette(ctx, cx, cy, Math.min(borderW, hemH) * 0.40, mode);
  });

  addThreadWeaveOverlay(cctx, bctx, size, size);

  const colorPixels = cctx.getImageData(0, 0, size, size).data;
  const metalPixels = mctx.getImageData(0, 0, size, size).data;

  const colorMap = configureTexture(colorC, true, maxAnisotropy);
  const metalnessMap = configureTexture(metalC, false, maxAnisotropy);
  const roughnessMap = configureTexture(roughC, false, maxAnisotropy);
  const bumpMap = configureTexture(bumpC, false, maxAnisotropy);

  return {
    colorMap,
    metalnessMap,
    roughnessMap,
    bumpMap,
    colorPixels,
    metalPixels,
    texWidth: size,
    texHeight: size,
    dispose() {
      colorMap.dispose();
      metalnessMap.dispose();
      roughnessMap.dispose();
      bumpMap.dispose();
    },
  };
}

/**
 * Generates high-resolution PBR textures for the fanning crimson PLEATED SKIRT & REAR DRAPE.
 * v in [0, 0.25]: continuous brushed antique-gold woven zari bottom hem border
 * v in [0.25, 0.52]: 7 bold ornate gold floral-bouquet spires aligned one-per-pleat ridge!
 * v in [0.56, 0.90]: subtle staggered gold floral buttas across the crimson silk folds
 */
export function createSkirtPBRTextures({ size = 1024, maxAnisotropy = 8 } = {}) {
  const [colorC, cctx] = makeCanvas(size, size);
  const [metalC, mctx] = makeCanvas(size, size);
  const [roughC, rctx] = makeCanvas(size, size);
  const [bumpC, bctx] = makeCanvas(size, size);

  paintCrimsonSilkBase(cctx, mctx, rctx, bctx, size, size);

  const maps = [
    ['color', cctx],
    ['metal', mctx],
    ['rough', rctx],
    ['bump', bctx],
  ];

  const borderH = Math.round(size * 0.25);
  const sScale = size / 1024;

  // Lush tall ornate floral brocade spires rising cleanly up each of the 7 rounded pleats
  const pleatCount = 7;
  maps.forEach(([mode, ctx]) => {
    for (let i = 0; i < pleatCount; i++) {
      const cx = ((i + 0.5) / pleatCount) * size;
      const cy = size - borderH - 96 * sScale;
      drawBrocadeBouquet(ctx, cx, cy, 1.05 * sScale, 1.48 * sScale, 0, mode);
    }

    const rows = [0.58, 0.72, 0.85];
    rows.forEach((v, ri) => {
      const stagger = ri % 2 === 0 ? 0.5 : 0.0;
      for (let i = 0; i < pleatCount; i++) {
        const u = (i + stagger) / pleatCount;
        if (u < 0.04 || u > 0.96) continue;
        drawMicroFloral(ctx, u * size, (1 - v) * size, 15 * sScale, mode);
      }
    });
  });

  paintHorizontalGoldBorder(cctx, mctx, rctx, bctx, size, size - borderH, borderH, true);
  addThreadWeaveOverlay(cctx, bctx, size, size);

  const colorPixels = cctx.getImageData(0, 0, size, size).data;
  const metalPixels = mctx.getImageData(0, 0, size, size).data;

  const colorMap = configureTexture(colorC, true, maxAnisotropy);
  const metalnessMap = configureTexture(metalC, false, maxAnisotropy);
  const roughnessMap = configureTexture(roughC, false, maxAnisotropy);
  const bumpMap = configureTexture(bumpC, false, maxAnisotropy);

  return {
    colorMap,
    metalnessMap,
    roughnessMap,
    bumpMap,
    colorPixels,
    metalPixels,
    texWidth: size,
    texHeight: size,
    dispose() {
      colorMap.dispose();
      metalnessMap.dispose();
      roughnessMap.dispose();
      bumpMap.dispose();
    },
  };
}
