import * as THREE from 'three';
import {
  createStudioEnvironment,
  createPalluPBRTextures,
  createSkirtPBRTextures,
} from './sareeTextures.js';
import {
  createDrapedSareeParts,
  createPalluTassels,
  createBorderSelvedge,
} from './sareeGeometry.js';
import {
  patchSareeDissolveMaterial,
  createMultiPartSareeVoxelCloud,
  createGoldDustMotes,
  createSpotlightBeam,
  createOrbitRingHalo,
} from './sareeParticles.js';

/**
 * Optional drop-in hook for a future owner-supplied GLB saree scan.
 * Kept null so zero failed network requests occur while the procedural
 * crimson-and-gold Banarasi/Kanchipuram silk 3D sculpture powers the hero.
 */
export const CUSTOM_GLB_PATH = null;

// 6 real flat-lay / no-face studio work photos evenly orbiting the spinning 3D saree (60° spacing)
const ORBIT_PANEL_PHOTOS = [
  '/images/portfolio/mauve-floral-sleeve.jpg',
  '/images/portfolio/green-collar-blouse.jpg',
  '/images/portfolio/turquoise-gold-cuff.jpg',
  '/images/portfolio/magenta-neckline-detail.jpg',
  '/images/portfolio/blue-pleated-sleeve.jpg',
  '/images/portfolio/teal-yellow-floral.jpg',
];

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smoothstep = (e0, e1, x) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;

const FOV_DEG = 36;
const TAN_HALF_FOV = Math.tan((FOV_DEG * Math.PI) / 360);

function computeCameraZ(aspect, isPortrait) {
  if (isPortrait) {
    // Guarantee consistent horizontal world half-width (~1.90 units) across 360px, 390px, 430px & 768px portrait
    return Math.max(10.8, 1.90 / (TAN_HALF_FOV * Math.max(0.38, aspect)));
  }
  // Guarantee generous clearance for the wide 3D spinning orbital photo carousel on desktop
  return Math.max(8.4, 4.35 / (TAN_HALF_FOV * Math.max(1.05, aspect)));
}

/**
 * Creates the scroll-driven Three.js 3D crimson-and-gold silk saree scene:
 * - Scene 01: Exact iconic diagonal-draped folded saree silhouette (7 fanning pleats,
 *             wide ornate zari diagonal border, 4 stepped fringed pallu folds)
 * - Scene 02: Smooth glide to center showing sculpted 3D silk volume
 * - Scene 03: Cell-synchronized GPU dissolve into tumbling 3D crimson & gold voxel tiles
 * - Scene 04: Exact voxel re-merge + TRUE 3D spinning orbital ring of 6 real studio photos
 *             revolving around the spinning saree like a luxury turntable showcase
 * - Scene 05: Oversized macro close-up revealing the woven zari border & floral silk detail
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
  renderer.toneMappingExposure = 0.96;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV_DEG, aspect, 0.1, 45);
  let baseCamZ = computeCameraZ(aspect, isPortrait);
  camera.position.set(0, 0, baseCamZ);

  // Soft warm luxury softbox studio environment
  const envRT = createStudioEnvironment(renderer);
  scene.environment = envRT.texture;

  // Sculpting 3-point couture lighting tuned for deep velvety crimson silk & sparkling antique gold
  const ambient = new THREE.AmbientLight('#f2ded0', 0.44);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight('#fff0d2', 1.62);
  keyLight.position.set(5.4, 5.2, 6.8);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight('#962226', 0.56);
  fillLight.position.set(-5.8, 0.8, 4.4);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight('#f4ead9', 1.18);
  rimLight.position.set(-2.4, 4.2, -6.2);
  scene.add(rimLight);

  const backFill = new THREE.DirectionalLight('#e2b86e', 0.68);
  backFill.position.set(3.2, -1.8, -5.8);
  scene.add(backFill);

  // High-resolution dedicated PBR textures for Pallu & Pleated Skirt
  const texSize = isCompactMobile ? 768 : 1024;
  const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  const palluTex = createPalluPBRTextures({ size: texSize, maxAnisotropy: maxAniso });
  const skirtTex = createSkirtPBRTextures({ size: texSize, maxAnisotropy: maxAniso });
  const texturesByKind = { pallu: palluTex, skirt: skirtTex };

  const dissolveUniforms = {
    uDissolve: { value: 0.0 },
    uCloudSpread: { value: 0.0 },
    uTime: { value: 0.0 },
  };

  const sareeGroup = new THREE.Group();
  scene.add(sareeGroup);

  // 1. Complete multi-layer sculpted 3D silk saree (pleat skirt, back drape, pallu + 3 stepped folds)
  const parts = createDrapedSareeParts({ compact: isCompactMobile });
  const partMaterials = [];

  parts.forEach((part) => {
    const tex = texturesByKind[part.texKind];
    // Compute exact UV domain offset/span so fragment dissolve matches parametric voxel cloud 1:1
    const [u0, v0] = part.uvMapper(0, 0);
    const [u1, v1] = part.uvMapper(1, 1);

    const mat = new THREE.MeshPhysicalMaterial({
      map: tex.colorMap,
      metalnessMap: tex.metalnessMap,
      roughnessMap: tex.roughnessMap,
      bumpMap: tex.bumpMap,
      bumpScale: 0.02,
      metalness: 1.0, // Per-pixel: ~0.04 silk, ~0.82 woven zari
      roughness: 1.0, // Per-pixel: ~0.49 silk, ~0.30 woven zari
      sheen: 0.42,
      sheenColor: new THREE.Color('#c81c22'),
      sheenRoughness: 0.62,
      clearcoat: 0.0,
      side: THREE.DoubleSide,
    });

    patchSareeDissolveMaterial(
      mat,
      {
        gridU: part.gridU,
        gridV: part.gridV,
        regionSeed: part.regionSeed,
        uvOrigin: [u0, v0],
        uvSpan: [u1 - u0, v1 - v0],
      },
      dissolveUniforms
    );

    const mesh = new THREE.Mesh(part.geometry, mat);
    sareeGroup.add(mesh);
    partMaterials.push(mat);
  });

  // 2. Slim braided gold selvedge edges along outer pallu diagonal & skirt right edge
  const selvedgeGeos = createBorderSelvedge(parts, isCompactMobile ? 54 : 76);
  const selvedgeMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#d8b058'),
    metalness: 0.72,
    roughness: 0.36,
    transparent: true,
    opacity: 1,
  });
  const selvedgePallu = new THREE.Mesh(selvedgeGeos.palluRight, selvedgeMat);
  const selvedgeSkirt = new THREE.Mesh(selvedgeGeos.skirtRight, selvedgeMat);
  sareeGroup.add(selvedgePallu, selvedgeSkirt);

  // 3. Delicate golden-ivory silk tassels (kuchus) along ALL 4 stepped pallu hems
  const tassels = createPalluTassels(parts);
  sareeGroup.add(tassels.group);

  // 4. Single GPU-instanced voxel cloud synchronized across ALL 6 saree layers
  const voxelCloud = createMultiPartSareeVoxelCloud(parts, texturesByKind, dissolveUniforms);
  sareeGroup.add(voxelCloud.mesh);

  // 5. Champagne-gold zari dust motes swirling inside Scene 03 cloud
  const dust = createGoldDustMotes(isCompactMobile ? 140 : 220, dissolveUniforms);
  sareeGroup.add(dust.points);

  // 6. Volumetric diagonal spotlight beam
  const spotlight = createSpotlightBeam();
  scene.add(spotlight.mesh);

  // 7. Whisper-thin antique-gold orbital ring halo reinforcing the spinning carousel in Scene 04
  const orbitRing = createOrbitRingHalo(128);
  scene.add(orbitRing.group);

  // 8. 6 real studio-work framed cards orbiting smoothly around the spinning 3D saree
  const panelsGroup = new THREE.Group();
  scene.add(panelsGroup);
  const textureLoader = new THREE.TextureLoader();
  const panelTextures = [];
  const panelFrameGeo = new THREE.BoxGeometry(1.01, 1.27, 0.02);
  const panelFaceGeo = new THREE.PlaneGeometry(0.96, 1.22);

  const panelEntries = ORBIT_PANEL_PHOTOS.map((url) => {
    const tex = textureLoader.load(url, () => {
      if (reducedMotion) render();
    });
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    panelTextures.push(tex);

    const frameMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#d2ad62'),
      metalness: 0.72,
      roughness: 0.36,
      transparent: true,
      opacity: 0,
    });
    // Zero color tint or filters on real studio work photos
    const faceMat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });

    const card = new THREE.Group();
    const frame = new THREE.Mesh(panelFrameGeo, frameMat);
    const frontFace = new THREE.Mesh(panelFaceGeo, faceMat);
    frontFace.position.z = 0.014;
    const backFace = new THREE.Mesh(panelFaceGeo, faceMat);
    backFace.position.z = -0.014;
    backFace.rotation.y = Math.PI;
    card.add(frame, frontFace, backFace);
    card.visible = false;
    panelsGroup.add(card);

    return { card, frameMat, faceMat };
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
  let carouselPaused = false;
  let orbitClockSec = 0;
  let lastFrameMs = performance.now();
  const clockStart = performance.now();

  const applyChoreography = (p, tSec) => {
    // --- EXACT DISSOLVE & RE-MERGE ENVELOPE (Scene 03) ---
    const spreadIn = smoothstep(0.22, 0.39, p);
    const remergeOut = 1.0 - smoothstep(0.45, 0.56, p);
    const dissolve = spreadIn * remergeOut;
    const cloudSpread = smoothstep(0.26, 0.40, p) * (1.0 - smoothstep(0.44, 0.55, p));

    dissolveUniforms.uDissolve.value = dissolve;
    dissolveUniforms.uCloudSpread.value = cloudSpread;
    dissolveUniforms.uTime.value = tSec;

    const selvedgeAlpha = 1.0 - smoothstep(0.02, 0.22, dissolve);
    selvedgeMat.opacity = selvedgeAlpha;
    selvedgePallu.visible = selvedgeAlpha > 0.02;
    selvedgeSkirt.visible = selvedgeAlpha > 0.02;

    tassels.update(dissolve, cloudSpread, tSec);

    // --- SCENE TRANSITIONS (01 Hero -> 02 Center -> 03 Dissolve -> 04 Spin Carousel -> 05 Macro) ---
    const tCenter = smoothstep(0.04, 0.21, p);
    const tCloud = smoothstep(0.22, 0.42, p);
    const tCarouselIn = smoothstep(0.54, 0.63, p);
    const tCarouselOut = 1.0 - smoothstep(0.79, 0.87, p);
    const carouselAlpha = reducedMotion ? 0 : tCarouselIn * tCarouselOut;
    const tCloseUp = smoothstep(0.84, 0.99, p);

    // Continuous smooth orbital turntable angle (scroll-driven full 360°+ spin + pausable idle turntable!)
    const orbitProgress = clamp01((p - 0.54) / (0.87 - 0.54));
    const idleSpin = reducedMotion ? 0 : orbitClockSec * 0.26;
    const orbitAngle = orbitProgress * Math.PI * 2.25 + idleSpin * carouselAlpha;

    // Gentle living float on the saree
    const idleFloatY = reducedMotion ? 0 : Math.sin(tSec * 1.1) * 0.04 * (1 - tCloseUp * 0.6);
    const idleSwayY = reducedMotion ? 0 : Math.sin(tSec * 0.65) * 0.04 * (1 - carouselAlpha);

    // Saree spins gracefully in exact sync with the orbiting photo carousel!
    // Front view (0°) at Scene 01 -> gentle depth turn in Scene 02 -> full synchronized 360°+ spin in Scene 04 -> macro front-angled pallu in Scene 05
    const preSpinY = lerp(-0.07, 0.42, tCenter);
    const carouselSpinY = orbitProgress * Math.PI * 2.0 + idleSpin * 0.92;
    const spinBlend = tCarouselIn * (1.0 - tCloseUp);
    const rotYBase = lerp(preSpinY, carouselSpinY * 1.0, spinBlend) + idleSwayY;
    // Smoothly return toward a rich front-3/4 angle showcasing the diagonal zari border & stepped pallu in Scene 05
    const macroAngleY = Math.PI * 2.0 - 0.14;
    const rotY = lerp(rotYBase, macroAngleY, tCloseUp);

    let gx;
    let gy;
    let gz;
    let gScale;
    let rotX;
    let rotZ;

    const orbitCenterY = isPortrait ? 0.14 : 0.04;

    if (isPortrait) {
      // Scene 01: Brand headline owns upper viewport; iconic red-and-gold saree owns lower stage!
      const heroScale = viewWidth < 380 ? 0.72 : viewWidth < 410 ? 0.84 : 0.90;
      const heroY = viewWidth < 380 ? -1.44 : viewWidth < 410 ? -1.26 : -1.04;

      gx = lerp(0.03, 0.0, tCenter);
      gy = lerp(heroY, orbitCenterY, tCenter);
      gz = 0.0;
      gScale = lerp(heroScale, 0.66, tCenter);

      gScale = lerp(gScale, 0.56, cloudSpread);
      gScale = lerp(gScale, 0.52, carouselAlpha); // Guaranteed clearance from orbiting photo ring

      // Scene 05: balanced oversized macro diagonal gold border & stepped pallu close-up
      gx = lerp(gx, 0.06, tCloseUp);
      gy = lerp(gy, 0.28, tCloseUp);
      gz = lerp(gz, 2.02, tCloseUp);
      gScale = lerp(gScale, 1.24, tCloseUp);

      rotX = lerp(0.03, 0.04, tCenter) + lerp(0, -0.06, tCloseUp);
      rotZ = lerp(0.0, 0.02, tCenter) + lerp(0, -0.04, tCloseUp);
    } else {
      // Desktop: Upper-left headline; iconic reference saree commands the center-right stage
      gx = lerp(1.38, 0.0, tCenter);
      gy = lerp(-0.08, orbitCenterY, tCenter);
      gz = 0.0;
      gScale = lerp(1.08, 0.84, tCenter);

      gScale = lerp(gScale, 0.72, cloudSpread);
      gScale = lerp(gScale, 0.78, carouselAlpha); // Spacious clearance inside desktop orbital ring

      // Scene 05: dramatic macro zoom onto the diagonal gold zari border & crimson pleats
      gx = lerp(gx, 0.32, tCloseUp);
      gy = lerp(gy, 0.34, tCloseUp);
      gz = lerp(gz, 2.25, tCloseUp);
      gScale = lerp(gScale, 1.18, tCloseUp);

      rotX = lerp(0.02, 0.03, tCenter) + lerp(0, -0.08, tCloseUp);
      rotZ = lerp(0.0, 0.015, tCenter) + lerp(0, -0.03, tCloseUp);
    }

    sareeGroup.position.set(gx, gy + idleFloatY, gz);
    sareeGroup.scale.setScalar(gScale);
    sareeGroup.rotation.set(
      rotX + smoothPointerY * 0.05,
      rotY + smoothPointerX * 0.12,
      rotZ
    );

    camera.position.z = lerp(baseCamZ, isPortrait ? baseCamZ * 0.66 : 6.1, tCloseUp);
    camera.position.x = smoothPointerX * 0.14 * (1 - tCloseUp * 0.55);
    camera.position.y = lerp(0, -0.04, tCloud) + smoothPointerY * 0.1;
    camera.lookAt(0, 0, 0);

    // Subtle volumetric diagonal spotlight highlighting crimson silk & gold zari
    const spotVal =
      0.032 +
      smoothstep(0.18, 0.4, p) * 0.095 +
      carouselAlpha * 0.04 +
      smoothstep(0.84, 0.96, p) * 0.038;
    spotlight.setIntensity(reducedMotion ? 0.045 : spotVal);
    spotlight.setTime(tSec);

    // --- TRUE 3D SPINNING ORBITAL CAROUSEL OF 6 REAL STUDIO PHOTOS (Scene 04) ---
    const rx = isPortrait ? 1.38 : 3.45;
    const rz = isPortrait ? 1.98 : 2.30;
    const ryTilt = isPortrait ? 1.18 : 0.56;
    const baseCardScale = isPortrait ? (viewWidth >= 600 ? 0.88 : 0.78) : 1.04;

    orbitRing.update(rx, ryTilt, rz, orbitCenterY, carouselAlpha);

    const spreadInOut = lerp(1.22, 1.0, tCarouselIn) * lerp(1.0, 1.32, 1.0 - tCarouselOut);
    const totalCards = panelEntries.length;

    for (let i = 0; i < totalCards; i++) {
      const e = panelEntries[i];
      if (carouselAlpha <= 0.01) {
        e.card.visible = false;
        continue;
      }

      e.card.visible = true;
      const theta = orbitAngle + (i / totalCards) * Math.PI * 2;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);
      const depthNorm = (cosT + 1.0) * 0.5; // 0 = back, 1 = front

      // True 3D tilted elliptical turntable orbit around the spinning saree
      const px = sinT * rx * spreadInOut;
      const pz = cosT * rz * spreadInOut;
      const bob = Math.sin(tSec * 1.15 + i * 1.2) * 0.035;
      const py = orbitCenterY - cosT * ryTilt + bob;

      e.card.position.set(px, py, pz);

      // Gentle camera-facing billboard with subtle radial bank so embroidery stays crisp at every angle
      e.card.rotation.set(
        lerp(0.06, -0.05, depthNorm),
        -sinT * (isPortrait ? 0.16 : 0.24),
        0
      );

      const scaleDepth = lerp(0.84, 1.06, depthNorm);
      e.card.scale.setScalar(baseCardScale * scaleDepth * (0.86 + tCarouselIn * 0.14));

      // Keep real studio photography true-color & clearly visible throughout the entire 360° orbit
      const opacityDepth = lerp(0.76, 0.99, depthNorm);
      e.faceMat.opacity = carouselAlpha * opacityDepth;
      e.frameMat.opacity = carouselAlpha * lerp(0.62, 0.92, depthNorm);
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
    if (!carouselPaused && !reducedMotion) {
      orbitClockSec += dt;
    }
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
    setCarouselPaused(nextPaused) {
      carouselPaused = Boolean(nextPaused);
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
      parts.forEach((part) => part.geometry.dispose());
      partMaterials.forEach((m) => m.dispose());
      selvedgeGeos.palluRight.dispose();
      selvedgeGeos.skirtRight.dispose();
      selvedgeMat.dispose();
      tassels.dispose();
      voxelCloud.dispose();
      dust.dispose();
      spotlight.dispose();
      orbitRing.dispose();
      panelFrameGeo.dispose();
      panelFaceGeo.dispose();
      panelEntries.forEach((e) => {
        e.faceMat.dispose();
        e.frameMat.dispose();
      });
      panelTextures.forEach((t) => t.dispose());
      palluTex.dispose();
      skirtTex.dispose();
      envRT.dispose();
      renderer.dispose();
    },
  };
}
