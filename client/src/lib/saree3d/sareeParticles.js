import * as THREE from 'three';
import { evaluateSareeFrame } from './sareeGeometry.js';

const fract = (x) => x - Math.floor(x);

export function computeCellHash(cx, cy) {
  return fract(Math.sin(cx * 127.1 + cy * 311.7) * 43758.5453123);
}

/**
 * Shared dissolve threshold in [0.02, 0.74] — matched identically in GLSL on the
 * solid silk saree material so every disappearing cell spawns a 3D tile right on
 * its exact spot and re-merges seamlessly when uDissolve reverses to 0.
 */
export function computeCellThreshold(cx, cy, gridU, gridV) {
  const cu = (cx + 0.5) / gridU;
  const cv = (cy + 0.5) / gridV;
  const edgeIn = 1.0 - Math.abs(cu - 0.5) * 2.0; // Zari borders peel off first
  const h = computeCellHash(cx, cy);
  return 0.02 + (0.36 * edgeIn + 0.28 * cv + 0.36 * h) * 0.72;
}

/**
 * Patches the solid MeshPhysicalMaterial so the 3D saree dissolves cell-by-cell
 * along a glowing antique-gold seam matched identically to the InstancedBufferGeometry.
 */
export function patchSareeDissolveMaterial(material, gridU, gridV, uniforms) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uDissolve = uniforms.uDissolve;
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uGrid = { value: new THREE.Vector2(gridU, gridV) };
    shader.uniforms.uEdgeColor = { value: new THREE.Color('#dec084') };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTime;
        uniform float uDissolve;
        varying vec2 vSareeUv;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        // Subtle gentle cloth breeze ripple (GPU-only, fades to 0 as dissolve starts)
        float breezeMask = (1.0 - smoothstep(0.0, 0.14, uDissolve)) * (1.0 - uv.y * 0.55);
        transformed.z += (sin(uv.y * 5.2 + uTime * 0.95) * 0.026 + cos(uv.x * 4.4 - uTime * 0.72) * 0.016) * breezeMask;`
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
        uniform vec3 uEdgeColor;
        varying vec2 vSareeUv;
        float sareeEdgeGlow = 0.0;`
      )
      .replace(
        '#include <clipping_planes_fragment>',
        `#include <clipping_planes_fragment>
        if (uDissolve > 0.001) {
          vec2 cell = floor(clamp(vSareeUv, 0.0, 0.9999) * uGrid);
          float cu = (cell.x + 0.5) / uGrid.x;
          float cv = (cell.y + 0.5) / uGrid.y;
          float edgeIn = 1.0 - abs(cu - 0.5) * 2.0;
          float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453123);
          float threshold = 0.02 + (0.36 * edgeIn + 0.28 * cv + 0.36 * h) * 0.72;
          if (uDissolve > threshold) discard;
          float diff = threshold - uDissolve;
          sareeEdgeGlow = (1.0 - smoothstep(0.0, 0.065, diff));
        }`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        totalEmissiveRadiance += uEdgeColor * sareeEdgeGlow * 1.05;`
      );
  };
  material.customProgramCacheKey = () => `saree-dissolve-${gridU}x${gridV}`;
}

/**
 * Builds the GPU-driven 3D voxel tile cloud directly from the saree surface.
 * Every tile originates flush on its exact saree cell, flies outward in 3D space
 * with tumbling spin & warm metallic specular highlights, and re-merges cleanly
 * back to its exact surface spot as uDissolve returns from 1.0 to 0.0.
 */
export function createSareeVoxelCloud({
  gridU,
  gridV,
  colorPixels,
  metalPixels,
  texWidth,
  texHeight,
  uniforms,
}) {
  const count = gridU * gridV;
  const baseGeo = new THREE.BoxGeometry(1, 1, 0.22);

  const instGeo = new THREE.InstancedBufferGeometry();
  instGeo.index = baseGeo.index;
  instGeo.attributes.position = baseGeo.attributes.position;
  instGeo.attributes.normal = baseGeo.attributes.normal;
  instGeo.instanceCount = count;

  const origins = new Float32Array(count * 3);
  const baseQuats = new Float32Array(count * 4);
  const tileSizes = new Float32Array(count * 2);
  const colors = new Float32Array(count * 3);
  const metals = new Float32Array(count);
  const thresholds = new Float32Array(count);
  const scatters = new Float32Array(count * 3);
  const spinAxes = new Float32Array(count * 3);
  const rands = new Float32Array(count * 4);

  const tmpVec = new THREE.Vector3();
  const srgbToLinear = (v) => Math.pow(v / 255, 2.2);

  let idx = 0;
  for (let cy = 0; cy < gridV; cy++) {
    const cv = (cy + 0.5) / gridV;
    const py = Math.min(texHeight - 1, Math.floor((1 - cv) * texHeight));

    for (let cx = 0; cx < gridU; cx++) {
      const cu = (cx + 0.5) / gridU;
      const px = Math.min(texWidth - 1, Math.floor(cu * texWidth));
      const pIdx = (py * texWidth + px) * 4;

      const frame = evaluateSareeFrame(cu, cv);
      const uNext = evaluateSareeFrame(Math.min(1, cu + 1 / gridU), cv).position;
      const vNext = evaluateSareeFrame(cu, Math.min(1, cv + 1 / gridV)).position;

      const cellW = Math.max(0.034, frame.position.distanceTo(uNext) * 1.04);
      const cellH = Math.max(0.034, frame.position.distanceTo(vNext) * 1.04);

      const h1 = computeCellHash(cx, cy);
      const h2 = computeCellHash(cx + 19.3, cy + 7.1);
      const h3 = computeCellHash(cx + 43.7, cy + 29.4);
      const h4 = computeCellHash(cx + 81.2, cy + 53.9);

      const threshold = computeCellThreshold(cx, cy, gridU, gridV);

      origins[idx * 3 + 0] = frame.position.x;
      origins[idx * 3 + 1] = frame.position.y;
      origins[idx * 3 + 2] = frame.position.z;

      baseQuats[idx * 4 + 0] = frame.quaternion.x;
      baseQuats[idx * 4 + 1] = frame.quaternion.y;
      baseQuats[idx * 4 + 2] = frame.quaternion.z;
      baseQuats[idx * 4 + 3] = frame.quaternion.w;

      tileSizes[idx * 2 + 0] = cellW;
      tileSizes[idx * 2 + 1] = cellH;

      // Exact linear RGB & metalness from the woven Kanjeevaram texture
      colors[idx * 3 + 0] = srgbToLinear(colorPixels[pIdx + 0]);
      colors[idx * 3 + 1] = srgbToLinear(colorPixels[pIdx + 1]);
      colors[idx * 3 + 2] = srgbToLinear(colorPixels[pIdx + 2]);
      metals[idx] = metalPixels[pIdx] / 255;
      thresholds[idx] = threshold;

      // Graceful 3D radial burst mixed with surface normal + subtle swirl
      tmpVec.copy(frame.position).normalize();
      if (tmpVec.lengthSq() < 0.001) tmpVec.set(0, 0, 1);
      const angle = (h2 - 0.5) * 2.2;
      const sx =
        tmpVec.x * (1.25 + h3 * 1.15) +
        frame.normal.x * (0.45 + h4 * 0.6) +
        Math.cos(angle * 3.0) * 0.75;
      const sy =
        tmpVec.y * (0.85 + h1 * 0.9) +
        frame.normal.y * 0.35 +
        (h4 - 0.45) * 1.35;
      const sz =
        tmpVec.z * (1.0 + h2 * 1.2) +
        frame.normal.z * (0.65 + h3 * 0.9) +
        Math.sin(angle * 3.0) * 0.95;

      scatters[idx * 3 + 0] = sx;
      scatters[idx * 3 + 1] = sy;
      scatters[idx * 3 + 2] = sz;

      // Normalized random 3D tumbling axis
      const ax = h1 * 2 - 1;
      const ay = h2 * 2 - 1;
      const az = h3 * 2 - 1;
      const aLen = Math.hypot(ax, ay, az) || 1;
      spinAxes[idx * 3 + 0] = ax / aLen;
      spinAxes[idx * 3 + 1] = ay / aLen;
      spinAxes[idx * 3 + 2] = az / aLen;

      rands[idx * 4 + 0] = 0.75 + h1 * 0.65; // speed factor
      rands[idx * 4 + 1] = 2.6 + h2 * 5.2;   // spin magnitude
      rands[idx * 4 + 2] = 0.8 + h3 * 0.7;   // mid-flight scale pulse
      rands[idx * 4 + 3] = h4;               // shimmer phase

      idx++;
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
      uLightDir: { value: new THREE.Vector3(0.55, 0.72, 0.65).normalize() },
      uRimDir: { value: new THREE.Vector3(-0.6, 0.5, -0.75).normalize() },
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
      varying float vLocalT;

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
        // Exactly matches the solid saree discard boundary
        if (uDissolve <= aThreshold) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          return;
        }

        float localT = clamp((uDissolve - aThreshold) / 0.28, 0.0, 1.0);
        float easeOut = 1.0 - pow(1.0 - localT, 2.6);

        // Pop to full cell size right on the dissolving rim; subtle lively variation in cloud
        float pop = smoothstep(0.0, 0.055, localT);
        float cloudScale = mix(1.0, aRand.z * 0.92, easeOut * (0.4 + 0.6 * uCloudSpread));
        vec3 localPos = position * vec3(aTileSize.x, aTileSize.y, max(aTileSize.x, aTileSize.y) * 0.55) * pop * cloudScale;

        // Spin gently away from tangent plane; returns smoothly to 0 rad at re-merge!
        float spinAngle = easeOut * aRand.y * (0.55 + 0.85 * uCloudSpread);
        vec4 spinQ = axisAngleQuat(aSpinAxis, spinAngle);
        vec4 fullQ = mulQuat(spinQ, aBaseQuat);

        vec3 rotatedPos = applyQuat(localPos, fullQ);
        vec3 rotatedNormal = normalize(applyQuat(normal, fullQ));

        // Subtle helical curl swirl while hovering in the Scene 03 galaxy
        float swirlAmp = easeOut * uCloudSpread * 0.28;
        vec3 swirl = vec3(
          sin(uTime * 1.15 + aRand.w * 6.2831),
          cos(uTime * 0.9 + aRand.w * 9.42),
          sin(uTime * 0.75 + aThreshold * 12.0)
        ) * swirlAmp;

        float travel = easeOut * (0.65 + uCloudSpread * 1.25) * aRand.x;
        vec3 worldLocal = aOrigin + aScatter * travel + swirl + rotatedPos;

        vec4 worldPos = modelMatrix * vec4(worldLocal, 1.0);
        vec4 mvPos = viewMatrix * worldPos;
        gl_Position = projectionMatrix * mvPos;

        vNormalW = normalize(mat3(modelMatrix) * rotatedNormal);
        vViewPos = -mvPos.xyz;
        vColor = aColor;
        vMetal = aMetal;
        // Brief golden flash right at detachment & re-attachment seam
        vGlow = (1.0 - smoothstep(0.0, 0.14, localT));
        vLocalT = localT;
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
      varying float vLocalT;

      void main() {
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(vViewPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);

        float diff = max(dot(N, L), 0.0);
        float fill = max(dot(N, vec3(-0.7, 0.2, 0.5)), 0.0);
        float spec = pow(max(dot(N, H), 0.0), mix(12.0, 32.0, vMetal));
        float rim = pow(1.0 - max(dot(N, V), 0.0), 2.5);
        float backRim = max(dot(N, normalize(uRimDir)), 0.0);

        vec3 ambient = vColor * 0.42;
        vec3 keyLight = vColor * diff * mix(0.95, 0.85, vMetal) * vec3(1.04, 0.96, 0.88);
        vec3 roseFill = vColor * fill * vec3(0.48, 0.22, 0.30);

        vec3 goldTint = vec3(0.94, 0.80, 0.54);
        vec3 specCol = mix(vec3(0.84, 0.64, 0.58) * 0.14, goldTint * 0.82, vMetal) * spec;
        vec3 rimCol = mix(vec3(0.76, 0.58, 0.40), goldTint, vMetal) * (rim * 0.32 + backRim * 0.22);

        vec3 seamFlash = vec3(0.94, 0.78, 0.48) * vGlow * 0.72;

        vec3 col = ambient + keyLight + roseFill + specCol + rimCol + seamFlash;
        // Soft ACES-like shoulder + linear-to-sRGB output to match MeshPhysicalMaterial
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
        // Soft diamond star gleam
        float d = abs(uv.x) + abs(uv.y);
        float core = exp(-d * 8.5);
        float halo = exp(-dot(uv, uv) * 14.0) * 0.35;
        float a = (core + halo) * vAlpha;
        if (a < 0.02) discard;
        vec3 col = mix(vec3(0.77, 0.64, 0.43), vec3(0.98, 0.94, 0.84), core);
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
 * Volumetric diagonal champagne-gold spotlight cone inspired by luxury stage lighting.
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
        // Smooth edge softening so cylinder sides vanish seamlessly
        float fresnel = pow(abs(dot(normalize(vNormalV), V)), 2.2);
        // Stronger near source top (vUv.y = 1), fades gently past bottom
        float lengthFade = smoothstep(0.0, 0.55, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
        // Subtle volumetric dust streaks
        float rays = 0.82 + 0.18 * sin(vUv.x * 36.0 + uTime * 0.2) * cos(vUv.x * 19.0 - uTime * 0.15);
        float a = fresnel * lengthFade * rays * uIntensity;
        if (a < 0.002) discard;
        vec3 col = mix(vec3(0.09, 0.29, 0.25), vec3(0.84, 0.71, 0.48), vUv.y * 0.72 + 0.28);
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
