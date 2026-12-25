"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

type SceneMode = "orbit" | "core" | "lattice";

const MODES: { id: SceneMode; label: string }[] = [
  { id: "orbit", label: "Orbit" },
  { id: "core", label: "Core" },
  { id: "lattice", label: "Lattice" },
];

export function HeroScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<SceneMode>("orbit");
  const [mode, setMode] = useState<SceneMode>("orbit");
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.2);

    // Cinematic dark-studio lighting rig
    const ambientLight = new THREE.AmbientLight(0xdce6ff, 0.45);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const electricRim = new THREE.PointLight(0x639bff, 22, 18, 1.5);
    electricRim.position.set(-4.2, 2.1, 2.8);
    scene.add(electricRim);

    const coolBack = new THREE.PointLight(0x3b82f6, 14, 16, 1.4);
    coolBack.position.set(3.8, -2.6, -2.2);
    scene.add(coolBack);

    const topRim = new THREE.DirectionalLight(0x9bc2ff, 1.1);
    topRim.position.set(0, 5, -4);
    scene.add(topRim);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Inner obsidian metallic core with electric blue emissive pulse
    const innerGeo = new THREE.OctahedronGeometry(0.92, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x0e1320,
      metalness: 0.92,
      roughness: 0.18,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.55,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    rootGroup.add(innerCore);

    // 2. Sculptural glass geodesic shell
    const shellGeo = new THREE.IcosahedronGeometry(1.52, 1);
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6efff,
      metalness: 0.12,
      roughness: 0.08,
      transmission: 0.72,
      transparent: true,
      opacity: 0.92,
      thickness: 1.4,
      ior: 1.48,
      reflectivity: 0.9,
      flatShading: true,
    });
    const glassShell = new THREE.Mesh(shellGeo, shellMat);
    rootGroup.add(glassShell);

    // 3. Precision wireframe lattice overlay
    const latticeGeo = new THREE.IcosahedronGeometry(1.78, 1);
    const edgesGeo = new THREE.EdgesGeometry(latticeGeo);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x639bff,
      transparent: true,
      opacity: 0.38,
    });
    const lattice = new THREE.LineSegments(edgesGeo, edgesMat);
    rootGroup.add(lattice);

    // 4. Counter-rotating anodized orbital rings
    const ringMatA = new THREE.MeshStandardMaterial({
      color: 0x262b36,
      metalness: 0.88,
      roughness: 0.24,
      emissive: 0x172554,
      emissiveIntensity: 0.25,
    });
    const ringMatB = new THREE.MeshStandardMaterial({
      color: 0x639bff,
      metalness: 0.75,
      roughness: 0.2,
      emissive: 0x3b82f6,
      emissiveIntensity: 0.75,
    });

    const ringGeo1 = new THREE.TorusGeometry(2.22, 0.032, 20, 140);
    const ring1 = new THREE.Mesh(ringGeo1, ringMatA);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.12;
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.48, 0.015, 16, 140);
    const ring2 = new THREE.Mesh(ringGeo2, ringMatB);
    ring2.rotation.x = Math.PI * 0.62;
    ring2.rotation.y = -Math.PI * 0.22;
    rootGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(1.98, 0.012, 16, 120);
    const ring3 = new THREE.Mesh(ringGeo3, new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.6,
      roughness: 0.25,
      transparent: true,
      opacity: 0.35,
    }));
    ring3.rotation.x = Math.PI * 0.15;
    ring3.rotation.z = Math.PI * 0.32;
    rootGroup.add(ring3);

    // 5. Floating optical node satellites
    const nodeGeo = new THREE.OctahedronGeometry(0.11, 0);
    const nodes: { mesh: THREE.Mesh; radius: number; speed: number; offset: number; yAmp: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xffffff : 0x8cb6ff,
        metalness: 0.8,
        roughness: 0.15,
        emissive: i % 2 === 0 ? 0x1e3a8a : 0x639bff,
        emissiveIntensity: i % 2 === 0 ? 0.35 : 0.9,
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      const radius = 2.05 + (i % 3) * 0.28;
      rootGroup.add(mesh);
      nodes.push({
        mesh,
        radius,
        speed: 0.35 + (i % 3) * 0.14,
        offset: (Math.PI * 2 * i) / 6,
        yAmp: 0.55 + (i % 2) * 0.35,
      });
    }

    // 6. Subtle orbital particle halo
    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.3 + Math.random() * 1.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.72;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x8cb6ff,
      size: 0.028,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const particleCloud = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particleCloud);

    // Interactive pointer & drag controls
    let targetRotX = 0.12;
    let targetRotY = 0;
    let currentRotX = 0.12;
    let currentRotY = 0;
    let dragOffsetX = 0;
    let dragOffsetY = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (isDragging) {
        dragOffsetY += (e.clientX - lastX) * 0.008;
        dragOffsetX += (e.clientY - lastY) * 0.006;
        lastX = e.clientX;
        lastY = e.clientY;
      } else {
        targetRotY = nx * 0.45;
        targetRotX = ny * 0.28 + 0.12;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);

    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(240, Math.floor(entry.contentRect.width));
      const h = Math.max(240, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = prefersReducedMotion ? 0 : clock.getElapsedTime();
      const activeMode = modeRef.current;

      // Smoothly interpolate mode configurations
      const targetCoreScale = activeMode === "core" ? 1.24 : activeMode === "lattice" ? 0.72 : 1;
      const targetRingScale = activeMode === "core" ? 0.76 : activeMode === "lattice" ? 1.16 : 1;
      const targetLatticeScale = activeMode === "lattice" ? 1.26 : activeMode === "core" ? 0.88 : 1;
      const targetLatticeOpacity = activeMode === "lattice" ? 0.72 : activeMode === "core" ? 0.18 : 0.36;

      innerCore.scale.lerp(new THREE.Vector3(targetCoreScale, targetCoreScale, targetCoreScale), 0.06);
      glassShell.scale.lerp(
        new THREE.Vector3(targetCoreScale, targetCoreScale, targetCoreScale),
        0.06
      );
      lattice.scale.lerp(
        new THREE.Vector3(targetLatticeScale, targetLatticeScale, targetLatticeScale),
        0.06
      );
      ring1.scale.lerp(new THREE.Vector3(targetRingScale, targetRingScale, targetRingScale), 0.06);
      ring2.scale.lerp(new THREE.Vector3(targetRingScale, targetRingScale, targetRingScale), 0.06);
      edgesMat.opacity += (targetLatticeOpacity - edgesMat.opacity) * 0.06;

      // Smooth damped pointer & drag parallax
      currentRotX += (targetRotX + dragOffsetX - currentRotX) * 0.05;
      currentRotY += (targetRotY + dragOffsetY - currentRotY) * 0.05;
      rootGroup.rotation.x = currentRotX;
      rootGroup.rotation.y = currentRotY + t * 0.14;
      rootGroup.position.y = Math.sin(t * 0.85) * 0.1;

      innerCore.rotation.y = -t * 0.55;
      innerCore.rotation.z = t * 0.32;
      innerMat.emissiveIntensity = 0.55 + Math.sin(t * 2.1) * 0.18;

      glassShell.rotation.y = t * 0.18;
      lattice.rotation.y = -t * 0.22;
      lattice.rotation.x = t * 0.08;

      ring1.rotation.z = t * 0.25;
      ring2.rotation.z = -t * 0.34;
      ring3.rotation.y = t * 0.28;

      nodes.forEach((node) => {
        const angle = node.offset + t * node.speed;
        const r = node.radius * (activeMode === "core" ? 0.82 : activeMode === "lattice" ? 1.12 : 1);
        node.mesh.position.set(
          Math.cos(angle) * r,
          Math.sin(angle * 1.4) * node.yAmp,
          Math.sin(angle) * r
        );
        node.mesh.rotation.x = t * 1.1;
        node.mesh.rotation.y = t * 0.8;
      });

      particleCloud.rotation.y = t * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative flex h-[380px] w-full flex-col items-center justify-center sm:h-[460px] lg:h-[540px]">
      {/* Studio radial spotlight glow behind 3D sculpture */}
      <div
        className="pointer-events-none absolute inset-8 rounded-full bg-[radial-gradient(circle_at_center,rgba(99,155,255,0.22)_0%,rgba(37,99,235,0.08)_38%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      {fallback ? (
        <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-electric/30 bg-obsidian-850/90 shadow-glow">
          <div className="h-44 w-44 rotate-45 rounded-3xl border border-white/20 bg-gradient-to-br from-electric/30 via-obsidian-800 to-transparent" />
          <div className="absolute h-20 w-20 rounded-full border border-electric/50 bg-electric/10" />
        </div>
      ) : (
        <div
          ref={containerRef}
          className="relative h-full w-full cursor-grab touch-none active:cursor-grabbing"
          role="img"
          aria-label="Interactive 3D geometric glass and titanium sculpture representing Vektor Labs engineering systems. Drag to rotate."
        />
      )}

      {/* Subtle glass mode control bar */}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/10 bg-[#0d0d12]/80 p-1 backdrop-blur-xl">
        {MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setMode(item.id)}
            className={cn(
              "rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-electric",
              mode === item.id
                ? "bg-white text-obsidian-950 font-semibold shadow-sm"
                : "text-zinc-400 hover:text-white"
            )}
            aria-pressed={mode === item.id}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Corner telemetry caption */}
      <div className="pointer-events-none absolute right-2 top-4 hidden rounded-xl border border-white/[0.08] bg-[#0d0d12]/70 px-3 py-2 backdrop-blur-md sm:block">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-electric shadow-[0_0_8px_#639bff]" />
          <span>Interactive 3D · Drag</span>
        </div>
      </div>
    </div>
  );
}
