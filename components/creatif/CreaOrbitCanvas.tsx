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
  uniform vec2 uCardSize;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    float hoverScale = 1.0 + uHover * 0.22;
    vec2 scaled = position.xy * uCardSize * hoverScale;

    float theta = scaled.x / uCurveRadius;
    vec3 pos = vec3(
      (sin(theta) * uCurveRadius) / uCardSize.x,
      scaled.y / uCardSize.y,
      position.z + (cos(theta) - 1.0) * uCurveRadius + uHover * 0.12
    );

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const CARD_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uRadius;
  uniform float uHover;
  uniform float uAspect;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  float sdRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  void main() {
    vec2 centered = (vUv - 0.5) * vec2(uAspect, 1.0);
    vec2 halfSize = vec2(uAspect * 0.5, 0.5);
    float d = sdRoundedBox(centered, halfSize - 0.012, uRadius);

    if (d > 0.008) discard;
    float edgeAlpha = 1.0 - smoothstep(-0.022, 0.008, d);

    // Texture is uploaded as sRGB and sampled in linear space
    vec4 tex = texture2D(uTexture, vUv);
    vec3 color = tex.rgb;

    // Subtle atmospheric softening for cards rotating behind Paul (linear values)
    float backFactor = smoothstep(0.5, -2.5, vWorldPos.z);
    color = mix(color, vec3(0.89, 0.93, 1.0), backFactor * 0.28);

    // Crisp hairline border that turns electric blue (#2563EB) on hover (linear values)
    float borderMask = smoothstep(-0.052, -0.010, d);
    vec3 borderColor = mix(vec3(0.71, 0.82, 0.99), vec3(0.018, 0.125, 0.831), uHover);
    color = mix(color, borderColor, borderMask * (0.55 + uHover * 0.45));

    // Keep Paul's face and upper body clearly visible by fading cards passing in front of center
    float frontFactor = smoothstep(0.0, 0.55, vWorldPos.z);
    float projScale = 7.2 / max(1.0, 7.2 - vWorldPos.z);
    float projX = vWorldPos.x * projScale;
    float projY = (vWorldPos.y - 0.05) * projScale + 0.05;

    float centerMask = 1.0 - smoothstep(0.65, 1.65, abs(projX));
    float bodyMask = smoothstep(-2.15, -0.55, projY);
    float faceMask = smoothstep(-0.30, 0.25, projY);

    float frontCenter = frontFactor * centerMask;
    float minOpacity = mix(0.22, 0.14, faceMask);
    float portraitFade = mix(1.0, minOpacity, frontCenter * bodyMask);
    float finalAlpha = edgeAlpha * mix(portraitFade, max(portraitFade, 0.65), uHover);

    if (finalAlpha < 0.01) discard;

    gl_FragColor = vec4(color, finalAlpha);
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

    // Softly fade the very bottom edge using only the texture's real alpha channel
    float bottomFade = smoothstep(0.0, 0.04, vUv.y);
    float alpha = tex.a * bottomFade;

    if (alpha < 0.02) discard;

    gl_FragColor = vec4(tex.rgb, alpha);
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
      transparent: true,
      blending: THREE.NormalBlending,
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

    // 2. Three interleaved 3D rings of miniature thumbnails forming a light halo around shoulders & sides
    const ringTiltGroup = new THREE.Group();
    const baseTiltZ = THREE.MathUtils.degToRad(-10.0);
    const baseTiltX = THREE.MathUtils.degToRad(10.5);
    ringTiltGroup.rotation.z = baseTiltZ;
    ringTiltGroup.rotation.x = baseTiltX;
    ringTiltGroup.position.set(0, -0.24, 0);
    scene.add(ringTiltGroup);

    const ringConfigs = [
      { radius: 2.2, yOffset: -0.42, angleOffset: 0, waveAmp: 0.1, waveFreq: 1.7, cardH: 0.27, speed: 1.0 },
      { radius: 2.46, yOffset: 0.04, angleOffset: Math.PI / 12, waveAmp: 0.12, waveFreq: 1.9, cardH: 0.28, speed: 0.88 },
      { radius: 2.72, yOffset: 0.52, angleOffset: Math.PI / 24, waveAmp: 0.11, waveFreq: 1.5, cardH: 0.27, speed: 0.78 },
    ] as const;

    const ringSpinGroups = ringConfigs.map((cfg) => {
      const group = new THREE.Group();
      ringTiltGroup.add(group);
      return { group, speed: cfg.speed };
    });

    // Share one unit plane geometry across all miniature cards
    const sharedCardGeo = new THREE.PlaneGeometry(1, 1, 8, 2);
    disposables.push(() => sharedCardGeo.dispose());

    const maxAnisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    const ringCount = ringConfigs.length;
    const totalCards = orbitMedia.length;
    const cards: CardEntry[] = [];

    orbitMedia.forEach((media, index) => {
      const ringIdx = index % ringCount;
      const slotIndex = Math.floor(index / ringCount);
      const ringSlots = Math.max(1, Math.ceil((totalCards - ringIdx) / ringCount));
      const ring = ringConfigs[ringIdx];

      const angle = (slotIndex / ringSlots) * Math.PI * 2 + ring.angleOffset;
      const ratio =
        media.width && media.height ? Math.min(1.55, Math.max(0.68, media.width / media.height)) : 1;
      const cardH = ring.cardH;
      const cardW = cardH * ratio;

      const tex = loader.load(asset(media.thumb), (loaded) => {
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.minFilter = THREE.LinearMipmapLinearFilter;
        loaded.magFilter = THREE.LinearFilter;
        loaded.anisotropy = maxAnisotropy;
        loaded.needsUpdate = true;
      });
      tex.colorSpace = THREE.SRGBColorSpace;

      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uTexture: { value: tex },
          uCurveRadius: { value: ring.radius },
          uRadius: { value: 0.095 },
          uHover: { value: 0 },
          uAspect: { value: ratio },
          uCardSize: { value: new THREE.Vector2(cardW, cardH) },
        },
        vertexShader: CARD_VERTEX_SHADER,
        fragmentShader: CARD_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        depthTest: true,
        toneMapped: false,
        side: THREE.DoubleSide,
      });

      const mesh = new THREE.Mesh(sharedCardGeo, mat);
      const waveY = ring.yOffset + Math.sin(slotIndex * ring.waveFreq + ringIdx * 2.1) * ring.waveAmp;
      mesh.scale.set(cardW, cardH, 1);
      mesh.position.set(Math.sin(angle) * ring.radius, waveY, Math.cos(angle) * ring.radius);
      mesh.rotation.y = angle;
      ringSpinGroups[ringIdx].group.add(mesh);

      cards.push({ mesh, media, hoverCurrent: 0 });
      disposables.push(() => {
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

      // Smoothly couple rotation velocity to Lenis scroll speed across the 3 interleaved rings
      const clampedVel = Math.max(-45, Math.min(45, creaScrollPhysics.velocity));
      smoothedScrollBoost += (clampedVel * 0.045 - smoothedScrollBoost) * 0.08;
      const spinDelta = dt * (0.16 + smoothedScrollBoost);
      for (const ring of ringSpinGroups) {
        ring.group.rotation.y += spinDelta * ring.speed;
      }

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
