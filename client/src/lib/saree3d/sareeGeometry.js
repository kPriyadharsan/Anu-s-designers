import * as THREE from 'three';

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smoothstep = (e0, e1, x) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;

function makeFrameEvaluator(evalFn) {
  return (u, v) => {
    const eps = 0.0028;
    const p = evalFn(u, v, new THREE.Vector3());
    const pu = evalFn(Math.min(1, u + eps), v, new THREE.Vector3());
    const pmU = evalFn(Math.max(0, u - eps), v, new THREE.Vector3());
    const pv = evalFn(u, Math.min(1, v + eps), new THREE.Vector3());
    const pmV = evalFn(u, Math.max(0, v - eps), new THREE.Vector3());

    const tU = pu.sub(pmU);
    if (tU.lengthSq() < 1e-8) tU.set(1, 0, 0);
    tU.normalize();

    const tV = pv.sub(pmV);
    if (tV.lengthSq() < 1e-8) tV.set(0, 1, 0);
    tV.normalize();

    const normal = new THREE.Vector3().crossVectors(tU, tV);
    if (normal.lengthSq() < 1e-8) normal.set(0, 0, 1);
    normal.normalize();

    const orthoV = new THREE.Vector3().crossVectors(normal, tU).normalize();
    const mat = new THREE.Matrix4().makeBasis(tU, orthoV, normal);
    const quat = new THREE.Quaternion().setFromRotationMatrix(mat);
    return { position: p, tangentU: tU, tangentV: orthoV, normal, quaternion: quat };
  };
}

function buildParametricGeometry(evalFn, uSegs, vSegs, uvMapper = (u, v) => [u, v]) {
  const geo = new THREE.BufferGeometry();
  const vertCount = (uSegs + 1) * (vSegs + 1);
  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices = new Uint32Array(uSegs * vSegs * 6);

  const tmp = new THREE.Vector3();
  let pi = 0;
  let ui = 0;

  for (let iv = 0; iv <= vSegs; iv++) {
    const v = iv / vSegs;
    for (let iu = 0; iu <= uSegs; iu++) {
      const u = iu / uSegs;
      evalFn(u, v, tmp);
      positions[pi++] = tmp.x;
      positions[pi++] = tmp.y;
      positions[pi++] = tmp.z;

      const [tu, tv] = uvMapper(u, v);
      uvs[ui++] = tu;
      uvs[ui++] = tv;
    }
  }

  let ii = 0;
  const row = uSegs + 1;
  for (let iv = 0; iv < vSegs; iv++) {
    for (let iu = 0; iu < uSegs; iu++) {
      const a = iv * row + iu;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices[ii++] = a;
      indices[ii++] = b;
      indices[ii++] = d;
      indices[ii++] = a;
      indices[ii++] = d;
      indices[ii++] = c;
    }
  }

  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeVertexNormals();
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

/**
 * Rounded soft accordion silk pleat wave in [-1, 1] with lush crests & deep velvet troughs.
 */
function silkPleatWave(phase) {
  const s = Math.sin(phase);
  return s >= 0 ? Math.pow(s, 0.70) : -Math.pow(-s, 1.24);
}

/**
 * Smooth shared top shoulder arch — joins front pallu, skirt, stepped folds, and
 * rear drape cleanly onto one seamless rounded ridge so 360° spinning shows zero jagged comb edge!
 */
function topShoulderArc(v, targetZ = -0.14) {
  const t = smoothstep(0.84, 1.0, v);
  return {
    dy: Math.sin(t * Math.PI * 0.5) * 0.04 - t * t * 0.085,
    zBlend: t,
    targetZ,
  };
}

/**
 * Right-side fanning PLEATED SKIRT (7 deep tubular rounded pleats).
 */
export function evaluatePleatSkirt(u, v, target = new THREE.Vector3()) {
  const s = 1 - v; // 0 top crest -> 1 bottom hem

  const leftX = lerp(0.32, -0.58, Math.pow(s, 0.94));
  const leftY = lerp(1.37, -1.38, s);

  // Tucked cleanly inside top-right shoulder, opening gracefully into a dramatic lower-right fan
  const rightX = 0.84 + Math.pow(s, 1.44) * 0.78 + Math.sin(s * Math.PI) * -0.05;
  const rightY = lerp(1.34, -1.21, s);

  let x = lerp(leftX, rightX, u);
  let y = lerp(leftY, rightY, u);

  // Graceful gravity curve along the bottom hem
  y -= 0.19 * Math.sin(u * Math.PI) * Math.pow(s, 1.65);

  // 7 deep rounded pleats aligned to the 7 floral spires; smoothly flat at top crest!
  const pleatCount = 7;
  const phase = u * Math.PI * 2 * pleatCount - Math.PI * 0.5;
  const wave = silkPleatWave(phase);
  const topFade = smoothstep(0.02, 0.28, s);
  const pleatDepth = lerp(0.015, 0.205, Math.pow(s, 0.82)) * topFade;
  const organic = 0.90 + 0.14 * Math.sin(u * Math.PI * 3.1 + 0.6);

  const sideWrap = -0.22 * Math.pow(Math.max(0, u - 0.54) / 0.46, 1.8) * (0.4 + 0.6 * s);
  const centerSwell = 0.085 * Math.sin(u * Math.PI) * Math.sin(s * Math.PI * 0.85);
  const hemRoll = -0.036 * Math.pow(smoothstep(0.04, 0.0, v), 1.8);

  y += wave * 0.025 * Math.pow(s, 2.0);
  x += wave * 0.015 * s;

  const baseZ = -0.08 + wave * pleatDepth * organic + centerSwell + sideWrap + hemRoll;
  const arch = topShoulderArc(v, -0.14);
  const z = lerp(baseZ, arch.targetZ, arch.zBlend);
  y += arch.dy;

  return target.set(x, y, z);
}

/**
 * Grand front diagonal sweeping PALLU WING with the signature WIDE ornate gold zari border.
 */
export function evaluatePalluMain(u, v, target = new THREE.Vector3()) {
  const s = 1 - v; // 0 top crest -> 1 fringed bottom hem

  const rightX = lerp(1.00, -0.52, Math.pow(s, 0.97)) + Math.sin(s * Math.PI) * 0.06;
  const rightY = lerp(1.38, -1.42, s) + Math.sin(s * Math.PI) * 0.03;

  const leftX = lerp(0.28, -1.19, Math.pow(s, 0.92)) - Math.sin(s * Math.PI) * 0.08;
  const leftY = lerp(1.48, -1.14, s) + Math.sin(s * Math.PI) * 0.04;

  const uCurve = lerp(u, u * (0.94 + 0.06 * u), s * 0.45);
  let x = lerp(leftX, rightX, uCurve);
  let y = lerp(leftY, rightY, uCurve);

  y -= 0.045 * Math.sin(u * Math.PI) * Math.pow(s, 1.8);

  const foldCount = u < 0.70 ? 3.2 : 1.0;
  const topFade = smoothstep(0.02, 0.22, s);
  const foldEnv = (0.35 + 0.65 * Math.sin(s * Math.PI * 0.88 + 0.1)) * (u < 0.70 ? 1.0 : 0.38) * topFade;
  const fold = Math.sin(u * Math.PI * 2 * foldCount + 0.45 + s * 0.6) * 0.056 * foldEnv;

  const borderStiffness = smoothstep(0.66, 0.82, u) * 0.04;
  const drapeArch = 0.088 * Math.sin(u * Math.PI) * (0.45 + 0.55 * s);
  const swayZ = 0.055 * Math.sin(s * Math.PI);

  const baseZ = 0.18 + fold + drapeArch + swayZ + borderStiffness;
  const arch = topShoulderArc(v, -0.14);
  const z = lerp(baseZ, arch.targetZ, arch.zBlend);
  y += arch.dy;

  return target.set(x, y, z);
}

/**
 * Factory for the 3 cascading stepped pallu fan folds trailing cleanly behind palluMain.
 */
export function makePalluStepEvaluator({
  topLeft,
  topRight,
  botLeft,
  botRight,
  baseZ,
  bowOut = 0.12,
  foldPhase = 0,
}) {
  return (u, v, target = new THREE.Vector3()) => {
    const s = 1 - v;

    const lx = lerp(topLeft[0], botLeft[0], Math.pow(s, 0.86)) - Math.sin(s * Math.PI) * bowOut;
    const ly = lerp(topLeft[1], botLeft[1], s) + Math.sin(s * Math.PI) * 0.09;

    const rx = lerp(topRight[0], botRight[0], Math.pow(s, 0.94)) - Math.sin(s * Math.PI) * (bowOut * 0.45);
    const ry = lerp(topRight[1], botRight[1], s) + Math.sin(s * Math.PI) * 0.05;

    let x = lerp(lx, rx, u);
    let y = lerp(ly, ry, u);

    y -= 0.035 * Math.sin(u * Math.PI) * Math.pow(s, 1.5);

    const topFade = smoothstep(0.02, 0.24, s);
    const ripple = Math.sin(u * Math.PI * 2.4 + foldPhase + s * 0.5) * 0.044 * (0.3 + 0.7 * s) * topFade;
    const pillow = 0.055 * Math.sin(u * Math.PI) * (0.35 + 0.65 * s);
    const wingCurl = -0.14 * Math.pow(1 - u, 1.8) * (0.4 + 0.6 * s);

    const rawZ = baseZ + ripple + pillow + wingCurl;
    const arch = topShoulderArc(v, -0.14);
    const z = lerp(rawZ, arch.targetZ, arch.zBlend);
    y += arch.dy;

    return target.set(x, y, z);
  };
}

/**
 * Seamless rounded volumetric REAR DRAPE closing the back of the saree cleanly
 * over the exact same shoulder bridge so 360° spinning looks lush and finished!
 */
export function evaluateBackDrape(u, v, target = new THREE.Vector3()) {
  const s = 1 - v; // 0 top crest -> 1 bottom hem

  const leftX = lerp(0.28, -1.04, Math.pow(s, 0.96));
  const leftY = lerp(1.44, -1.24, s);

  const rightX = lerp(0.96, 1.54, Math.pow(s, 1.15));
  const rightY = lerp(1.36, -1.20, s);

  let x = lerp(leftX, rightX, u);
  let y = lerp(leftY, rightY, u);

  y -= 0.17 * Math.sin(u * Math.PI) * Math.pow(s, 1.65);

  const phase = u * Math.PI * 2 * 7 - Math.PI * 0.5;
  const wave = silkPleatWave(phase);
  const topFade = smoothstep(0.04, 0.30, s);
  const pleatDepth = lerp(0.012, 0.155, Math.pow(s, 0.82)) * topFade;

  const shoulderCurve = -0.14 - smoothstep(0.0, 0.24, s) * 0.16;
  const backBow = -0.14 * Math.sin(u * Math.PI) * (0.35 + 0.65 * s);
  const sidePinch = 0.08 * Math.pow(Math.abs(u - 0.5) * 2, 1.9) * (0.4 + 0.6 * s);

  const rawZ = shoulderCurve + backBow + sidePinch - wave * pleatDepth;
  const arch = topShoulderArc(v, -0.14);
  const z = lerp(rawZ, arch.targetZ, arch.zBlend);
  y += arch.dy;

  return target.set(x, y, z);
}

/**
 * Assembles the complete multi-layer sculpted 3D crimson & gold silk saree.
 */
export function createDrapedSareeParts({ compact = false } = {}) {
  const segScale = compact ? 0.68 : 1.0;

  const step1Eval = makePalluStepEvaluator({
    topLeft: [0.24, 1.47],
    topRight: [0.46, 1.46],
    botLeft: [-1.37, -0.89],
    botRight: [-0.88, -1.19],
    baseZ: 0.10,
    bowOut: 0.08,
    foldPhase: 1.1,
  });

  const step2Eval = makePalluStepEvaluator({
    topLeft: [0.20, 1.46],
    topRight: [0.42, 1.46],
    botLeft: [-1.51, -0.55],
    botRight: [-1.07, -0.86],
    baseZ: 0.03,
    bowOut: 0.10,
    foldPhase: 2.3,
  });

  const step3Eval = makePalluStepEvaluator({
    topLeft: [0.16, 1.45],
    topRight: [0.38, 1.46],
    botLeft: [-1.62, -0.15],
    botRight: [-1.26, -0.49],
    baseZ: -0.04,
    bowOut: 0.12,
    foldPhase: 3.5,
  });

  const backEvalOutward = (u, v, target) => evaluateBackDrape(1 - u, v, target);

  const partSpecs = [
    {
      id: 'pleatSkirt',
      texKind: 'skirt',
      evalFn: evaluatePleatSkirt,
      uSegs: Math.round(98 * segScale),
      vSegs: Math.round(82 * segScale),
      gridU: compact ? 28 : 38,
      gridV: compact ? 26 : 34,
      regionSeed: 0.11,
      uvMapper: (u, v) => [u, v],
      tasselRange: null,
    },
    {
      id: 'backDrape',
      texKind: 'skirt',
      evalFn: backEvalOutward,
      uSegs: Math.round(68 * segScale),
      vSegs: Math.round(54 * segScale),
      gridU: compact ? 20 : 26,
      gridV: compact ? 18 : 22,
      regionSeed: 0.29,
      uvMapper: (u, v) => [1 - u, v],
      tasselRange: null,
    },
    {
      id: 'palluMain',
      texKind: 'pallu',
      evalFn: evaluatePalluMain,
      uSegs: Math.round(78 * segScale),
      vSegs: Math.round(88 * segScale),
      gridU: compact ? 24 : 32,
      gridV: compact ? 26 : 36,
      regionSeed: 0.47,
      uvMapper: (u, v) => [u, v],
      tasselRange: { uStart: 0.025, uEnd: 0.68, count: compact ? 14 : 22 },
    },
    {
      id: 'palluStep1',
      texKind: 'pallu',
      evalFn: step1Eval,
      uSegs: Math.round(40 * segScale),
      vSegs: Math.round(66 * segScale),
      gridU: compact ? 12 : 16,
      gridV: compact ? 20 : 26,
      regionSeed: 0.61,
      uvMapper: (u, v) => [0.22 + u * 0.44, v],
      tasselRange: { uStart: 0.04, uEnd: 0.88, count: compact ? 9 : 14 },
    },
    {
      id: 'palluStep2',
      texKind: 'pallu',
      evalFn: step2Eval,
      uSegs: Math.round(38 * segScale),
      vSegs: Math.round(62 * segScale),
      gridU: compact ? 11 : 15,
      gridV: compact ? 18 : 24,
      regionSeed: 0.73,
      uvMapper: (u, v) => [0.06 + u * 0.44, v],
      tasselRange: { uStart: 0.04, uEnd: 0.88, count: compact ? 9 : 14 },
    },
    {
      id: 'palluStep3',
      texKind: 'pallu',
      evalFn: step3Eval,
      uSegs: Math.round(36 * segScale),
      vSegs: Math.round(56 * segScale),
      gridU: compact ? 10 : 14,
      gridV: compact ? 16 : 22,
      regionSeed: 0.89,
      uvMapper: (u, v) => [0.02 + u * 0.36, v],
      tasselRange: { uStart: 0.04, uEnd: 0.86, count: compact ? 9 : 14 },
    },
  ];

  return partSpecs.map((spec) => ({
    ...spec,
    geometry: buildParametricGeometry(spec.evalFn, spec.uSegs, spec.vSegs, spec.uvMapper),
    evaluateFrame: makeFrameEvaluator(spec.evalFn),
  }));
}

/**
 * Delicate, feathery silk-thread golden tassels (kuchus) hanging softly along
 * all 4 stepped bottom-left pallu hems — matching the wispy golden fringe of the reference!
 */
export function createPalluTassels(parts) {
  const beadGeo = new THREE.SphereGeometry(0.0085, 6, 5);
  const strandGeo = new THREE.CylinderGeometry(0.0022, 0.0065, 0.115, 5, 1);

  const goldKnotMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#dfbe6a'),
    metalness: 0.76,
    roughness: 0.36,
  });
  const strandMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#e6cd86'),
    metalness: 0.58,
    roughness: 0.42,
    sheen: 0.6,
    sheenColor: new THREE.Color('#fff2c6'),
    sheenRoughness: 0.52,
  });

  const group = new THREE.Group();
  const entries = [];
  let serial = 0;

  parts.forEach((part) => {
    if (!part.tasselRange) return;
    const { uStart, uEnd, count } = part.tasselRange;
    for (let i = 0; i < count; i++) {
      const f = count === 1 ? 0.5 : i / (count - 1);
      const u = lerp(uStart, uEnd, f);
      const anchor = part.evalFn(u, 0.004, new THREE.Vector3());

      // Delicate wispy cluster of 3 slender fanned golden silk strands
      const tassel = new THREE.Group();
      const knot = new THREE.Mesh(beadGeo, goldKnotMat);
      knot.position.y = -0.008;
      tassel.add(knot);

      const lenScale = 0.82 + ((serial * 37) % 10) * 0.04;
      for (let k = -1; k <= 1; k++) {
        const strand = new THREE.Mesh(strandGeo, strandMat);
        strand.scale.set(1, lenScale * (k === 0 ? 1.06 : 0.94), 1);
        strand.position.set(k * 0.0062, -0.062 * lenScale, k === 0 ? 0.002 : -0.002);
        strand.rotation.z = k * 0.19;
        tassel.add(strand);
      }

      const baseTiltZ = -0.34 + Math.sin(serial * 2.1) * 0.09;
      tassel.position.copy(anchor);
      tassel.rotation.z = baseTiltZ;
      group.add(tassel);

      entries.push({
        mesh: tassel,
        origin: anchor.clone(),
        baseTiltZ,
        phase: serial * 0.72,
        scatter: new THREE.Vector3(
          anchor.x * 0.95 - 0.5 + Math.sin(serial * 2.3) * 0.75,
          -0.85 - Math.abs(Math.cos(serial * 1.7)) * 0.8,
          anchor.z * 0.9 + Math.cos(serial * 2.9) * 1.05
        ),
        threshold: 0.04 + (Math.sin(serial * 11.3) * 0.5 + 0.5) * 0.18,
      });
      serial++;
    }
  });

  return {
    group,
    entries,
    update(dissolve, cloudSpread, tSec = 0) {
      for (let i = 0; i < entries.length; i++) {
        const e = entries[i];
        const t = Math.max(0, Math.min(1, (dissolve - e.threshold) / 0.25));
        const eased = 1 - Math.pow(1 - t, 3);
        e.mesh.position.copy(e.origin).addScaledVector(e.scatter, eased * (0.85 + cloudSpread * 0.65));
        const breeze = (1 - eased) * Math.sin(tSec * 1.45 + e.phase) * 0.08;
        e.mesh.rotation.x = eased * 1.5 * (i % 2 === 0 ? 1 : -1) + breeze * 0.65;
        e.mesh.rotation.z = e.baseTiltZ + breeze;
        e.mesh.rotation.y = eased * 2.1;
        const sc = 1 - Math.max(0, (t - 0.62) / 0.38) * 0.75;
        e.mesh.scale.setScalar(sc);
        e.mesh.visible = sc > 0.04;
      }
    },
    dispose() {
      beadGeo.dispose();
      strandGeo.dispose();
      goldKnotMat.dispose();
      strandMat.dispose();
    },
  };
}

/**
 * Slim braided antique-gold selvedge edge along outer pallu diagonal & skirt right edge.
 */
export function createBorderSelvedge(parts, segments = 76) {
  const palluMain = parts.find((p) => p.id === 'palluMain');
  const pleatSkirt = parts.find((p) => p.id === 'pleatSkirt');
  const buildTube = (evalFn, uVal, vStart, vEnd, r) => {
    const pts = [];
    for (let i = 0; i <= segments; i++) {
      const v = lerp(vStart, vEnd, i / segments);
      pts.push(evalFn(uVal, v, new THREE.Vector3()));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), segments, r, 6, false);
  };

  return {
    palluRight: buildTube(palluMain.evalFn, 0.998, 0.002, 0.998, 0.0068),
    skirtRight: buildTube(pleatSkirt.evalFn, 0.998, 0.002, 0.998, 0.0058),
  };
}
