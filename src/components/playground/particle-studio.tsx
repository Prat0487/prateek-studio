"use client";

import * as React from "react";
import * as THREE from "three";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-provider";

type Formation = "sphere" | "torus" | "spiral" | "helix";

const FORMATIONS: { id: Formation; label: string }[] = [
  { id: "sphere", label: "Orbital Sphere" },
  { id: "torus", label: "Energy Torus" },
  { id: "spiral", label: "Galaxy Spiral" },
  { id: "helix", label: "Double Helix" },
];

const ACCENT_HEX: Record<string, string> = {
  indigo: "#818cf8",
  emerald: "#34d399",
  amber: "#fbbf24",
  cyan: "#22d3ee",
  rose: "#fb7185",
};

function computePositions(formation: Formation, count: number): Float32Array<ArrayBuffer> {
  const arr = new Float32Array(new ArrayBuffer(count * 3 * 4));
  for (let i = 0; i < count; i++) {
    const t = i / count;
    if (formation === "sphere") {
      const phi = Math.acos(1 - 2 * ((i + 0.5) / count));
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.0 + Math.sin(i * 0.25) * 0.28;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    } else if (formation === "torus") {
      const u = t * Math.PI * 2 * 16;
      const v = (i % 120) / 120 * Math.PI * 2;
      const R = 1.85;
      const r = 0.65;
      arr[i * 3] = (R + r * Math.cos(v)) * Math.cos(u);
      arr[i * 3 + 1] = r * Math.sin(v);
      arr[i * 3 + 2] = (R + r * Math.cos(v)) * Math.sin(u);
    } else if (formation === "spiral") {
      const branch = i % 3;
      const radius = Math.pow(t, 0.72) * 3.1;
      const spin = radius * 1.9 + ((branch * Math.PI * 2) / 3);
      const scatter = 0.24 * (1 - t * 0.4);
      arr[i * 3] = Math.cos(spin) * radius + (Math.sin(i * 12.9) * scatter);
      arr[i * 3 + 1] = Math.cos(i * 7.3) * 0.22;
      arr[i * 3 + 2] = Math.sin(spin) * radius + (Math.cos(i * 9.7) * scatter);
    } else {
      const strand = i % 2 === 0 ? 1 : -1;
      const angle = t * Math.PI * 10;
      const y = (t - 0.5) * 4.4;
      const r = 1.25;
      arr[i * 3] = Math.cos(angle) * r * strand;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(angle) * r * strand;
    }
  }
  return arr;
}

export function ParticleStudio() {
  const { accent } = useApp();
  const mountRef = React.useRef<HTMLDivElement>(null);
  const [formation, setFormation] = React.useState<Formation>("sphere");
  const [count, setCount] = React.useState(1600);
  const [speed, setSpeed] = React.useState(1.0);
  const [pointSize, setPointSize] = React.useState(0.05);
  const [paused, setPaused] = React.useState(false);
  const [fallback, setFallback] = React.useState(false);

  const stateRef = React.useRef({
    formation,
    speed,
    pointSize,
    paused,
    accent,
  });

  React.useEffect(() => {
    stateRef.current = { formation, speed, pointSize, paused, accent };
  }, [accent, formation, paused, pointSize, speed]);

  React.useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      queueMicrotask(() => setFallback(true));
      return;
    }

    const w = container.clientWidth || 640;
    const h = container.clientHeight || 380;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.set(0, 0.6, 6.2);
    camera.lookAt(0, 0, 0);

    const geometry = new THREE.BufferGeometry();
    const currentPositions = computePositions(stateRef.current.formation, count);
    let targetPositions: Float32Array<ArrayBuffer> = new Float32Array(currentPositions);
    let lastFormation = stateRef.current.formation;

    geometry.setAttribute("position", new THREE.BufferAttribute(currentPositions, 3));

    const material = new THREE.PointsMaterial({
      color: new THREE.Color(ACCENT_HEX[stateRef.current.accent] ?? "#818cf8"),
      size: stateRef.current.pointSize,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const pointer = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };
    container.addEventListener("pointermove", onMove);

    const resizeObserver = new ResizeObserver(() => {
      const nw = container.clientWidth || 640;
      const nh = container.clientHeight || 380;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const s = stateRef.current;

      if (s.formation !== lastFormation) {
        lastFormation = s.formation;
        targetPositions = computePositions(s.formation, count);
      }

      const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < arr.length; i++) {
        arr[i] += (targetPositions[i] - arr[i]) * 0.08;
      }
      posAttr.needsUpdate = true;

      material.size = s.pointSize;
      material.color.lerp(new THREE.Color(ACCENT_HEX[s.accent] ?? "#818cf8"), 0.1);

      if (!s.paused) {
        points.rotation.y += 0.0045 * s.speed;
        points.rotation.x += (pointer.y * 0.35 - points.rotation.x) * 0.04;
        points.rotation.z += (pointer.x * 0.12 - points.rotation.z) * 0.03;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onMove);
      resizeObserver.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [count]);

  const handleReset = () => {
    setFormation("sphere");
    setCount(1600);
    setSpeed(1.0);
    setPointSize(0.05);
    setPaused(false);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="relative h-[380px] overflow-hidden rounded-3xl border border-line bg-[#06070b] lg:col-span-8 lg:h-[440px]">
        {fallback ? (
          <div className="flex h-full items-center justify-center text-sm text-muted">
            WebGL is unavailable in this browser context.
          </div>
        ) : (
          <div ref={mountRef} className="h-full w-full" />
        )}
        <div className="pointer-events-none absolute top-4 left-4 rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/80 backdrop-blur-md">
          {formation} · {count} nodes
        </div>
      </div>

      <div className="flex flex-col justify-between gap-5 rounded-3xl border border-line bg-surface p-6 lg:col-span-4">
        <div className="space-y-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted">Formation</p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {FORMATIONS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFormation(f.id)}
                  className={cn(
                    "rounded-xl border px-3 py-2 text-xs font-medium transition-colors cursor-pointer",
                    formation === f.id
                      ? "border-accent bg-accent/15 text-accent"
                      : "border-line bg-subtle/40 text-muted hover:text-foreground"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted">Particle Count</span>
              <span className="font-mono text-foreground">{count}</span>
            </div>
            <input
              type="range"
              min={400}
              max={3200}
              step={200}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </label>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted">Rotation Speed</span>
              <span className="font-mono text-foreground">{speed.toFixed(1)}×</span>
            </div>
            <input
              type="range"
              min={0.2}
              max={3}
              step={0.1}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </label>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted">Node Size</span>
              <span className="font-mono text-foreground">{pointSize.toFixed(3)}</span>
            </div>
            <input
              type="range"
              min={0.02}
              max={0.12}
              step={0.005}
              value={pointSize}
              onChange={(e) => setPointSize(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </label>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-xs font-semibold text-background hover:opacity-90 cursor-pointer"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            {paused ? "Resume" : "Pause"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-xs font-medium text-muted hover:text-foreground cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
