"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Fixed WebGL particle background. One point cloud morphs between five
 * procedural shapes as the visitor scrolls past elements carrying
 * `data-scene="0..4"`:
 *   0 network globe · 1 microchip · 2 neural network · 3 orbits · 4 wave
 */

const SHAPES = 5;
const OFFSET_X = [0.0, 1.9, -1.6, 1.9, 0.0];
const OFFSET_Y = [0.2, 0.0, 0.0, 0.0, 0.0];

/* ---------- shape generators (all return count*3 floats) ---------- */

type Rand = () => number;

function mulberry32(seed: number): Rand {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(r: Rand) {
  return (r() + r() + r() - 1.5) / 1.5;
}

function spherePoint(r: Rand, radius: number) {
  const u = r() * 2 - 1;
  const t = r() * Math.PI * 2;
  const s = Math.sqrt(1 - u * u);
  return new THREE.Vector3(s * Math.cos(t), u, s * Math.sin(t)).multiplyScalar(radius);
}

function globe(count: number, r: Rand) {
  const out = new Float32Array(count * 3);
  const R = 2.3;
  const nodes = Array.from({ length: 40 }, () => spherePoint(r, R));
  const nSurface = Math.floor(count * 0.65);
  const nCluster = Math.floor(count * 0.2);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const v = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    if (i < nSurface) {
      const y = 1 - (i / (nSurface - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const th = golden * i;
      v.set(Math.cos(th) * rad, y, Math.sin(th) * rad).multiplyScalar(R);
    } else if (i < nSurface + nCluster) {
      const n = nodes[Math.floor(r() * nodes.length)];
      v.set(n.x + gauss(r) * 0.12, n.y + gauss(r) * 0.12, n.z + gauss(r) * 0.12);
    } else {
      // great-circle arc between two nodes, lifted slightly off the surface
      const a = nodes[Math.floor(r() * nodes.length)];
      const b = nodes[(Math.floor(r() * nodes.length) + 7) % nodes.length];
      const t = r();
      v.copy(a).lerp(b, t).normalize().multiplyScalar(R * (1 + Math.sin(t * Math.PI) * 0.12));
    }
    v.toArray(out, i * 3);
  }
  return out;
}

function chip(count: number, r: Rand) {
  const out = new Float32Array(count * 3);
  const half = 1.1;
  // Precompute circuit traces: Manhattan paths leaving each pin.
  type Seg = [number, number, number, number];
  const traces: Seg[][] = [];
  const pinsPerSide = 12;
  for (let side = 0; side < 4; side++) {
    for (let k = 0; k < pinsPerSide; k++) {
      const along = -half + 0.12 + (k / (pinsPerSide - 1)) * (2 * half - 0.24);
      // start at pin tip, in local frame where "out" is +x
      let x = half + 0.18;
      let y = along;
      const segs: Seg[] = [];
      const bends = 2 + Math.floor(r() * 2);
      const total = 1.5 + r() * 1.5;
      let used = 0;
      for (let b = 0; b <= bends; b++) {
        const len = b === bends ? total - used : (total / (bends + 1)) * (0.6 + r() * 0.8);
        used += len;
        if (b % 2 === 0) {
          segs.push([x, y, x + len, y]);
          x += len;
        } else {
          const dy = (r() < 0.5 ? -1 : 1) * len * 0.5;
          segs.push([x, y, x, y + dy]);
          y += dy;
        }
      }
      // rotate the path to its side
      const rot = (side * Math.PI) / 2;
      const c = Math.cos(rot);
      const s = Math.sin(rot);
      traces.push(
        segs.map(([x1, y1, x2, y2]) => [x1 * c - y1 * s, x1 * s + y1 * c, x2 * c - y2 * s, x2 * s + y2 * c])
      );
    }
  }
  const nBody = Math.floor(count * 0.28);
  const nDie = Math.floor(count * 0.14);
  const nPins = Math.floor(count * 0.1);
  const nVias = Math.floor(count * 0.08);
  for (let i = 0; i < count; i++) {
    let x = 0;
    let y = 0;
    if (i < nBody) {
      // body outline-heavy grid
      const g = 34;
      x = -half + (Math.floor(r() * g) / (g - 1)) * 2 * half;
      y = -half + (Math.floor(r() * g) / (g - 1)) * 2 * half;
      if (r() < 0.35) {
        const e = r() < 0.5 ? -half : half;
        if (r() < 0.5) x = e;
        else y = e;
      }
    } else if (i < nBody + nDie) {
      x = (r() * 2 - 1) * 0.45;
      y = (r() * 2 - 1) * 0.45;
    } else if (i < nBody + nDie + nPins) {
      const side = Math.floor(r() * 4);
      const k = Math.floor(r() * pinsPerSide);
      const along = -half + 0.12 + (k / (pinsPerSide - 1)) * (2 * half - 0.24) + (r() - 0.5) * 0.05;
      const out2 = half + r() * 0.18;
      const rot = (side * Math.PI) / 2;
      x = out2 * Math.cos(rot) - along * Math.sin(rot);
      y = out2 * Math.sin(rot) + along * Math.cos(rot);
    } else if (i < nBody + nDie + nPins + nVias) {
      const path = traces[Math.floor(r() * traces.length)];
      const last = path[path.length - 1];
      const a = r() * Math.PI * 2;
      const rad = 0.05 + r() * 0.02;
      x = last[2] + Math.cos(a) * rad;
      y = last[3] + Math.sin(a) * rad;
    } else {
      const path = traces[Math.floor(r() * traces.length)];
      const seg = path[Math.floor(r() * path.length)];
      const t = r();
      x = seg[0] + (seg[2] - seg[0]) * t;
      y = seg[1] + (seg[3] - seg[1]) * t;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = (r() - 0.5) * 0.1;
  }
  return out;
}

function neural(count: number, r: Rand) {
  const out = new Float32Array(count * 3);
  const xs = [-2.4, -0.8, 0.8, 2.4];
  const sizes = [6, 9, 9, 4];
  const layers = xs.map((x, li) =>
    Array.from({ length: sizes[li] }, (_, k) => {
      const span = (sizes[li] - 1) * 0.42;
      return new THREE.Vector3(x, -span / 2 + k * 0.42, (r() - 0.5) * 0.4);
    })
  );
  const nNodes = Math.floor(count * 0.3);
  const v = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    if (i < nNodes) {
      const layer = layers[Math.floor(r() * layers.length)];
      const n = layer[Math.floor(r() * layer.length)];
      v.set(n.x + gauss(r) * 0.08, n.y + gauss(r) * 0.08, n.z + gauss(r) * 0.08);
    } else {
      const li = Math.floor(r() * 3);
      const a = layers[li][Math.floor(r() * layers[li].length)];
      const b = layers[li + 1][Math.floor(r() * layers[li + 1].length)];
      v.copy(a).lerp(b, r());
    }
    v.toArray(out, i * 3);
  }
  return out;
}

function orbits(count: number, r: Rand) {
  const out = new Float32Array(count * 3);
  const rings = [
    { R: 1.4, e: new THREE.Euler(0.35, 0, 0.2) },
    { R: 2.0, e: new THREE.Euler(1.13, 0.3, 0) },
    { R: 2.6, e: new THREE.Euler(-0.7, 0, 0.5) },
  ];
  const nCore = Math.floor(count * 0.08);
  const v = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    if (i < nCore) {
      v.copy(spherePoint(r, 0.35 * Math.cbrt(r())));
    } else {
      const ring = rings[Math.floor(r() * rings.length)];
      const a = r() * Math.PI * 2;
      const tube = r() * Math.PI * 2;
      const th = 0.06 * Math.sqrt(r());
      const rr = ring.R + Math.cos(tube) * th;
      v.set(Math.cos(a) * rr, Math.sin(tube) * th, Math.sin(a) * rr).applyEuler(ring.e);
    }
    v.toArray(out, i * 3);
  }
  return out;
}

function wave(count: number, r: Rand) {
  const out = new Float32Array(count * 3);
  const cols = Math.ceil(Math.sqrt(count * 2));
  const rows = Math.ceil(count / cols);
  for (let i = 0; i < count; i++) {
    const cx = i % cols;
    const cz = Math.floor(i / cols);
    out[i * 3] = -6 + (cx / (cols - 1)) * 12 + (r() - 0.5) * 0.02;
    out[i * 3 + 1] = -1.2;
    out[i * 3 + 2] = -3 + (cz / Math.max(1, rows - 1)) * 6;
  }
  return out;
}

/* ---------- shaders ---------- */

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uScene;
  uniform float uIntro;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  attribute vec3 aS0;
  attribute vec3 aS1;
  attribute vec3 aS2;
  attribute vec3 aS3;
  attribute vec3 aS4;
  attribute vec3 aScatter;
  attribute float aRandom;
  varying vec3 vColor;
  varying float vAlpha;

  vec3 shape(int i) {
    if (i == 0) return aS0;
    if (i == 1) return aS1;
    if (i == 2) return aS2;
    if (i == 3) return aS3;
    return aS4;
  }

  float waveY(vec3 p) {
    return sin(p.x * 0.9 + uTime * 0.8) * 0.35 + cos(p.z * 1.3 + uTime * 0.6) * 0.25;
  }

  void main() {
    float sc = clamp(uScene, 0.0, 4.0);
    int a = int(floor(sc));
    int b = a < 4 ? a + 1 : 4;
    float p = a < 4 ? fract(sc) : 1.0;
    float p2 = smoothstep(0.0, 1.0, clamp((p - aRandom * 0.35) / 0.65, 0.0, 1.0));

    vec3 pa = shape(a);
    vec3 pb = shape(b);
    if (a == 4) pa.y += waveY(pa);
    if (b == 4) pb.y += waveY(pb);
    vec3 pos = mix(pa, pb, p2);

    // breath during the transition
    vec3 dir = normalize(aScatter + vec3(0.001));
    pos += dir * sin(p2 * 3.14159265) * 0.6;

    // gentle permanent drift
    float ph = aRandom * 6.2831;
    pos += vec3(sin(uTime * 0.7 + ph), cos(uTime * 0.6 + ph * 1.3), sin(uTime * 0.5 + ph * 0.7)) * 0.03;

    // intro: fly in from scattered positions
    float k = clamp(uIntro * 1.4 - aRandom * 0.4, 0.0, 1.0);
    float e = 1.0 - pow(1.0 - k, 3.0);
    pos = mix(aScatter, pos, e);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = 0.85 + 0.15 * sin(uTime * 2.0 + aRandom * 40.0);
    gl_PointSize = uSize * uPixelRatio * (0.6 + aRandom) * (1.0 / -mv.z) * 6.0 * tw;

    float g = clamp((pos.x + 3.0) / 6.0 * 0.7 + aRandom * 0.4, 0.0, 1.0);
    vColor = mix(uColorA, uColorB, g);
    vAlpha = mix(0.5, 1.0, aRandom) * (0.4 + 0.6 * e);
  }
`;

const fragment = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.0, d);
    float core = smoothstep(0.18, 0.0, d);
    gl_FragColor = vec4(vColor * (1.0 + core * 0.6), alpha * vAlpha * uOpacity);
  }
`;

/* ---------- component ---------- */

/** `light`: dark-blue dots blended normally, for white pages (additive blending vanishes on white). */
export function ParticleField({
  colorA = "#3DD9C5",
  colorB = "#4C7DFF",
  light = false,
}: {
  colorA?: string;
  colorB?: string;
  light?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(pr);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 8;

    const count = window.innerWidth >= 768 ? 9000 : 4500;
    const rand = mulberry32(20261214);
    const geometry = new THREE.BufferGeometry();
    const shapes = [globe(count, rand), chip(count, rand), neural(count, rand), orbits(count, rand), wave(count, rand)];
    const random = new Float32Array(count);
    const scatter = new Float32Array(count * 3);
    const tmp = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      random[i] = rand();
      tmp.copy(spherePoint(rand, 4 + rand() * 5)).toArray(scatter, i * 3);
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(shapes[0], 3));
    shapes.forEach((s, i) => geometry.setAttribute(`aS${i}`, new THREE.BufferAttribute(s, 3)));
    geometry.setAttribute("aRandom", new THREE.BufferAttribute(random, 1));
    geometry.setAttribute("aScatter", new THREE.BufferAttribute(scatter, 3));
    // shapes move far from the initial bounds; avoid wrong culling
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);

    const uniforms = {
      uTime: { value: 0 },
      uScene: { value: 0 },
      uIntro: { value: reduced ? 1 : 0 },
      uSize: { value: window.innerWidth >= 768 ? 3.4 : 2.8 },
      uPixelRatio: { value: pr },
      uColorA: { value: new THREE.Color(colorA) },
      uColorB: { value: new THREE.Color(colorB) },
      uOpacity: { value: light ? 0.45 : 1 },
    };
    const material = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: light ? THREE.NormalBlending : THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;
    const group = new THREE.Group();
    group.add(points);
    scene.add(group);

    /* scroll → scene */
    let sections: HTMLElement[] = [];
    const collect = () => {
      sections = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
    };
    collect();
    const collectTimer = window.setInterval(collect, 1000);

    const target = () => {
      if (!sections.length) return 0;
      const vh = window.innerHeight;
      let idx = -1;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= vh * 0.6) idx = i;
      }
      if (idx < 0) idx = 0;
      const a = Number(sections[idx].dataset.scene) || 0;
      const next = sections[idx + 1];
      if (!next) return a;
      const b = Number(next.dataset.scene) || 0;
      const top = next.getBoundingClientRect().top;
      const f = THREE.MathUtils.clamp((vh - top) / (vh * 0.6), 0, 1);
      return a + (b - a) * f;
    };

    /* mouse parallax */
    const mouse = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (!reduced) window.addEventListener("pointermove", onMove, { passive: true });

    /* resize */
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      const p = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(p);
      uniforms.uPixelRatio.value = p;
    };
    window.addEventListener("resize", onResize);

    /* loop */
    const clock = new THREE.Clock();
    let raf = 0;
    let autoRot = 0;
    const rot = { x: 0, y: 0 };
    const start = performance.now();

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      if (!reduced) {
        uniforms.uTime.value += dt;
        uniforms.uIntro.value = Math.min(1, (performance.now() - start) / 2400);
      }
      const goal = target();
      uniforms.uScene.value += (goal - uniforms.uScene.value) * (reduced ? 0.2 : 0.06);

      const sc = THREE.MathUtils.clamp(uniforms.uScene.value, 0, SHAPES - 1);
      const a = Math.floor(sc);
      const b = Math.min(a + 1, SHAPES - 1);
      const f = sc - a;
      const desktop = window.innerWidth >= 1024;
      const ox = desktop ? OFFSET_X[a] + (OFFSET_X[b] - OFFSET_X[a]) * f : 0;
      const oy = OFFSET_Y[a] + (OFFSET_Y[b] - OFFSET_Y[a]) * f;
      group.position.set(ox, oy, 0);
      group.scale.setScalar(desktop ? 1 : window.innerWidth >= 640 ? 0.85 : 0.72);

      // weights of specific shapes in the current mix
      const w = (i: number) => (a === i ? 1 - f : 0) + (b === i && a !== b ? f : 0) + (a === i && a === b ? f : 0);
      const chipW = w(1);
      const waveW = w(4);

      if (!reduced) {
        autoRot += 0.0012 * 60 * dt * (1 - waveW);
        rot.x += (mouse.y * 0.25 - rot.x) * 0.05;
        rot.y += (mouse.x * 0.25 - rot.y) * 0.05;
      }
      group.rotation.x = rot.x - 0.6 * chipW + 0.25 * waveW;
      group.rotation.y = (autoRot % (Math.PI * 2)) * (1 - waveW) + rot.y;

      renderer.render(scene, camera);
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!raf) {
        clock.getDelta();
        tick();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(collectTimer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, [colorA, colorB, light]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", width: "100%", height: "100%" }}
    />
  );
}
