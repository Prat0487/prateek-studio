"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";

const PRESETS = [
  { label: "Crisp UI", stiffness: 380, damping: 32, mass: 0.9 },
  { label: "Playful Bounce", stiffness: 460, damping: 14, mass: 0.8 },
  { label: "Weighted Glide", stiffness: 160, damping: 26, mass: 1.6 },
  { label: "Snappy Pop", stiffness: 620, damping: 24, mass: 0.6 },
];

export function SpringLab() {
  const [stiffness, setStiffness] = React.useState(380);
  const [damping, setDamping] = React.useState(26);
  const [mass, setMass] = React.useState(0.9);
  const [active, setActive] = React.useState(false);

  const snippet = `transition={{
  type: "spring",
  stiffness: ${stiffness},
  damping: ${damping},
  mass: ${mass},
}}`;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Stage */}
      <div className="flex flex-col justify-between gap-6 rounded-3xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-foreground">Live Motion Stage</h3>
            <p className="text-xs text-muted">Trigger the spring to compare travel, overshoot & settle.</p>
          </div>
          <button
            type="button"
            onClick={() => setActive((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background hover:opacity-90 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" />
            Launch
          </button>
        </div>

        <div className="space-y-6 rounded-2xl border border-line bg-background/70 p-6">
          <div
            className={`relative h-14 overflow-hidden rounded-full border border-line bg-subtle/60 px-2 flex items-center ${
              active ? "justify-end" : "justify-start"
            }`}
          >
            <motion.div
              layout
              animate={{ rotate: active ? 360 : 0 }}
              transition={{ type: "spring", stiffness, damping, mass }}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-xs font-bold text-white shadow-[0_0_24px_var(--accent-glow)]"
            >
              S
            </motion.div>
          </div>

          <div className="flex items-center justify-center py-4">
            <motion.div
              animate={{
                scale: active ? 1.18 : 0.94,
                borderRadius: active ? "16px" : "48px",
              }}
              transition={{ type: "spring", stiffness, damping, mass }}
              className="flex h-24 w-48 items-center justify-center border border-accent/40 bg-accent/15 text-xs font-semibold text-accent"
            >
              {active ? "Expanded State" : "Resting State"}
            </motion.div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-subtle/40 p-4">
          <pre className="overflow-x-auto font-mono text-xs text-foreground">{snippet}</pre>
          <CopyButton value={snippet} label="Copy" toastTitle="Spring config copied" />
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-6 rounded-3xl border border-line bg-surface p-6 lg:col-span-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted">Presets</p>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setStiffness(preset.stiffness);
                  setDamping(preset.damping);
                  setMass(preset.mass);
                  setActive((prev) => !prev);
                }}
                className="rounded-xl border border-line bg-subtle/40 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <label className="block space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted">Stiffness (tension)</span>
            <span className="font-mono text-foreground">{stiffness}</span>
          </div>
          <input
            type="range"
            min={50}
            max={800}
            step={10}
            value={stiffness}
            onChange={(e) => setStiffness(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>

        <label className="block space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted">Damping (friction)</span>
            <span className="font-mono text-foreground">{damping}</span>
          </div>
          <input
            type="range"
            min={4}
            max={60}
            step={1}
            value={damping}
            onChange={(e) => setDamping(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>

        <label className="block space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted">Mass (weight)</span>
            <span className="font-mono text-foreground">{mass.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min={0.3}
            max={3}
            step={0.1}
            value={mass}
            onChange={(e) => setMass(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>
      </div>
    </div>
  );
}
