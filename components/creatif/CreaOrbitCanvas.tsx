"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { CreaMedia } from "@/content/creatif/media";
import { asset } from "@/lib/asset";
import { creaScrollPhysics, resetCreaCursor, setCreaCursor } from "./crea-scroll-store";

type CreaOrbitCanvasProps = {
  orbitMedia: CreaMedia[];
  portraitSrc: string;
  viewLabel: string;
  onReady: () => void;
  onSelectMedia: (media: CreaMedia) => void;
};

const CARD_VERTEX_SHADER = /* glsl */ `
  uniform float uCurveRadius;
  uniform float uHover;
  varying vec2 vUv;
  varying float vWorldZ;

  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.xy *= (1.0 + uHover * 0.065);

    float theta = pos.x / uCurveRadius;
    pos.x = sin(theta) * uCurveRadius;
    pos.z += (cos(theta) - 1.0) * uCurveRadius + uHover * 0.14;

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldZ = worldPosition.z;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const CARD_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uRadius;
  uniform float uHover;
  uniform float uAspect;
  varying vec2 vUv;
  varying float vWorldZ;

  float sdRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  void main() {
    vec2 centered = (vUv - 0.5) * vec2(uAspect, 1.0);
    vec2 halfSize = vec2(uAspect * 0.5, 0.5);
    float d = sdRoundedBox(centered, halfSize - 0.008, uRadius);

    if (d > 0.004) discard;
    float edgeAlpha = 1.0 - smoothstep(-0.01, 0.004, d);

    // Texture is uploaded as sRGB and sampled in linear space
    vec4 tex = texture2D(uTexture, vUv);
    vec3 color = tex.rgb;

    // Subtle atmospheric softening for cards rotating behind Paul (linear values)
    float backFactor = smoothstep(0.5, -2.5, vWorldZ);
    color = mix(color, vec3(0.89, 0.93, 1.0), backFactor * 0.28);

    // Crisp hairline border that turns electric blue (#2563EB) on hover (linear values)
    float borderMask = smoothstep(-0.032, -0.006, d);
    vec3 borderColor = mix(vec3(0.71, 0.82, 0.99), vec3(0.018, 0.125, 0.831), uHover);
    color = mix(color, borderColor, borderMask * (0.55 + uHover * 0.45));

    gl_FragColor = vec4(color, edgeAlpha);
    #include <colorspace_fragment>
  }
`;

const PORTRAIT_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PORTRAIT_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  varying vec2 vUv;

  void main() {
    // Sampled in linear space from SRGBColorSpace texture — no lighting, no contrast alteration
    vec4 tex = texture2D(uTexture, vUv);

    // Convert to sRGB only for keying out the pure white studio background
    vec3 srgb = pow(max(tex.rgb, vec3(0.0)), vec3(1.0 / 2.2));
    float srgbLuma = dot(srgb, vec3(0.299, 0.587, 0.114));

    // Preserve light-grey shirt and natural skin tones; discard only near-pure white backdrop
    float subjectMask = 1.0 - smoothstep(0.93, 0.985, srgbLuma);
    float alpha = tex.a * subjectMask;

    // Softly blend the very bottom edge into white
    float bottomFade = smoothstep(0.0, 0.04, vUv.y);
    alpha *= bottomFade;

    if (alpha < 0.08) discard;

    // Keep exact original linear color, blending only the anti-aliased edge toward white
    vec3 finalLinear = mix(vec3(1.0), tex.rgb, clamp(alpha, 0.0, 1.0));

    gl_FragColor = vec4(finalLinear, 1.0);
    #include <colorspace_fragment>
  }
`;

type CardEntry = {
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  media: CreaMedia;
  hoverCurrent: number;
};

export default function CreaOrbitCanvas({
  orbitMedia,
  portraitSrc,
  viewLabel,
  onReady,
  onSelectMedia,
}: CreaOrbitCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onReadyRef = useRef(onReady);
  const onSelectRef = useRef(onSelectMedia);

  onReadyRef.current = onReady;
  onSelectRef.current = onSelectMedia;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || orbitMedia.length === 0) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setClearColor(0xffffff, 0);

    const scene = new THREE.Scene();
    const width = container.clientWidth || 1000;
    const height = container.clientHeight || 560;
    renderer.setSize(width, height, false);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.05, 7.2);
    camera.lookAt(0, 0, 0);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");

    const disposables: Array<() => void> = [];

    // 1. Portrait plane at z = 0 showing full head and bust, with Z-buffer occlusion for the ring
    const portraitGeo = new THREE.PlaneGeometry(3.4, 4.45, 1, 1);
    const portraitMat = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: null },
      },
      vertexShader: PORTRAIT_VERTEX_SHADER,
      fragmentShader: PORTRAIT_FRAGMENT_SHADER,
      transparent: false,
      depthWrite: true,
      depthTest: true,
      toneMapped: false,
    });
    const portraitMesh = new THREE.Mesh(portraitGeo, portraitMat);
    portraitMesh.position.set(0, -0.1, 0);
    portraitMesh.visible = false;
    scene.add(portraitMesh);

    disposables.push(() => {
      portraitGeo.dispose();
      portraitMat.dispose();
    });

    loader.load(
      portraitSrc,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        portraitMat.uniforms.uTexture.value = tex;

        const img = tex.image as { width?: number; height?: number } | undefined;
        if (img?.width && img?.height) {
          const aspect = img.width / img.height;
          const targetHeight = 4.45;
          portraitMesh.scale.set((targetHeight * aspect) / 3.4, 1, 1);
        }
        portraitMesh.visible = true;
        onReadyRef.current();

        disposables.push(() => tex.dispose());
      },
      undefined,
      () => {
        // Fallback portrait stays visible if WebGL texture fails
      },
    );

    // 2. Tilted 3D cylinder ring (~12 deg) centered on the portrait
    const ringTiltGroup = new THREE.Group();
    const baseTiltZ = THREE.MathUtils.degToRad(-11.5);
    const baseTiltX = THREE.MathUtils.degToRad(9.0);
    ringTiltGroup.rotation.z = baseTiltZ;
    ringTiltGroup.rotation.x = baseTiltX;
    ringTiltGroup.position.set(0, -0.18, 0);
    scene.add(ringTiltGroup);

    const ringSpinGroup = new THREE.Group();
    ringTiltGroup.add(ringSpinGroup);

    const radius = 2.65;
    const count = orbitMedia.length;
    const cards: CardEntry[] = [];

    orbitMedia.forEach((media, index) => {
      const angle = (index / count) * Math.PI * 2;
      const ratio = media.width && media.height ? Math.min(1.35, Math.max(0.75, media.width / media.height)) : 1;
      const cardH = 0.82;
      const cardW = cardH * ratio;

      const geo = new THREE.PlaneGeometry(cardW, cardH, 16, 4);
      const tex = loader.load(asset(media.thumb), (loaded) => {
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
        loaded.needsUpdate = true;
      });
      tex.colorSpace = THREE.SRGBColorSpace;

      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uTexture: { value: tex },
          uCurveRadius: { value: radius },
          uRadius: { value: 0.085 },
          uHover: { value: 0 },
          uAspect: { value: ratio },
        },
        vertexShader: CARD_VERTEX_SHADER,
        fragmentShader: CARD_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: true,
        depthTest: true,
        toneMapped: false,
        side: THREE.DoubleSide,
      });

      const mesh = new THREE.Mesh(geo, mat);
      const waveY = Math.sin(index * 1.35) * 0.16;
      mesh.position.set(Math.sin(angle) * radius, waveY, Math.cos(angle) * radius);
      mesh.rotation.y = angle;
      ringSpinGroup.add(mesh);

      cards.push({ mesh, media, hoverCurrent: 0 });
      disposables.push(() => {
        geo.dispose();
        mat.dispose();
        tex.dispose();
      });
    });

    // Pointer tracking + raycasting
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-9, -9);
    let mouseTargetX = 0;
    let mouseTargetY = 0;
    let mouseSmoothX = 0;
    let mouseSmoothY = 0;
    let hoveredCard: CardEntry | null = null;
    let pointerInside = false;

    const cardMeshes = cards.map((c) => c.mesh);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      mouseTargetX = nx;
      mouseTargetY = ny;
      pointerNdc.set(nx, ny);
      pointerInside = true;
    };

    const onPointerLeave = () => {
      pointerInside = false;
      hoveredCard = null;
      canvas.style.cursor = "default";
      resetCreaCursor();
    };

    const onClick = () => {
      if (hoveredCard) {
        onSelectRef.current(hoveredCard.media);
      }
    };

    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("click", onClick);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextW = Math.max(1, Math.floor(entry.contentRect.width));
      const nextH = Math.max(1, Math.floor(entry.contentRect.height));
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH, false);
    });
    resizeObserver.observe(container);

    let inView = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    visibilityObserver.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    let smoothedScrollBoost = 0;

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);
      if (!inView) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Smoothly couple rotation velocity to Lenis scroll speed
      const clampedVel = Math.max(-45, Math.min(45, creaScrollPhysics.velocity));
      smoothedScrollBoost += (clampedVel * 0.045 - smoothedScrollBoost) * 0.08;
      ringSpinGroup.rotation.y += dt * (0.17 + smoothedScrollBoost);

      // Gentle pointer-reactive tilt
      mouseSmoothX += (mouseTargetX - mouseSmoothX) * 0.055;
      mouseSmoothY += (mouseTargetY - mouseSmoothY) * 0.055;
      ringTiltGroup.rotation.z = baseTiltZ - mouseSmoothX * 0.095;
      ringTiltGroup.rotation.x = baseTiltX + mouseSmoothY * 0.085;

      // Raycast hover check
      let nextHovered: CardEntry | null = null;
      if (pointerInside) {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(cardMeshes, false);
        if (hits.length > 0) {
          const hitMesh = hits[0].object;
          nextHovered = cards.find((c) => c.mesh === hitMesh) ?? null;
        }
      }

      if (nextHovered !== hoveredCard) {
        hoveredCard = nextHovered;
        if (hoveredCard) {
          canvas.style.cursor = "pointer";
          setCreaCursor({ mode: "pill", label: viewLabel, inverse: false });
        } else {
          canvas.style.cursor = "default";
          resetCreaCursor();
        }
      }

      for (const card of cards) {
        const target = card === hoveredCard ? 1 : 0;
        card.hoverCurrent += (target - card.hoverCurrent) * 0.14;
        card.mesh.material.uniforms.uHover.value = card.hoverCurrent;
      }

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("click", onClick);
      resetCreaCursor();
      disposables.forEach((fn) => fn());
      renderer.dispose();
    };
  }, [orbitMedia, portraitSrc, viewLabel]);

  return (
    <div
      ref={containerRef}
      data-orbit-canvas="true"
      className="absolute inset-0 h-full w-full"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
