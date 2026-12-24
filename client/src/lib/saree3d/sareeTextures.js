import * as THREE from 'three';

/**
 * Soft, diffused luxury studio softbox environment via PMREMGenerator.
 * Deliberately restrained intensities prevent harsh plastic/chrome glare
 * while gently sculpting silk folds and lending subtle antique-gold warmth.
 */
export function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#181312');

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

  // Broad soft overhead champagne diffuser
  addPanel('#f7e8ce', 1.65, [0, 8, 2.0], [0, 0, 0], [16, 9, 1]);
  // Wide warm soft key bounce (front-right — gentle silk luster, zero chrome strip)
  addPanel('#e7c792', 1.9, [8.0, 4.0, 6.5], [0, 0, 0], [12, 12, 1]);
  // Soft velvety plum-burgundy left fill bounce
  addPanel('#8c3048', 1.35, [-8.5, 1.0, 4.0], [0, 0, 0], [11, 11, 1]);
  // Subtle warm-ivory rear rim diffuser tracing soft folds
  addPanel('#ede4d7', 1.85, [-4.5, 4.5, -7.5], [0, 0, 0], [12, 7, 1]);
  // Soft lower warmth for the cascading pallu
  addPanel('#be975f', 1.1, [2.5, -6.0, 5.5], [0, 0, 0], [12, 5, 1]);

  const rt = pmrem.fromScene(envScene, 0.085);

  envScene.traverse((obj) => {
    if (obj.isMesh && obj.material) {
      obj.material.dispose();
    }
  });
  panelGeo.dispose();
  pmrem.dispose();

  return rt;
}

/**
 * Draws a delicate woven lotus rosette motif with fine silk-gap petals.
 */
function drawLotusMotif(ctx, cx, cy, radius, color, innerColor) {
  const petals = 8;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  for (let i = 0; i < petals; i++) {
    ctx.save();
    ctx.rotate((i / petals) * Math.PI * 2);
    ctx.beginPath();
    ctx.moveTo(0, -radius * 0.2);
    ctx.quadraticCurveTo(radius * 0.28, -radius * 0.58, 0, -radius);
    ctx.quadraticCurveTo(-radius * 0.28, -radius * 0.58, 0, -radius * 0.2);
    ctx.fill();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.24, 0, Math.PI * 2);
  ctx.fillStyle = innerColor;
  ctx.fill();
  ctx.restore();
}

/**
 * Draws a slender traditional paisley (manga) motif along the zari border.
 */
function drawPaisleyMotif(ctx, cx, cy, size, flipX, color) {
  ctx.save();
  ctx.translate(cx, cy);
  if (flipX) ctx.scale(-1, 1);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.88);
  ctx.bezierCurveTo(size * 0.58, -size * 0.8, size * 0.62, size * 0.14, size * 0.06, size * 0.72);
  ctx.bezierCurveTo(-size * 0.2, size * 0.96, -size * 0.56, size * 0.66, -size * 0.3, size * 0.14);
  ctx.bezierCurveTo(-size * 0.14, -size * 0.16, -size * 0.36, -size * 0.42, 0, -size * 0.88);
  ctx.fill();
  ctx.restore();
}

/**
 * Synthesizes a fine handloom Kanjeevaram silk & woven antique-gold zari PBR texture set.
 * Realistic matte-satin silk roughness (0.62-0.74) & fine woven zari thread hatch-work
 * eliminate the flat clipart / plastic foil look.
 */
export function createSareePBRTextures({ width = 1024, height = 1536, maxAnisotropy = 8 } = {}) {
  const makeCanvas = () => {
    const c = document.createElement('canvas');
    c.width = width;
    c.height = height;
    return [c, c.getContext('2d', { willReadFrequently: true })];
  };

  const [colorC, cctx] = makeCanvas();
  const [metalC, mctx] = makeCanvas();
  const [roughC, rctx] = makeCanvas();
  const [bumpC, bctx] = makeCanvas();

  // Deep royal burgundy shot-silk base aligned with brand #6E2436
  const silkGrad = cctx.createLinearGradient(0, 0, width, height);
  silkGrad.addColorStop(0, '#4d1120');
  silkGrad.addColorStop(0.26, '#64182b');
  silkGrad.addColorStop(0.54, '#440e1d');
  silkGrad.addColorStop(0.8, '#5e172a');
  silkGrad.addColorStop(1, '#390b18');
  cctx.fillStyle = silkGrad;
  cctx.fillRect(0, 0, width, height);

  // Subtle organic handloom dye tonal variation (prevents sterile flat shading)
  for (let i = 0; i < 64; i++) {
    const y = (i / 64) * height;
    const h = 8 + (i % 6) * 9;
    const alpha = 0.02 + (i % 3) * 0.014;
    cctx.fillStyle = i % 2 === 0 ? `rgba(145, 42, 66, ${alpha})` : `rgba(34, 6, 14, ${alpha})`;
    cctx.fillRect(0, y, width, h);
  }

  // Dielectric velvety silk maps: near-zero metalness, realistic silk roughness (~0.64-0.72)
  mctx.fillStyle = '#050505'; // ~0.02
  mctx.fillRect(0, 0, width, height);

  rctx.fillStyle = '#a8a8a8'; // ~0.66 soft satin-matte silk (NO plastic shine!)
  rctx.fillRect(0, 0, width, height);

  bctx.fillStyle = '#686868';
  bctx.fillRect(0, 0, width, height);

  // Dense fine handloom warp & weft slub threads across silk
  for (let y = 0; y < height; y += 2) {
    const shade = (y * 37 + (y % 5) * 13) % 23;
    const isLight = shade < 10;
    cctx.fillStyle = isLight ? 'rgba(225, 165, 175, 0.032)' : 'rgba(18, 3, 8, 0.045)';
    cctx.fillRect(0, y, width, 1);
    rctx.fillStyle = isLight ? 'rgba(148, 148, 148, 0.35)' : 'rgba(188, 188, 188, 0.35)';
    rctx.fillRect(0, y, width, 1);
    bctx.fillStyle = isLight ? 'rgba(136, 136, 136, 0.38)' : 'rgba(78, 78, 78, 0.38)';
    bctx.fillRect(0, y, width, 1);
  }
  for (let x = 0; x < width; x += 3) {
    const shade = (x * 53 + (x % 7) * 11) % 21;
    const isLight = shade < 9;
    cctx.fillStyle = isLight ? 'rgba(210, 158, 128, 0.026)' : 'rgba(16, 3, 7, 0.038)';
    cctx.fillRect(x, 0, 1, height);
    bctx.fillStyle = isLight ? 'rgba(144, 144, 144, 0.28)' : 'rgba(72, 72, 72, 0.28)';
    bctx.fillRect(x, 0, 1, height);
  }

  // Paint woven antique-gold zari identically across all 4 PBR maps
  // Restrained woven thread metalness (~0.66-0.74) and roughness (~0.38-0.46)
  const paintZari = (
    drawFn,
    { color = '#c4a160', metal = '#aeaeae', rough = '#6a6a6a', bump = '#c4c4c4' } = {}
  ) => {
    cctx.fillStyle = color;
    cctx.strokeStyle = color;
    drawFn(cctx);

    mctx.fillStyle = metal;
    mctx.strokeStyle = metal;
    drawFn(mctx);

    rctx.fillStyle = rough;
    rctx.strokeStyle = rough;
    drawFn(rctx);

    bctx.fillStyle = bump;
    bctx.strokeStyle = bump;
    drawFn(bctx);
  };

  // --- REFINED NARROWER BORDERS (11.2% each edge) ---
  const borderW = Math.round(width * 0.112);
  const palluTopY = Math.round(height * 0.76); // Bottom 24% = v in [0, 0.24]

  const drawSideBorder = (isRight) => {
    const startX = isRight ? width - borderW : 0;
    const dir = isRight ? -1 : 1;
    const outerX = isRight ? width : 0;
    const innerX = isRight ? width - borderW : borderW;

    // Deep plum-espresso border ground
    cctx.fillStyle = '#360a15';
    cctx.fillRect(startX, 0, borderW, height);

    // Subtle fine outer selvedge stripe
    const pipeX = isRight ? width - borderW * 0.09 : 0;
    paintZari((ctx) => ctx.fillRect(pipeX, 0, borderW * 0.09, height), {
      color: '#c9a868',
      metal: '#b6b6b6',
      rough: '#666666',
      bump: '#cccccc',
    });

    // Delicate double hairline satin tracks flanking central scroll band
    const bandA = outerX + dir * borderW * 0.2;
    const bandB = outerX + dir * borderW * 0.78;
    paintZari(
      (ctx) => {
        ctx.fillRect(bandA - 2.5, 0, 5, height);
        ctx.fillRect(bandB - 2.5, 0, 5, height);
        ctx.fillRect(innerX - (isRight ? 0 : 6), 0, 6, height);
      },
      { color: '#be9a58', metal: '#a8a8a8', rough: '#6e6e6e', bump: '#bebebe' }
    );

    // Fine beaded thread ticks
    paintZari(
      (ctx) => {
        for (let y = 0; y < height; y += 9) {
          ctx.fillRect(bandA + dir * 7 - 1.5, y, 3, 4);
          ctx.fillRect(bandB - dir * 7 - 1.5, y, 3, 4);
        }
      },
      { color: '#d6bc82', metal: '#b8b8b8', rough: '#626262', bump: '#d4d4d4' }
    );

    // Slender woven diamond check lattice inside border
    const midX = outerX + dir * borderW * 0.49;
    paintZari(
      (ctx) => {
        ctx.lineWidth = 1.6;
        const step = 36;
        for (let y = 0; y < height + step; y += step) {
          ctx.beginPath();
          ctx.moveTo(midX - dir * borderW * 0.2, y);
          ctx.lineTo(midX, y - step * 0.5);
          ctx.lineTo(midX + dir * borderW * 0.2, y);
          ctx.lineTo(midX, y + step * 0.5);
          ctx.closePath();
          ctx.stroke();
        }
      },
      { color: '#a88342', metal: '#969696', rough: '#747474', bump: '#b0b0b0' }
    );

    // Delicate alternating lotus rosettes & slender paisley motifs
    const motifStep = 76;
    for (let y = 26, idx = 0; y < height + motifStep; y += motifStep, idx++) {
      paintZari(
        (ctx) => {
          drawLotusMotif(
            ctx,
            midX,
            y,
            borderW * 0.16,
            ctx === cctx ? '#cda967' : ctx === mctx ? '#b4b4b4' : ctx === rctx ? '#666666' : '#cecece',
            ctx === cctx ? '#581425' : ctx === mctx ? '#0d0d0d' : ctx === rctx ? '#a2a2a2' : '#707070'
          );
        }
      );
      paintZari(
        (ctx) => {
          drawPaisleyMotif(
            ctx,
            midX + dir * 1.5,
            y + motifStep * 0.5,
            borderW * 0.13,
            isRight !== (idx % 2 === 0),
            ctx === cctx ? '#b99350' : ctx === mctx ? '#a4a4a4' : ctx === rctx ? '#707070' : '#c0c0c0'
          );
        }
      );
    }

    // Refined miniature South Indian temple spires (rekku) — delicate, not chunky
    paintZari(
      (ctx) => {
        const spireH = 22;
        const spireW = Math.round(borderW * 0.15);
        for (let y = 0; y < height + spireH; y += spireH) {
          ctx.beginPath();
          ctx.moveTo(innerX, y);
          ctx.lineTo(innerX + dir * spireW, y + spireH * 0.5);
          ctx.lineTo(innerX, y + spireH);
          ctx.closePath();
          ctx.fill();
        }
      },
      { color: '#c4a05e', metal: '#aaaaaa', rough: '#6c6c6c', bump: '#c2c2c2' }
    );
  };

  drawSideBorder(false);
  drawSideBorder(true);

  // --- SUBTLE, GRACEFUL WOVEN GOLD BUTTI ACROSS THE SILK BODY ---
  const bodyLeft = borderW + width * 0.065;
  const bodyRight = width - borderW - width * 0.065;
  const bodySpan = bodyRight - bodyLeft;
  const cols = 6;
  const rows = 11;

  for (let r = 0; r < rows; r++) {
    const rowY = ((r + 0.55) / rows) * (palluTopY - 22);
    const stagger = r % 2 === 0 ? 0 : 0.5;
    for (let c = 0; c < cols; c++) {
      const uFrac = (c + stagger) / cols;
      if (uFrac > 0.96 || uFrac < 0.02) continue;
      const cx = bodyLeft + uFrac * bodySpan;
      paintZari((ctx) => {
        drawLotusMotif(
          ctx,
          cx,
          rowY,
          8.8,
          ctx === cctx ? '#c7a463' : ctx === mctx ? '#ababab' : ctx === rctx ? '#6c6c6c' : '#c6c6c6',
          ctx === cctx ? '#dfc58c' : ctx === mctx ? '#bdbdbd' : ctx === rctx ? '#5e5e5e' : '#dadada'
        );
      });
    }
  }

  // --- REFINED GRAND PALLU PANEL (bottom 24%) ---
  const palluH = height - palluTopY;
  cctx.fillStyle = '#3d0c1a';
  cctx.fillRect(borderW, palluTopY, width - borderW * 2, palluH);

  const drawPalluBand = (y, h) => {
    paintZari((ctx) => ctx.fillRect(borderW, y, width - borderW * 2, h), {
      color: '#c4a05c',
      metal: '#b0b0b0',
      rough: '#666666',
      bump: '#c6c6c6',
    });
    if (h >= 16) {
      cctx.strokeStyle = '#5e3f16';
      cctx.lineWidth = 1.6;
      cctx.beginPath();
      for (let x = borderW; x <= width - borderW; x += 16) {
        const yy = y + h * 0.5 + (((x / 16) | 0) % 2 === 0 ? -h * 0.25 : h * 0.25);
        if (x === borderW) cctx.moveTo(x, yy);
        else cctx.lineTo(x, yy);
      }
      cctx.stroke();
    }
  };

  drawPalluBand(palluTopY, 20);
  drawPalluBand(palluTopY + 30, 7);
  drawPalluBand(palluTopY + 46, 4);
  drawPalluBand(height - 76, 8);
  drawPalluBand(height - 56, 22);
  drawPalluBand(height - 24, 5);
  drawPalluBand(height - 12, 12);

  // Delicate diamond kodivalli trellis
  const latTop = palluTopY + 62;
  const latBottom = height - 88;
  const latH = latBottom - latTop;
  const stepX = 64;
  const stepY = latH / 3;

  paintZari(
    (ctx) => {
      ctx.lineWidth = 2.4;
      for (let ry = 0; ry < 3; ry++) {
        const cy = latTop + (ry + 0.5) * stepY;
        for (let x = borderW; x < width - borderW; x += stepX) {
          const cx = x + stepX * 0.5;
          ctx.beginPath();
          ctx.moveTo(cx, cy - stepY * 0.46);
          ctx.lineTo(cx + stepX * 0.46, cy);
          ctx.lineTo(cx, cy + stepY * 0.46);
          ctx.lineTo(cx - stepX * 0.46, cy);
          ctx.closePath();
          ctx.stroke();
        }
      }
    },
    { color: '#b48f4c', metal: '#a2a2a2', rough: '#6e6e6e', bump: '#bebebe' }
  );

  // Small intricate lotus rosettes centered in each pallu diamond
  for (let ry = 0; ry < 3; ry++) {
    const cy = latTop + (ry + 0.5) * stepY;
    for (let x = borderW; x < width - borderW - 10; x += stepX) {
      const cx = x + stepX * 0.5;
      paintZari((ctx) => {
        drawLotusMotif(
          ctx,
          cx,
          cy,
          15.5,
          ctx === cctx ? '#d2b274' : ctx === mctx ? '#b8b8b8' : ctx === rctx ? '#626262' : '#d2d2d2',
          ctx === cctx ? '#5f1427' : ctx === mctx ? '#121212' : ctx === rctx ? '#a0a0a0' : '#6c6c6c'
        );
      });
    }
  }

  // Fine woven silk thread overlay cut across gold motifs so zari reads as real stitched thread
  cctx.fillStyle = 'rgba(54, 11, 22, 0.22)';
  bctx.fillStyle = 'rgba(72, 72, 72, 0.28)';
  for (let y = 0; y < height; y += 3) {
    cctx.fillRect(0, y, width, 1);
    bctx.fillRect(0, y, width, 1);
  }
  cctx.fillStyle = 'rgba(42, 8, 18, 0.14)';
  for (let x = 0; x < width; x += 4) {
    cctx.fillRect(x, 0, 1, height);
  }

  const colorPixels = cctx.getImageData(0, 0, width, height).data;
  const metalPixels = mctx.getImageData(0, 0, width, height).data;

  const configure = (canvas, isSRGB) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = maxAnisotropy;
    tex.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.needsUpdate = true;
    return tex;
  };

  const colorMap = configure(colorC, true);
  const metalnessMap = configure(metalC, false);
  const roughnessMap = configure(roughC, false);
  const bumpMap = configure(bumpC, false);

  return {
    colorMap,
    metalnessMap,
    roughnessMap,
    bumpMap,
    colorPixels,
    metalPixels,
    texWidth: width,
    texHeight: height,
    dispose() {
      colorMap.dispose();
      metalnessMap.dispose();
      roughnessMap.dispose();
      bumpMap.dispose();
    },
  };
}
