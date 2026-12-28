"use client";

import * as React from "react";
import { ArrowLeftRight, CheckCircle2, XCircle } from "lucide-react";
import { contrastRatio } from "@/lib/utils";
import { CopyButton } from "@/components/ui/copy-button";

const PALETTE_PRESETS = [
  { name: "Carbon / Paper", fg: "#f4f5f8", bg: "#08090c" },
  { name: "Alabaster / Ink", fg: "#0d0f14", bg: "#faf9f7" },
  { name: "Indigo Glow", fg: "#e0e7ff", bg: "#312e81" },
  { name: "Emerald Signal", fg: "#052e16", bg: "#6ee7b7" },
];

export function ContrastLab() {
  const [fg, setFg] = React.useState("#f4f5f8");
  const [bg, setBg] = React.useState("#0f172a");

  const ratio = contrastRatio(fg, bg);
  const aaNormal = ratio >= 4.5;
  const aaaNormal = ratio >= 7.0;
  const aaLarge = ratio >= 3.0;

  const cssVars = `:root {\n  --surface-fg: ${fg};\n  --surface-bg: ${bg};\n}`;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-6 rounded-3xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
        <div
          className="rounded-2xl border border-line p-8 transition-colors"
          style={{ backgroundColor: bg, color: fg }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] opacity-75">
            Live Component Preview
          </p>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight">
            Readable contrast builds trust.
          </h3>
          <p className="mt-2 max-w-lg text-sm leading-relaxed opacity-85">
            Every mature design system checks foreground and background pairs against WCAG AA and
            AAA ratios before tokens ship to production.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span
              className="rounded-full px-4 py-2 text-xs font-semibold"
              style={{ backgroundColor: fg, color: bg }}
            >
              Primary Button
            </span>
            <span className="rounded-full border border-current px-4 py-2 text-xs font-medium opacity-85">
              Outline Badge
            </span>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { label: "AA Normal (4.5:1)", pass: aaNormal },
            { label: "AAA Normal (7.0:1)", pass: aaaNormal },
            { label: "AA Large (3.0:1)", pass: aaLarge },
          ].map((check) => (
            <div
              key={check.label}
              className="flex items-center justify-between rounded-2xl border border-line bg-background/70 px-4 py-3 text-xs"
            >
              <span className="text-muted">{check.label}</span>
              {check.pass ? (
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-500">
                  <CheckCircle2 className="h-3.5 w-3.5" /> PASS
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 font-semibold text-rose-500">
                  <XCircle className="h-3.5 w-3.5" /> FAIL
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6 rounded-3xl border border-line bg-surface p-6 lg:col-span-5">
        <div className="flex items-center justify-between rounded-2xl border border-line bg-subtle/50 p-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
              Contrast Ratio
            </p>
            <p className="mt-1 font-mono text-4xl font-semibold text-foreground">
              {ratio.toFixed(2)}:1
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setFg(bg);
              setBg(fg);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background px-3 py-2 text-xs font-medium text-foreground hover:border-accent cursor-pointer"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            Swap
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="space-y-1.5">
            <span className="text-xs font-medium text-muted">Foreground</span>
            <div className="flex items-center gap-2 rounded-xl border border-line bg-background p-2">
              <input
                type="color"
                value={fg}
                onChange={(e) => setFg(e.target.value)}
                className="h-7 w-7 cursor-pointer rounded border-0 bg-transparent"
              />
              <input
                value={fg}
                onChange={(e) => setFg(e.target.value)}
                className="w-full bg-transparent font-mono text-xs text-foreground focus:outline-none"
              />
            </div>
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-medium text-muted">Background</span>
            <div className="flex items-center gap-2 rounded-xl border border-line bg-background p-2">
              <input
                type="color"
                value={bg}
                onChange={(e) => setBg(e.target.value)}
                className="h-7 w-7 cursor-pointer rounded border-0 bg-transparent"
              />
              <input
                value={bg}
                onChange={(e) => setBg(e.target.value)}
                className="w-full bg-transparent font-mono text-xs text-foreground focus:outline-none"
              />
            </div>
          </label>
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Presets</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {PALETTE_PRESETS.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => {
                  setFg(p.fg);
                  setBg(p.bg);
                }}
                className="flex items-center gap-2 rounded-xl border border-line bg-subtle/30 px-3 py-2 text-xs text-foreground hover:border-accent cursor-pointer"
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-white/20"
                  style={{ backgroundColor: p.bg, boxShadow: `inset 0 0 0 3px ${p.fg}` }}
                />
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-2xl border border-line bg-subtle/40 p-3">
          <pre className="font-mono text-[11px] text-foreground">{cssVars}</pre>
          <CopyButton value={cssVars} label="Copy CSS" toastTitle="CSS variables copied" />
        </div>
      </div>
    </div>
  );
}
