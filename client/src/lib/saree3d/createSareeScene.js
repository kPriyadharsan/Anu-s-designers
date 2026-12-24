import * as THREE from 'three';
import { createStudioEnvironment, createSareePBRTextures } from './sareeTextures.js';
import {
  createSareeMeshGeometry,
  createZariEdgePiping,
  createKuchuTassels,
} from './sareeGeometry.js';
import {
  patchSareeDissolveMaterial,
  createSareeVoxelCloud,
  createGoldDustMotes,
  createSpotlightBeam,
} from './sareeParticles.js';

/**
 * Optional drop-in hook for a future owner-supplied GLB saree scan.
 * Kept null so zero failed network requests occur while the procedural
 * Kanjeevaram silk & zari 3D sculpture powers the homepage experience.
 */
export const CUSTOM_GLB_PATH = null;

// Preserved real flat-lay / no-face studio work photos orbiting the 3D saree in Scene 04
const ORBIT_PANEL_PHOTOS = [
  '/images/portfolio/pink-scalloped-sleeve.jpg',
  '/images/portfolio/mauve-floral-sleeve.jpg',
  '/images/portfolio/magenta-neckline-detail.jpg',
  '/images/portfolio/blue-pleated-sleeve.jpg',
  '/images/portfolio/turquoise-gold-cuff.jpg',
];

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smoothstep = (e0, e1, x) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;

const FOV_DEG = 36;
const TAN_HALF_FOV = Math.tan((FOV_DEG * Math.PI) / 360);

// Non-colliding fixed portrait corner-halo slots for mobile (360/390/430) & portrait tablet (768x1024)
// Strictly outside the central rotating 3D saree vertical band; card 4 swaps cleanly in-place with card 1.
const PORTRAIT_CORNER_SLOTS = [
  { x: -0.84, ySign: 1, z: 0.18, ry: 0.12, rx: 0.03 },
  { x: 0.84, ySign: 1, z: 0.24, ry: -0.12, rx: 0.03 },
  { x: -0.84, ySign: -1, z: 0.22, ry: 0.12, rx: -0.03 },
  { x: 0.84, ySign: -1, z: 0.16, ry: -0.12, rx: -0.03 },
];

// Wide non-colliding desktop gallery wing slots (strictly outside central saree radius)
const DESKTOP_SLOTS = [
  { x: -3.28, y: 0.9, z: -0.25, ry: 0.22, rx: 0.03 },
  { x: -2.55, y: -0.84, z: 0.65, ry: 0.16, rx: -0.03 },
  { x: 2.68, y: 0.86, z: 0.58, ry: -0.18, rx: 0.03 },
  { x: 3.35, y: -0.86, z: -0.22, ry: -0.24, rx: -0.03 },
  { x: 0.0, y: 1.62, z: -2.5, ry: 0.0, rx: 0.05 },
];

function computeCameraZ(aspect, isPortrait) {
  if (isPortrait) {
    // Guarantee consistent horizontal world half-width (~1.62 units) across 360px, 390px, 430px & 768px portrait
    return Math.max(9.8, 1.62 / (TAN_HALF_FOV * Math.max(0.38, aspect)));
  }
  // Guarantee spacious wing clearance for all 5 desktop gallery cards across 1280px & 1440px
  return Math.max(8.4, 4.18 / (TAN_HALF_FOV * Math.max(1.05, aspect)));
}

/**
 * Creates the scroll-driven Three.js 3D silk saree scene.
 * Preserves the exact 6-scene storytelling sequence while refining fabric softness,
 * collision-free gallery orbit, mobile card visibility, lighting, and scroll damping.
 */
export function createSareeScene(canvas, { reducedMotion = false } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  let viewWidth = canvas.clientWidth || window.innerWidth;
  let viewHeight = canvas.clientHeight || window.innerHeight;
  let aspect = viewWidth / Math.max(1, viewHeight);
  let isPortrait = aspect < 1.02;
  let isCompactMobile = viewWidth < 768;

  const capDpr = () => Math.min(window.devicePixelRatio || 1, isCompactMobile ? 1.5 : 2);
  renderer.setPixelRatio(capDpr());
  renderer.setSize(viewWidth, viewHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.98;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(FOV_DEG, aspect, 0.1, 40);
  let baseCamZ = computeCameraZ(aspect, isPortrait);
  camera.position.set(0, 0, baseCamZ);

  // Soft diffused studio softbox environment (no harsh plastic streaks)
  const envRT = createStudioEnvironment(renderer);
  scene.environment = envRT.texture;

  // Soft sculpting couture 3-point lighting
  const ambient = new THREE.AmbientLight('#f2e6d8', 0.58);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight('#f6e5c8', 1.45);
  keyLight.position.set(5.2, 5.8, 6.4);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight('#8a3148', 0.85);
  fillLight.position.set(-5.8, 0.8, 4.2);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight('#ebe3d6', 1.05);
  rimLight.position.set(-2.6, 4.2, -5.8);
  scene.add(rimLight);

  // Fine handloom Kanjeevaram silk & muted antique-gold zari PBR textures
  const texSet = createSareePBRTextures({
    width: isCompactMobile ? 768 : 1024,
    height: isCompactMobile ? 1152 : 1536,
    maxAnisotropy: Math.min(renderer.capabilities.getMaxAnisotropy(), 8),
  });

  const dissolveUniforms = {
    uDissolve: { value: 0.0 },
    uCloudSpread: { value: 0.0 },
    uTime: { value: 0.0 },
  };

  const sareeGroup = new THREE.Group();
  scene.add(sareeGroup);

  const gridU = isCompactMobile ? 42 : 56;
  const gridV = isCompactMobile ? 60 : 80;

  // 1. High-density smooth sculpted silk cloth (no clearcoat / no plastic glare)
  const sareeGeo = createSareeMeshGeometry(isCompactMobile ? 88 : 128, isCompactMobile ? 120 : 168);
  const sareeMat = new THREE.MeshPhysicalMaterial({
    map: texSet.colorMap,
    metalnessMap: texSet.metalnessMap,
    roughnessMap: texSet.roughnessMap,
    bumpMap: texSet.bumpMap,
    bumpScale: 0.018,
    metalness: 1.0, // Controlled per-pixel by metalnessMap (~0.02 silk, ~0.68 woven zari)
    roughness: 1.0, // Controlled per-pixel by roughnessMap (~0.66 silk, ~0.42 woven zari)
    sheen: 0.65,
    sheenColor: new THREE.Color('#a84b62'),
    sheenRoughness: 0.72,
    clearcoat: 0.0,
    side: THREE.DoubleSide,
  });
  patchSareeDissolveMaterial(sareeMat, gridU, gridV, dissolveUniforms);

  const sareeMesh = new THREE.Mesh(sareeGeo, sareeMat);
  sareeGroup.add(sareeMesh);

  // 2. Ultra-slim soft rolled woven selvedge hem
  const pipingGeos = createZariEdgePiping(isCompactMobile ? 80 : 112);
  const pipingMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#b69254'),
    metalness: 0.52,
    roughness: 0.54,
    transparent: true,
    opacity: 1,
  });
  const pipeLeft = new THREE.Mesh(pipingGeos.left, pipingMat);
  const pipeRight = new THREE.Mesh(pipingGeos.right, pipingMat);
  sareeGroup.add(pipeLeft, pipeRight);

  // 3. Delicate hanging 3D woven silk & antique-gold thread tassels (kuchus)
  const tassels = createKuchuTassels(isCompactMobile ? 18 : 24);
  sareeGroup.add(tassels.group);

  // 4. Exact cell-synchronized GPU 3D voxel tile cloud (spread & perfect re-merge)
  const voxelCloud = createSareeVoxelCloud({
    gridU,
    gridV,
    colorPixels: texSet.colorPixels,
    metalPixels: texSet.metalPixels,
    texWidth: texSet.texWidth,
    texHeight: texSet.texHeight,
    uniforms: dissolveUniforms,
  });
  sareeGroup.add(voxelCloud.mesh);

  // 5. Subtle champagne-gold dust motes inside Scene 03 cloud
  const dust = createGoldDustMotes(isCompactMobile ? 140 : 220, dissolveUniforms);
  sareeGroup.add(dust.points);

  // 6. Volumetric diagonal spotlight beam
  const spotlight = createSpotlightBeam();
  scene.add(spotlight.mesh);

  // 7. Preserved real studio-work framed panels (collision-free + large on mobile)
  const panelsGroup = new THREE.Group();
  scene.add(panelsGroup);
  const textureLoader = new THREE.TextureLoader();
  const panelTextures = [];
  const panelFrameGeo = new THREE.BoxGeometry(1.06, 1.32, 0.022);
  const panelFaceGeo = new THREE.PlaneGeometry(0.99, 1.25);

  const panelEntries = ORBIT_PANEL_PHOTOS.map((url) => {
    const tex = textureLoader.load(url, () => {
      if (reducedMotion) render();
    });
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    panelTextures.push(tex);

    const fMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#c5a46d'),
      metalness: 0.62,
      roughness: 0.44,
      transparent: true,
      opacity: 0,
    });
    const faceMat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });

    const card = new THREE.Group();
    const frame = new THREE.Mesh(panelFrameGeo, fMat);
    const frontFace = new THREE.Mesh(panelFaceGeo, faceMat);
    frontFace.position.z = 0.013;
    const backFace = new THREE.Mesh(panelFaceGeo, faceMat);
    backFace.position.z = -0.013;
    backFace.rotation.y = Math.PI;
    card.add(frame, frontFace, backFace);
    card.visible = false;
    panelsGroup.add(card);

    return { card, frameMat: fMat, faceMat };
  });

  // Smooth damped interpolation state
  let targetProgress = 0;
  let smoothProgress = 0;
  let pointerX = 0;
  let pointerY = 0;
  let smoothPointerX = 0;
  let smoothPointerY = 0;
  let rafId = null;
  let disposed = false;
  let paused = false;
  let lastFrameMs = performance.now();
  const clockStart = performance.now();

  const applyChoreography = (p, tSec) => {
    // --- EXACT DISSOLVE & RE-MERGE ENVELOPE ---
    const spreadIn = smoothstep(0.22, 0.4, p);
    const remergeOut = 1.0 - smoothstep(0.48, 0.62, p);
    const dissolve = spreadIn * remergeOut;
    const cloudSpread = smoothstep(0.26, 0.42, p) * (1.0 - smoothstep(0.47, 0.6, p));

    dissolveUniforms.uDissolve.value = dissolve;
    dissolveUniforms.uCloudSpread.value = cloudSpread;
    dissolveUniforms.uTime.value = tSec;

    const pipingAlpha = 1.0 - smoothstep(0.02, 0.24, dissolve);
    pipingMat.opacity = pipingAlpha;
    pipeLeft.visible = pipingAlpha > 0.02;
    pipeRight.visible = pipingAlpha > 0.02;

    tassels.update(dissolve, cloudSpread, tSec);

    // --- SAREE TRANSFORM ACROSS PRESERVED SCENES 01 -> 05 ---
    const tCenter = smoothstep(0.04, 0.22, p);
    const tCloud = smoothstep(0.22, 0.42, p);
    const tHeroReturn = smoothstep(0.56, 0.7, p);
    const tCloseUp = smoothstep(0.78, 0.98, p);

    const idleFloatY = reducedMotion ? 0 : Math.sin(tSec * 1.05) * 0.045 * (1 - tCloseUp * 0.5);
    const idleTiltY = reducedMotion ? 0 : Math.sin(tSec * 0.65) * 0.035;

    let gx;
    let gy;
    let gz;
    let gScale;
    let rotY;
    let rotX;
    let rotZ;

    if (isPortrait) {
      // Scene 01: Brand name sits in the UPPER viewport; saree owns the main space BELOW it!
      // Exact sizing keeps 360px, 390px, 430px & 768px portrait free of CTA overlap
      const heroScale = viewWidth < 380 ? 0.54 : viewWidth < 410 ? 0.6 : 0.66;
      const heroY = viewWidth < 380 ? -1.46 : viewWidth < 410 ? -1.34 : -1.04;

      gx = lerp(0.04, 0.0, tCenter);
      gy = lerp(heroY, 0.04, tCenter);
      gz = 0.0;
      gScale = lerp(heroScale, 0.62, tCenter);

      gScale = lerp(gScale, 0.52, cloudSpread);
      gy = lerp(gy, 0.02, tHeroReturn);
      gScale = lerp(gScale, 0.52, tHeroReturn); // Guaranteed clearance from top & bottom card rows

      // Scene 05: oversized macro silk & antique-gold zari pallu reveal
      gx = lerp(gx, 0.08, tCloseUp);
      gy = lerp(gy, 1.32, tCloseUp);
      gz = lerp(gz, 2.75, tCloseUp);
      gScale = lerp(gScale, 1.36, tCloseUp);

      rotY = -0.26 + p * Math.PI * 2.05 + idleTiltY;
      rotX = lerp(0.08, 0.04, tCenter) + lerp(0, -0.14, tCloseUp);
      rotZ = lerp(-0.06, 0.03, tCenter) + lerp(0, -0.04, tCloseUp);
    } else {
      // Desktop: Brand name sits upper-left; saree owns center-right & lower stage
      gx = lerp(1.62, 0.0, tCenter);
      gy = lerp(-0.34, 0.02, tCenter);
      gz = 0.0;
      gScale = lerp(0.92, 0.8, tCenter);

      gScale = lerp(gScale, 0.66, cloudSpread);
      gScale = lerp(gScale, 0.8, tHeroReturn); // Guaranteed wing clearance from all 5 gallery cards

      // Scene 05: dramatic oversized macro silk & zari pallu close-up
      gx = lerp(gx, 0.2, tCloseUp);
      gy = lerp(gy, 1.38, tCloseUp);
      gz = lerp(gz, 3.0, tCloseUp);
      gScale = lerp(gScale, 1.28, tCloseUp);

      rotY = -0.34 + p * Math.PI * 2.1 + idleTiltY;
      rotX = lerp(0.08, 0.03, tCenter) + lerp(0, -0.16, tCloseUp);
      rotZ = lerp(-0.1, 0.03, tCenter) + lerp(0, -0.06, tCloseUp);
    }

    sareeGroup.position.set(gx, gy + idleFloatY, gz);
    sareeGroup.scale.setScalar(gScale);
    sareeGroup.rotation.set(
      rotX + smoothPointerY * 0.06,
      rotY + smoothPointerX * 0.12,
      rotZ
    );

    camera.position.z = lerp(baseCamZ, isPortrait ? baseCamZ * 0.68 : 6.2, tCloseUp);
    camera.position.x = smoothPointerX * 0.14 * (1 - tCloseUp * 0.6);
    camera.position.y = lerp(0, -0.06, tCloud) + smoothPointerY * 0.1;
    camera.lookAt(0, 0, 0);

    // Subtle volumetric diagonal spotlight
    const spotVal =
      0.035 +
      smoothstep(0.18, 0.4, p) * 0.095 +
      smoothstep(0.68, 0.94, p) * 0.04;
    spotlight.setIntensity(reducedMotion ? 0.05 : spotVal);
    spotlight.setTime(tSec);

    // --- COLLISION-FREE SURROUNDING REAL STUDIO PANELS (Scene 04: 0.56 -> 0.85) ---
    const panelIn = smoothstep(0.56, 0.64, p);
    const panelOut = 1.0 - smoothstep(0.77, 0.85, p);
    const panelAlpha = reducedMotion ? 0 : panelIn * panelOut;
    const cyclePhase = (p - 0.56) * 5.8;

    for (let i = 0; i < panelEntries.length; i++) {
      const e = panelEntries[i];
      if (panelAlpha <= 0.01) {
        e.card.visible = false;
        continue;
      }

      e.card.visible = true;
      const spreadExit = (1.0 - panelOut) * 1.15;

      if (isPortrait) {
        // Fixed non-colliding corner slots dynamically tuned to portrait viewport height:
        // Cards NEVER cross behind/through the rotating 3D saree or overlap each other!
        // Card 4 swaps cleanly in-place inside Top-Right slot halfway through Scene 04.
        const halfH = baseCamZ * TAN_HALF_FOV;
        const yBandTop = Math.min(2.06, halfH * 0.61);
        const yBandBot = Math.min(1.98, halfH * 0.6);
        const swapT = smoothstep(0.67, 0.72, p);

        const slotIdx = i === 4 ? 1 : i;
        const s = PORTRAIT_CORNER_SLOTS[slotIdx];
        const baseY = s.ySign > 0 ? yBandTop : -yBandBot;
        const bob = Math.sin(tSec * 1.0 + slotIdx * 1.35) * 0.035;
        const driftX = Math.sin(cyclePhase * 0.5 + slotIdx) * 0.04;
        const exitY = s.ySign * spreadExit * 1.35;

        let localFade = 1.0;
        let depthBump = 0.0;
        if (i === 1) {
          localFade = 1.0 - swapT;
          depthBump = -swapT * 0.4;
        } else if (i === 4) {
          localFade = swapT;
          depthBump = -(1.0 - swapT) * 0.4;
        }

        if (localFade <= 0.01) {
          e.card.visible = false;
          continue;
        }

        e.card.position.set(
          s.x + driftX + Math.sign(s.x) * spreadExit * 0.35,
          baseY + bob + exitY,
          s.z + depthBump
        );
        e.card.rotation.set(s.rx, s.ry + driftX * 0.6, 0);
        // Large crisp readable cards (~0.91 x 1.14 world units => ~110-137px on 390px screens)
        const cardScale = (viewWidth >= 600 ? 0.96 : 0.86) * (0.88 + panelIn * 0.12);
        e.card.scale.setScalar(cardScale * (0.94 + localFade * 0.06));

        e.faceMat.opacity = panelAlpha * localFade * 0.98;
        e.frameMat.opacity = panelAlpha * localFade * 0.8;
      } else {
        // Wide non-colliding desktop gallery wings with subtle gentle 3D drift
        const s = DESKTOP_SLOTS[i];
        const drift = Math.sin(cyclePhase * 0.5 + i * 1.25) * 0.14;
        const bob = Math.sin(tSec * 0.95 + i * 1.3) * 0.06;
        const exitX = Math.sign(s.x || 0) * spreadExit * 1.6;
        const exitY = s.x === 0 ? spreadExit * 1.4 : 0;

        e.card.position.set(
          s.x + (s.x !== 0 ? Math.sign(s.x) * drift * 0.45 : drift * 1.5) + exitX,
          s.y + bob + exitY,
          s.z + Math.cos(cyclePhase * 0.4 + i) * 0.12
        );
        e.card.rotation.set(s.rx, s.ry + drift * 0.25, 0);
        e.card.scale.setScalar((s.x === 0 ? 0.92 : 1.04) * (0.86 + panelIn * 0.14));

        e.faceMat.opacity = panelAlpha * (s.z < -1.5 ? 0.72 : 0.98);
        e.frameMat.opacity = panelAlpha * (s.z < -1.5 ? 0.55 : 0.78);
      }
    }
  };

  const render = () => {
    if (disposed) return;
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameMs) * 0.001));
    lastFrameMs = now;

    // Frame-rate-independent smooth damping eliminates scroll-wheel & touch jitter
    const damp = 1 - Math.exp(-dt * 9.5);
    smoothProgress += (targetProgress - smoothProgress) * damp;
    if (Math.abs(targetProgress - smoothProgress) < 0.0004) {
      smoothProgress = targetProgress;
    }

    const pDamp = 1 - Math.exp(-dt * 6.5);
    smoothPointerX += (pointerX - smoothPointerX) * pDamp;
    smoothPointerY += (pointerY - smoothPointerY) * pDamp;

    const tSec = (now - clockStart) * 0.001;
    applyChoreography(smoothProgress, tSec);
    renderer.render(scene, camera);
  };

  const tick = () => {
    rafId = null;
    if (disposed || reducedMotion || paused) return;
    render();
    rafId = window.requestAnimationFrame(tick);
  };

  if (reducedMotion) {
    applyChoreography(0, 0);
    renderer.render(scene, camera);
  } else {
    rafId = window.requestAnimationFrame(tick);
  }

  return {
    setPaused(nextPaused) {
      if (disposed || reducedMotion) return;
      const shouldPause = Boolean(nextPaused);
      if (shouldPause === paused) return;
      paused = shouldPause;
      if (paused) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        lastFrameMs = performance.now();
        if (rafId === null) {
          rafId = window.requestAnimationFrame(tick);
        }
      }
    },
    setProgress(nextP, { immediate = false } = {}) {
      targetProgress = clamp01(nextP);
      if (immediate || reducedMotion) {
        smoothProgress = targetProgress;
        if (reducedMotion) {
          applyChoreography(smoothProgress, 0);
          renderer.render(scene, camera);
        }
      }
    },
    setPointer(nx, ny) {
      pointerX = nx;
      pointerY = ny;
    },
    setSize(width, height) {
      if (disposed || width <= 0 || height <= 0) return;
      viewWidth = width;
      viewHeight = height;
      aspect = width / Math.max(1, height);
      isPortrait = aspect < 1.02;
      isCompactMobile = width < 768;
      baseCamZ = computeCameraZ(aspect, isPortrait);
      const dpr = capDpr();
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      dust.setPixelRatio(dpr);
      if (reducedMotion) {
        applyChoreography(smoothProgress, 0);
        renderer.render(scene, camera);
      }
    },
    renderStatic() {
      targetProgress = 0;
      smoothProgress = 0;
      applyChoreography(0, 0);
      renderer.render(scene, camera);
    },
    dispose() {
      disposed = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      sareeGeo.dispose();
      sareeMat.dispose();
      pipingGeos.left.dispose();
      pipingGeos.right.dispose();
      pipingMat.dispose();
      tassels.dispose();
      voxelCloud.dispose();
      dust.dispose();
      spotlight.dispose();
      panelFrameGeo.dispose();
      panelFaceGeo.dispose();
      panelEntries.forEach((e) => {
        e.faceMat.dispose();
        e.frameMat.dispose();
      });
      panelTextures.forEach((t) => t.dispose());
      texSet.dispose();
      envRT.dispose();
      renderer.dispose();
    },
  };
}
