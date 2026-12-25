import * as THREE from 'three';

const fract = (x) => x - Math.floor(x);

export function computeCellHash(cx, cy, seed = 0) {
  return fract(Math.sin(cx * 127.1 + cy * 311.7 + seed * 91.7) * 43758.5453123);
}

/**
 * Shared dissolve threshold in [0.02, 0.74] — matched identically in GLSL on every
 * cloth layer so each disappearing cell spawns a solid 3D crimson/gold tile right on
 * its exact surface millimeter and re-merges seamlessly when uDissolve returns to 0.
 */
export function computeCellThreshold(cx, cy, gridU, gridV, seed = 0) {
  const cu = (cx + 0.5) / gridU;
  const cv = (cy + 0.5) / gridV;
  const edgeIn = 1.0 - Math.abs(cu - 0.5) * 2.0; // Outer borders peel off first
  const h = computeCellHash(cx, cy, seed);
  return 0.02 + (0.34 * edgeIn + 0.28 * cv + 0.38 * h) * 0.72;
}

/**
 * Patches a MeshPhysicalMaterial so any cloth layer dissolves cell-by-cell along
 * a warm antique-gold glowing seam matched identically to its voxel tiles.
 */
export function patchSareeDissolveMaterial(
  material,
  { gridU, gridV, regionSeed = 0, uvOrigin = [0, 0], uvSpan = [1, 1] },
  uniforms
) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uDissolve = uniforms.uDissolve;
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uGrid = { value: new THREE.Vector2(gridU, gridV) };
    shader.uniforms.uRegionSeed = { value: regionSeed };
    shader.uniforms.uUvOrigin = { value: new THREE.Vector2(uvOrigin[0], uvOrigin[1]) };
    shader.uniforms.uUvSpan = { value: new THREE.Vector2(uvSpan[0], uvSpan[1]) };
    shader.uniforms.uEdgeColor = { value: new THREE.Color('#f0cd80') };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTime;
        uniform float uDissolve;
        uniform float uRegionSeed;
        varying vec2 vSareeUv;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        // Gentle silk breeze ripple (GPU-only, fades smoothly to 0 as dissolve starts)
        float breezeMask = (1.0 - smoothstep(0.0, 0.14, uDissolve)) * (1.0 - uv.y * 0.72);
        transformed.z += (sin(uv.y * 5.0 + uTime * 1.05 + uRegionSeed * 6.0) * 0.022 + cos(uv.x * 4.2 - uTime * 0.8) * 0.012) * breezeMask;`
      )
      .replace(
        '#include <uv_vertex>',
        `#include <uv_vertex>
        vSareeUv = uv;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uDissolve;
        uniform vec2 uGrid;
        uniform float uRegionSeed;
        uniform vec2 uUvOrigin;
        uniform vec2 uUvSpan;
        uniform vec3 uEdgeColor;
        varying vec2 vSareeUv;
        float sareeEdgeGlow = 0.0;`
      )
      .replace(
        '#include <clipping_planes_fragment>',
        `#include <clipping_planes_fragment>
        if (uDissolve > 0.001) {
          vec2 paramUv = clamp((vSareeUv - uUvOrigin) / uUvSpan, 0.0, 0.9999);
          vec2 cell = floor(paramUv * uGrid);
          float cu = (cell.x + 0.5) / uGrid.x;
          float cv = (cell.y + 0.5) / uGrid.y;
          float edgeIn = 1.0 - abs(cu - 0.5) * 2.0;
          float h = fract(sin(dot(cell, vec2(127.1, 311.7)) + uRegionSeed * 91.7) * 43758.5453123);
          float threshold = 0.02 + (0.34 * edgeIn + 0.28 * cv + 0.38 * h) * 0.72;
          if (uDissolve > threshold) discard;
          float diff = threshold - uDissolve;
          sareeEdgeGlow = (1.0 - smoothstep(0.0, 0.068, diff));
        }`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        totalEmissiveRadiance += uEdgeColor * sareeEdgeGlow * 1.1;`
      );
  };
  material.customProgramCacheKey = () =>
    `saree-dissolve-${gridU}x${gridV}-${regionSeed.toFixed(3)}-${uvOrigin[0].toFixed(2)}-${uvSpan[0].toFixed(2)}`;
}

/**
 * Single GPU-instanced 3D voxel tile cloud synchronized across ALL layers of the
 * multi-part folded red-and-gold saree (skirt, back drape, pallu main & 3 stepped folds).
 */
export function createMultiPartSareeVoxelCloud(parts, texturesByKind, uniforms) {
  let totalCount = 0;
  for (let i = 0; i < parts.length; i++) {
    totalCount += parts[i].gridU * parts[i].gridV;
  }

  const baseGeo = new THREE.BoxGeometry(1, 1, 0.24);
  const instGeo = new THREE.InstancedBufferGeometry();
  instGeo.index = baseGeo.index;
  instGeo.attributes.position = baseGeo.attributes.position;
  instGeo.attributes.normal = baseGeo.attributes.normal;
  instGeo.instanceCount = totalCount;

  const origins = new Float32Array(totalCount * 3);
  const baseQuats = new Float32Array(totalCount * 4);
  const tileSizes = new Float32Array(totalCount * 2);
  const colors = new Float32Array(totalCount * 3);
  const metals = new Float32Array(totalCount);
  const thresholds = new Float32Array(totalCount);
  const scatters = new Float32Array(totalCount * 3);
  const spinAxes = new Float32Array(totalCount * 3);
  const rands = new Float32Array(totalCount * 4);

  const tmpVec = new THREE.Vector3();
  const srgbToLinear = (v) => Math.pow(v / 255, 2.2);

  let idx = 0;
  for (let pIdxPart = 0; pIdxPart < parts.length; pIdxPart++) {
    const part = parts[pIdxPart];
    const tex = texturesByKind[part.texKind];
    const { gridU, gridV, regionSeed, evaluateFrame, uvMapper } = part;
    const { colorPixels, metalPixels, texWidth, texHeight } = tex;

    for (let cy = 0; cy < gridV; cy++) {
      const cv = (cy + 0.5) / gridV;

      for (let cx = 0; cx < gridU; cx++) {
        const cu = (cx + 0.5) / gridU;
        const [tu, tv] = uvMapper(cu, cv);
        const clampedTu = Math.max(0, Math.min(0.9999, tu));
        const clampedTv = Math.max(0, Math.min(0.9999, tv));

        const px = Math.floor(clampedTu * texWidth);
        const py = Math.floor((1 - clampedTv) * texHeight);
        const pIdx = (py * texWidth + px) * 4;

        const frame = evaluateFrame(cu, cv);
        const uNext = evaluateFrame(Math.min(1, cu + 1 / gridU), cv).position;
        const vNext = evaluateFrame(cu, Math.min(1, cv + 1 / gridV)).position;

        const cellW = Math.max(0.032, frame.position.distanceTo(uNext) * 1.05);
        const cellH = Math.max(0.032, frame.position.distanceTo(vNext) * 1.05);

        const h1 = computeCellHash(cx, cy, regionSeed);
        const h2 = computeCellHash(cx + 19.3, cy + 7.1, regionSeed);
        const h3 = computeCellHash(cx + 43.7, cy + 29.4, regionSeed);
        const h4 = computeCellHash(cx + 81.2, cy + 53.9, regionSeed);

        const threshold = computeCellThreshold(cx, cy, gridU, gridV, regionSeed);

        origins[idx * 3 + 0] = frame.position.x;
        origins[idx * 3 + 1] = frame.position.y;
        origins[idx * 3 + 2] = frame.position.z;

        baseQuats[idx * 4 + 0] = frame.quaternion.x;
        baseQuats[idx * 4 + 1] = frame.quaternion.y;
        baseQuats[idx * 4 + 2] = frame.quaternion.z;
        baseQuats[idx * 4 + 3] = frame.quaternion.w;

        tileSizes[idx * 2 + 0] = cellW;
        tileSizes[idx * 2 + 1] = cellH;

        colors[idx * 3 + 0] = srgbToLinear(colorPixels[pIdx + 0]);
        colors[idx * 3 + 1] = srgbToLinear(colorPixels[pIdx + 1]);
        colors[idx * 3 + 2] = srgbToLinear(colorPixels[pIdx + 2]);
        metals[idx] = metalPixels[pIdx] / 255;
        thresholds[idx] = threshold;

        // Graceful 3D radial swirl scattering outward from the saree center
        tmpVec.copy(frame.position);
        if (tmpVec.lengthSq() < 0.001) tmpVec.set(0, 0, 1);
        tmpVec.normalize();
        const angle = (h2 - 0.5) * 2.4;
        const sx =
          tmpVec.x * (1.28 + h3 * 1.15) +
          frame.normal.x * (0.42 + h4 * 0.55) +
          Math.cos(angle * 3.0) * 0.68;
        const sy =
          tmpVec.y * (0.95 + h1 * 0.85) +
          frame.normal.y * 0.32 +
          (h4 - 0.45) * 1.18;
        const sz =
          tmpVec.z * (1.05 + h2 * 1.2) +
          frame.normal.z * (0.58 + h3 * 0.82) +
          Math.sin(angle * 3.0) * 0.92;

        scatters[idx * 3 + 0] = sx;
        scatters[idx * 3 + 1] = sy;
        scatters[idx * 3 + 2] = sz;

        const ax = h1 * 2 - 1;
        const ay = h2 * 2 - 1;
        const az = h3 * 2 - 1;
        const aLen = Math.hypot(ax, ay, az) || 1;
        spinAxes[idx * 3 + 0] = ax / aLen;
        spinAxes[idx * 3 + 1] = ay / aLen;
        spinAxes[idx * 3 + 2] = az / aLen;

        rands[idx * 4 + 0] = 0.72 + h1 * 0.62;
        rands[idx * 4 + 1] = 2.6 + h2 * 5.0;
        rands[idx * 4 + 2] = 0.82 + h3 * 0.66;
        rands[idx * 4 + 3] = h4;

        idx++;
      }
    }
  }

  instGeo.setAttribute('aOrigin', new THREE.InstancedBufferAttribute(origins, 3));
  instGeo.setAttribute('aBaseQuat', new THREE.InstancedBufferAttribute(baseQuats, 4));
  instGeo.setAttribute('aTileSize', new THREE.InstancedBufferAttribute(tileSizes, 2));
  instGeo.setAttribute('aColor', new THREE.InstancedBufferAttribute(colors, 3));
  instGeo.setAttribute('aMetal', new THREE.InstancedBufferAttribute(metals, 1));
  instGeo.setAttribute('aThreshold', new THREE.InstancedBufferAttribute(thresholds, 1));
  instGeo.setAttribute('aScatter', new THREE.InstancedBufferAttribute(scatters, 3));
  instGeo.setAttribute('aSpinAxis', new THREE.InstancedBufferAttribute(spinAxes, 3));
  instGeo.setAttribute('aRand', new THREE.InstancedBufferAttribute(rands, 4));

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uDissolve: uniforms.uDissolve,
      uCloudSpread: uniforms.uCloudSpread,
      uTime: uniforms.uTime,
      uLightDir: { value: new THREE.Vector3(0.58, 0.72, 0.68).normalize() },
      uRimDir: { value: new THREE.Vector3(-0.55, 0.52, -0.78).normalize() },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aOrigin;
      attribute vec4 aBaseQuat;
      attribute vec2 aTileSize;
      attribute vec3 aColor;
      attribute float aMetal;
      attribute float aThreshold;
      attribute vec3 aScatter;
      attribute vec3 aSpinAxis;
      attribute vec4 aRand;

      uniform float uDissolve;
      uniform float uCloudSpread;
      uniform float uTime;

      varying vec3 vColor;
      varying float vMetal;
      varying vec3 vNormalW;
      varying vec3 vViewPos;
      varying float vGlow;

      vec3 applyQuat(vec3 v, vec4 q) {
        vec3 t = 2.0 * cross(q.xyz, v);
        return v + q.w * t + cross(q.xyz, t);
      }

      vec4 axisAngleQuat(vec3 axis, float angle) {
        float s = sin(angle * 0.5);
        return vec4(axis * s, cos(angle * 0.5));
      }

      vec4 mulQuat(vec4 a, vec4 b) {
        return vec4(
          a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz),
          a.w * b.w - dot(a.xyz, b.xyz)
        );
      }

      void main() {
        if (uDissolve <= aThreshold) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          return;
        }

        float localT = clamp((uDissolve - aThreshold) / 0.28, 0.0, 1.0);
        float easeOut = 1.0 - pow(1.0 - localT, 2.6);

        float pop = smoothstep(0.0, 0.055, localT);
        float cloudScale = mix(1.0, aRand.z * 0.90, easeOut * (0.4 + 0.6 * uCloudSpread));
        vec3 localPos = position * vec3(aTileSize.x, aTileSize.y, max(aTileSize.x, aTileSize.y) * 0.48) * pop * cloudScale;

        float spinAngle = easeOut * aRand.y * (0.55 + 0.85 * uCloudSpread);
        vec4 spinQ = axisAngleQuat(aSpinAxis, spinAngle);
        vec4 fullQ = mulQuat(spinQ, aBaseQuat);

        vec3 rotatedPos = applyQuat(localPos, fullQ);
        vec3 rotatedNormal = normalize(applyQuat(normal, fullQ));

        float swirlAmp = easeOut * uCloudSpread * 0.24;
        vec3 swirl = vec3(
          sin(uTime * 1.15 + aRand.w * 6.2831),
          cos(uTime * 0.92 + aRand.w * 9.42),
          sin(uTime * 0.78 + aThreshold * 12.0)
        ) * swirlAmp;

        float travel = easeOut * (0.62 + uCloudSpread * 1.18) * aRand.x;
        vec3 worldLocal = aOrigin + aScatter * travel + swirl + rotatedPos;

        vec4 worldPos = modelMatrix * vec4(worldLocal, 1.0);
        vec4 mvPos = viewMatrix * worldPos;
        gl_Position = projectionMatrix * mvPos;

        vNormalW = normalize(mat3(modelMatrix) * rotatedNormal);
        vViewPos = -mvPos.xyz;
        vColor = aColor;
        vMetal = aMetal;
        vGlow = (1.0 - smoothstep(0.0, 0.14, localT));
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uLightDir;
      uniform vec3 uRimDir;

      varying vec3 vColor;
      varying float vMetal;
      varying vec3 vNormalW;
      varying vec3 vViewPos;
      varying float vGlow;

      void main() {
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(vViewPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);

        float diff = max(dot(N, L), 0.0);
        float fill = max(dot(N, vec3(-0.7, 0.2, 0.5)), 0.0);
        float spec = pow(max(dot(N, H), 0.0), mix(14.0, 36.0, vMetal));
        float rim = pow(1.0 - max(dot(N, V), 0.0), 2.4);
        float backRim = max(dot(N, normalize(uRimDir)), 0.0);

        vec3 ambient = vColor * 0.44;
        vec3 keyLight = vColor * diff * mix(1.05, 0.92, vMetal) * vec3(1.06, 0.96, 0.86);
        vec3 warmFill = vColor * fill * vec3(0.58, 0.22, 0.18);

        vec3 goldTint = vec3(0.98, 0.84, 0.54);
        vec3 specCol = mix(vec3(0.95, 0.55, 0.42) * 0.16, goldTint * 0.92, vMetal) * spec;
        vec3 rimCol = mix(vec3(0.90, 0.46, 0.30), goldTint, vMetal) * (rim * 0.30 + backRim * 0.22);
        vec3 seamFlash = vec3(0.98, 0.83, 0.50) * vGlow * 0.78;

        vec3 col = ambient + keyLight + warmFill + specCol + rimCol + seamFlash;
        col = col / (col + vec3(0.82));
        col = pow(max(col, 0.0), vec3(1.0 / 2.2));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
    side: THREE.FrontSide,
  });

  const mesh = new THREE.Mesh(instGeo, material);
  mesh.frustumCulled = false;

  return {
    mesh,
    count: totalCount,
    dispose() {
      baseGeo.dispose();
      instGeo.dispose();
      material.dispose();
    },
  };
}

/**
 * Adds subtle champagne-gold zari dust motes swirling inside the spotlight beam
 * while the saree is dispersed (fades to 0 cleanly when solid).
 */
export function createGoldDustMotes(count = 220, uniforms) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const h1 = computeCellHash(i * 1.7, 3.1);
    const h2 = computeCellHash(i * 2.3, 9.7);
    const h3 = computeCellHash(i * 4.1, 17.3);
    const theta = h1 * Math.PI * 2;
    const radius = 0.9 + h2 * 3.4;

    pos[i * 3 + 0] = Math.cos(theta) * radius;
    pos[i * 3 + 1] = (h3 - 0.5) * 4.8;
    pos[i * 3 + 2] = Math.sin(theta) * radius * 0.85;
    sizes[i] = 10 + h2 * 22;
    phases[i] = h1 * Math.PI * 2;
  }

  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uDissolve: uniforms.uDissolve,
      uTime: uniforms.uTime,
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    },
    vertexShader: /* glsl */ `
      attribute float aSize;
      attribute float aPhase;
      uniform float uTime;
      uniform float uDissolve;
      uniform float uPixelRatio;
      varying float vAlpha;

      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.45 + aPhase) * 0.22;
        p.y += cos(uTime * 0.38 + aPhase * 1.4) * 0.28;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize * uPixelRatio * (5.2 / max(1.0, -mv.z));
        float twinkle = 0.55 + 0.45 * sin(uTime * 2.2 + aPhase * 5.0);
        vAlpha = smoothstep(0.08, 0.55, uDissolve) * twinkle * 0.85;
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vAlpha;
      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = abs(uv.x) + abs(uv.y);
        float core = exp(-d * 8.5);
        float halo = exp(-dot(uv, uv) * 14.0) * 0.35;
        float a = (core + halo) * vAlpha;
        if (a < 0.02) discard;
        vec3 col = mix(vec3(0.84, 0.66, 0.34), vec3(1.0, 0.94, 0.80), core);
        gl_FragColor = vec4(col, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;

  return {
    points,
    setPixelRatio(dpr) {
      mat.uniforms.uPixelRatio.value = dpr;
    },
    dispose() {
      geo.dispose();
      mat.dispose();
    },
  };
}

/**
 * Volumetric diagonal champagne-gold spotlight cone illuminating the crimson & gold saree.
 */
export function createSpotlightBeam() {
  const geo = new THREE.CylinderGeometry(0.16, 4.4, 13.0, 32, 1, true);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uIntensity: { value: 0.0 },
      uTime: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormalV = normalize(normalMatrix * normal);
        vViewPos = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uIntensity;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;

      void main() {
        vec3 V = normalize(vViewPos);
        float fresnel = pow(abs(dot(normalize(vNormalV), V)), 2.2);
        float lengthFade = smoothstep(0.0, 0.55, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
        float rays = 0.82 + 0.18 * sin(vUv.x * 36.0 + uTime * 0.2) * cos(vUv.x * 19.0 - uTime * 0.15);
        float a = fresnel * lengthFade * rays * uIntensity;
        if (a < 0.002) discard;
        vec3 col = mix(vec3(0.10, 0.30, 0.24), vec3(0.92, 0.78, 0.48), vUv.y * 0.72 + 0.28);
        gl_FragColor = vec4(col, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(2.8, 3.6, -1.8);
  mesh.rotation.z = -0.44;
  mesh.rotation.x = 0.18;

  return {
    mesh,
    setIntensity(v) {
      mat.uniforms.uIntensity.value = v;
      mesh.visible = v > 0.005;
    },
    setTime(t) {
      mat.uniforms.uTime.value = t;
    },
    dispose() {
      geo.dispose();
      mat.dispose();
    },
  };
}

/**
 * Whisper-thin champagne-gold orbital turntable ring tracing the exact path of the
 * spinning 3D photo carousel in Scene 04.
 */
export function createOrbitRingHalo(segments = 128) {
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.sin(a), 0, Math.cos(a)));
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const mat = new THREE.LineBasicMaterial({
    color: new THREE.Color('#dfc07d'),
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const innerLine = new THREE.LineLoop(geo, mat);

  const outerMat = new THREE.LineBasicMaterial({
    color: new THREE.Color('#b58a4a'),
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const outerLine = new THREE.LineLoop(geo, outerMat);
  outerLine.scale.setScalar(1.045);

  const group = new THREE.Group();
  group.add(innerLine, outerLine);
  group.visible = false;

  return {
    group,
    update(rx, ryTilt, rz, centerY, alpha) {
      if (alpha <= 0.005) {
        group.visible = false;
        return;
      }
      group.visible = true;
      group.position.set(0, centerY, 0);
      group.scale.set(rx, 1, rz);
      // Match elliptical vertical wave: y = -cos(a) * ryTilt -> rotate around X by atan2(ryTilt, rz)
      group.rotation.set(Math.atan2(ryTilt, Math.max(0.01, rz)), 0, 0);
      mat.opacity = alpha * 0.42;
      outerMat.opacity = alpha * 0.18;
    },
    dispose() {
      geo.dispose();
      mat.dispose();
      outerMat.dispose();
    },
  };
}
