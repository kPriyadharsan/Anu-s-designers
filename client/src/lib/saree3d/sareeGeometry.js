import * as THREE from 'three';

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smoothstep = (e0, e1, x) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

/**
 * Single source of truth for the realistic, softly draped Kanjeevaram silk saree.
 *
 * u in [0, 1]: left zari border -> burgundy silk body -> right zari border
 * v in [0, 1]: flowing grand pallu hem (v=0) -> gathered soft upper drape (v=1)
 *
 * Designed to avoid mechanical uniform ridges, sharp paper-like corners, and
 * flat banner edges — using warped variable pleat spacing, gravity-weighted
 * cascading folds, subtle rounded corner drape, and asymmetric organic curvature.
 */
export function evaluateSareeSurface(u, v, target = new THREE.Vector3()) {
  const s = u - 0.5; // [-0.5, 0.5] across cloth width

  // Non-uniform pleat coordinate so NO two folds share identical spacing or depth
  const uWarp =
    u +
    0.048 * Math.sin(u * Math.PI * 2.15 + 0.4) +
    0.024 * Math.sin(u * Math.PI * 4.35 - 0.7) +
    0.014 * Math.cos(v * Math.PI * 1.8 + u * 2.6);

  // Soft natural width silhouette: lush relaxed pallu, softly gathered upper drape
  const palluRelax = Math.pow(1 - v, 1.85) * 0.62;
  const softGather = Math.exp(-Math.pow((v - 0.72) / 0.34, 2)) * 0.36;
  const upperTaper = Math.pow(smoothstep(0.68, 1.0, v), 1.6) * 0.32;
  const width = 2.12 + palluRelax - softGather - upperTaper;

  // Height spans ~3.95 units; gentle asymmetric diagonal drape shoulder & curved hem
  const shoulderSlant = Math.pow(v, 1.6) * (0.34 * s + 0.08 * Math.sin(u * Math.PI));
  const hemCascade = Math.pow(1 - v, 2.0) * (-0.28 * s - 0.16 * (1 - 4 * s * s));
  const cornerSoftDrop = Math.pow(1 - v, 2.6) * (-0.12 * Math.pow(Math.abs(s) * 2, 2.4));
  const y = (v - 0.5) * 3.92 + shoulderSlant + hemCascade + cornerSoftDrop;

  // Gentle flowing S-curve centerline & subtle organic twist
  const spineX =
    0.34 * Math.sin(v * Math.PI * 1.32 - 0.55) -
    0.16 * (1 - v) +
    0.09 * Math.sin(v * Math.PI * 2.6 + 0.8);
  const spineZ =
    0.28 * Math.sin(v * Math.PI * 1.5 + 0.45) +
    0.14 * Math.cos(v * Math.PI * 0.95);
  const twist = -0.26 * (1 - v) + 0.24 * Math.sin(v * Math.PI * 1.15 - 0.25);

  // Soft gravity-weighted overlapping silk pleats (asymmetric bell curves, not rigid sine teeth)
  const primaryCount = 4.35;
  const gatherPull = (1 - v * 0.28);
  const p1 = uWarp * Math.PI * 2 * primaryCount * gatherPull + v * 1.35 + 0.28 * Math.sin(v * Math.PI * 1.4);
  const p2 = uWarp * Math.PI * 2 * 2.15 + v * 0.95 + 0.6;
  const p3 = u * Math.PI * 2 * 7.6 - v * 2.1;

  // Pleat depth modulates organically across width & height (deeper near mid drape, softer on pallu)
  const depthEnvelope =
    (0.32 + 0.68 * Math.sin(v * Math.PI * 0.86 + 0.22)) *
    (0.76 + 0.24 * Math.sin(u * Math.PI * 3.1 + 0.7));
  const softFoldPrimary =
    Math.sin(p1) * 0.72 +
    Math.sin(p1 * 2.0 + 0.65) * 0.14 + // Soft gentle tuck instead of sharp ridge
    Math.sin(p1 - 0.4) * 0.16;
  const softFoldSecondary = Math.sin(p2) * 0.26 + Math.sin(p3) * 0.08 * (1 - v * 0.4);

  // Soft broad billow across the whole cloth & gentle catenary sag across the wide pallu
  const bellyBillow = 0.26 * Math.cos(s * Math.PI * 1.55) * (0.45 + 0.55 * (1 - v));
  const wrapBack = -0.44 * Math.pow(s * 2, 2) * (0.48 + 0.52 * v);

  // Soft top-edge & side-edge curl so fabric never terminates like rigid cardboard
  const topSoftRoll = -0.42 * Math.pow(smoothstep(0.8, 1.0, v), 1.9);
  const bottomSoftCurve = 0.22 * Math.pow(smoothstep(0.22, 0.0, v), 1.8) * Math.cos(s * Math.PI * 1.4);
  const edgeWave =
    Math.pow(Math.min(1, Math.abs(s) * 2.05), 2.2) *
    (0.055 * Math.sin(v * Math.PI * 7.2 + (s > 0 ? 0.8 : -0.5)) +
      0.025 * Math.cos(v * Math.PI * 12.0));

  // Slight organic horizontal sway (prevents straight vertical stripes on pleats)
  const lateralDrape = 0.045 * Math.sin(v * Math.PI * 2.4 + s * 4.2) + 0.028 * softFoldPrimary * (1 - Math.abs(s));

  const lx = s * width + lateralDrape;
  const lz =
    (softFoldPrimary * 0.125 + softFoldSecondary * 0.065) * depthEnvelope +
    bellyBillow +
    wrapBack +
    topSoftRoll +
    bottomSoftCurve +
    edgeWave;

  // Apply gentle helical drape twist
  const cosT = Math.cos(twist);
  const sinT = Math.sin(twist);
  const wx = spineX + lx * cosT - lz * sinT;
  const wz = spineZ + lx * sinT + lz * cosT;

  return target.set(wx, y, wz);
}

/**
 * Computes smoothly orthonormalized surface basis (tangentU, tangentV, normal) at (u, v).
 */
export function evaluateSareeFrame(u, v) {
  const eps = 0.0022;
  const p = evaluateSareeSurface(u, v, new THREE.Vector3());
  const pu = evaluateSareeSurface(Math.min(1, u + eps), v, new THREE.Vector3());
  const pmU = evaluateSareeSurface(Math.max(0, u - eps), v, new THREE.Vector3());
  const pv = evaluateSareeSurface(u, Math.min(1, v + eps), new THREE.Vector3());
  const pmV = evaluateSareeSurface(u, Math.max(0, v - eps), new THREE.Vector3());

  const tangentU = pu.sub(pmU).normalize();
  const tangentV = pv.sub(pmV).normalize();
  const normal = new THREE.Vector3().crossVectors(tangentU, tangentV).normalize();

  const orthoV = new THREE.Vector3().crossVectors(normal, tangentU).normalize();
  const mat = new THREE.Matrix4().makeBasis(tangentU, orthoV, normal);
  const quat = new THREE.Quaternion().setFromRotationMatrix(mat);

  return { position: p, tangentU, tangentV: orthoV, normal, quaternion: quat };
}

/**
 * High-smoothness double-sided cloth BufferGeometry with analytical normals.
 */
export function createSareeMeshGeometry(uSegs = 128, vSegs = 168) {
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
      evaluateSareeSurface(u, v, tmp);
      positions[pi++] = tmp.x;
      positions[pi++] = tmp.y;
      positions[pi++] = tmp.z;
      uvs[ui++] = u;
      uvs[ui++] = v;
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
  geo.computeBoundingSphere();
  geo.computeBoundingBox();

  return geo;
}

/**
 * Ultra-slim soft rolled selvedge hem (replaces rigid thick wire piping).
 */
export function createZariEdgePiping(segments = 112) {
  const buildSide = (u) => {
    const pts = [];
    for (let i = 0; i <= segments; i++) {
      pts.push(evaluateSareeSurface(u, i / segments, new THREE.Vector3()));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, segments, 0.0068, 6, false);
  };

  return {
    left: buildSide(0.002),
    right: buildSide(0.998),
  };
}

/**
 * Delicate hanging 3D woven silk & antique-gold thread tassels (kuchus).
 * Slimmer, softer proportions with natural wind sway.
 */
export function createKuchuTassels(count = 24) {
  const beadGeo = new THREE.SphereGeometry(0.019, 10, 8);
  const skirtGeo = new THREE.ConeGeometry(0.023, 0.165, 10, 1);

  const goldMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#c2a062'),
    metalness: 0.65,
    roughness: 0.44,
  });
  const silkMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#5a1829'),
    metalness: 0.06,
    roughness: 0.68,
    sheen: 0.7,
    sheenColor: new THREE.Color('#a84d62'),
    sheenRoughness: 0.72,
  });

  const group = new THREE.Group();
  const entries = [];

  for (let i = 0; i < count; i++) {
    const u = 0.045 + (i / (count - 1)) * 0.91;
    const anchor = evaluateSareeSurface(u, 0.003, new THREE.Vector3());

    const tassel = new THREE.Group();
    const bead = new THREE.Mesh(beadGeo, goldMat);
    bead.position.y = -0.016;
    const skirt = new THREE.Mesh(skirtGeo, silkMat);
    skirt.position.y = -0.105;

    tassel.add(bead, skirt);
    tassel.position.copy(anchor);
    tassel.rotation.z = Math.sin(i * 1.9) * 0.05;
    group.add(tassel);

    entries.push({
      mesh: tassel,
      origin: anchor.clone(),
      phase: i * 0.65,
      scatter: new THREE.Vector3(
        anchor.x * 0.9 + Math.sin(i * 2.7) * 0.85,
        -1.05 - Math.abs(Math.cos(i * 1.4)) * 0.88,
        anchor.z * 0.9 + Math.cos(i * 3.1) * 1.15
      ),
      threshold: 0.05 + (Math.sin(i * 13.7) * 0.5 + 0.5) * 0.14,
    });
  }

  return {
    group,
    entries,
    update(dissolve, cloudSpread, tSec = 0) {
      for (let i = 0; i < entries.length; i++) {
        const e = entries[i];
        const t = Math.max(0, Math.min(1, (dissolve - e.threshold) / 0.24));
        const eased = 1 - Math.pow(1 - t, 3);
        e.mesh.position.copy(e.origin).addScaledVector(e.scatter, eased * (0.9 + cloudSpread * 0.62));
        const breeze = (1 - eased) * Math.sin(tSec * 1.25 + e.phase) * 0.07;
        e.mesh.rotation.x = eased * 1.6 * (i % 2 === 0 ? 1 : -1) + breeze * 0.8;
        e.mesh.rotation.z = Math.sin(i * 1.9) * 0.05 + breeze;
        e.mesh.rotation.y = eased * 2.1;
        const sc = 1 - Math.max(0, (t - 0.6) / 0.4) * 0.72;
        e.mesh.scale.setScalar(sc);
        e.mesh.visible = sc > 0.04;
      }
    },
    dispose() {
      beadGeo.dispose();
      skirtGeo.dispose();
      goldMat.dispose();
      silkMat.dispose();
    },
  };
}
