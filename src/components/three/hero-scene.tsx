"use client";

import * as React from "react";
import * as THREE from "three";
import { useTheme } from "next-themes";
import { useApp } from "@/components/providers/app-provider";

const ACCENT_HEX: Record<string, string> = {
  indigo: "#6366f1",
  emerald: "#10b981",
  amber: "#f59e0b",
  cyan: "#06b6d4",
  rose: "#f43f5e",
};

interface HeroSceneProps {
  className?: string;
}

export function HeroScene({ className }: HeroSceneProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { accent, reducedMotion } = useApp();
  const { resolvedTheme } = useTheme();
  const [fallback, setFallback] = React.useState(false);

  const reducedRef = React.useRef(reducedMotion);
  const accentRef = React.useRef(accent);
  const themeRef = React.useRef(resolvedTheme);

  React.useEffect(() => {
    reducedRef.current = reducedMotion;
    accentRef.current = accent;
    themeRef.current = resolvedTheme;
  }, [accent, reducedMotion, resolvedTheme]);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setFallback(true));
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const group = new THREE.Group();
    scene.add(group);

    // Core wireframe icosahedron
    const coreGeo = new THREE.IcosahedronGeometry(1.45, 2);
    const coreMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(ACCENT_HEX[accentRef.current] ?? "#6366f1"),
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Inner glowing octahedron
    const innerGeo = new THREE.OctahedronGeometry(0.72, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(themeRef.current === "light" ? "#0d0f14" : "#f4f5f8"),
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    // Orbital ring 1 & 2
    const ringGeo = new THREE.TorusGeometry(2.15, 0.012, 12, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(ACCENT_HEX[accentRef.current] ?? "#6366f1"),
      transparent: true,
      opacity: 0.55,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = Math.PI / 9;
    group.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.55, 0.008, 12, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(themeRef.current === "light" ? "#475569" : "#94a3b8"),
      transparent: true,
      opacity: 0.32,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3.2;
    ring2.rotation.z = Math.PI / 6;
    group.add(ring2);

    // Orbital particle field
    const count = 900;
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 2.0 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      phases[i] = Math.random() * Math.PI * 2;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: new THREE.Color(ACCENT_HEX[accentRef.current] ?? "#6366f1"),
      size: 0.035,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    group.add(particles);

    // Orbiting satellite nodes
    const satGroup = new THREE.Group();
    const satGeo = new THREE.SphereGeometry(0.065, 12, 12);
    const satMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(ACCENT_HEX[accentRef.current] ?? "#6366f1"),
    });
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const sat = new THREE.Mesh(satGeo, satMat);
      sat.position.set(Math.cos(angle) * 2.15, Math.sin(angle) * 0.45, Math.sin(angle) * 2.15);
      satGroup.add(sat);
    }
    group.add(satGroup);

    // Pointer parallax state
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      target.x = Math.max(-1, Math.min(1, nx));
      target.y = Math.max(-1, Math.min(1, ny));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    // Pause animation when off-screen
    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (!inView || document.hidden) return;

      const elapsed = clock.getElapsedTime();
      const isLight = themeRef.current === "light";
      const accentColor = new THREE.Color(ACCENT_HEX[accentRef.current] ?? "#6366f1");

      coreMat.color.lerp(accentColor, 0.08);
      ringMat.color.lerp(accentColor, 0.08);
      particlesMat.color.lerp(accentColor, 0.08);
      satMat.color.lerp(accentColor, 0.08);
      innerMat.color.lerp(new THREE.Color(isLight ? "#0d0f14" : "#f4f5f8"), 0.08);
      ring2Mat.color.lerp(new THREE.Color(isLight ? "#475569" : "#94a3b8"), 0.08);
      coreMat.opacity = isLight ? 0.28 : 0.36;
      particlesMat.opacity = isLight ? 0.65 : 0.8;

      if (!reducedRef.current) {
        coreMesh.rotation.y = elapsed * 0.22;
        coreMesh.rotation.x = elapsed * 0.11;
        innerMesh.rotation.y = -elapsed * 0.45;
        innerMesh.rotation.z = elapsed * 0.28;
        ring1.rotation.z = elapsed * 0.18;
        ring2.rotation.y = -elapsed * 0.14;
        particles.rotation.y = elapsed * 0.06;
        particles.rotation.x = Math.sin(elapsed * 0.2) * 0.08;
        satGroup.rotation.y = elapsed * 0.32;
        group.position.y = Math.sin(elapsed * 0.7) * 0.12;
      }

      current.x += (target.x - current.x) * 0.05;
      current.y += (target.y - current.y) * 0.05;
      group.rotation.y = current.x * 0.35;
      group.rotation.x = current.y * 0.22;

      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      io.disconnect();
      coreGeo.dispose();
      coreMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      satGeo.dispose();
      satMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        className={`relative flex items-center justify-center rounded-3xl border border-line bg-subtle/40 ${className ?? ""}`}
        aria-label="Interactive decorative orbital graphic"
      >
        <div
          className="h-56 w-56 rounded-full opacity-70 blur-2xl"
          style={{
            background:
              "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          }}
        />
        <div className="absolute h-48 w-48 rounded-full border border-accent/40" />
        <div className="absolute h-64 w-64 rounded-full border border-line-strong rotate-45" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full cursor-grab active:cursor-grabbing ${className ?? ""}`}
      aria-label="Interactive 3D orbital visualization responding to pointer movement"
    />
  );
}
