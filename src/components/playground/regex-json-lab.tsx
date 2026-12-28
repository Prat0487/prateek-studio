"use client";

import * as React from "react";
import { CheckCircle2, Minimize2, Sparkles, XCircle } from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";

const SAMPLE_JSON = `{
  "studio": "Aether",
  "features": ["WebGL", "CommandPalette", "Analytics"],
  "vitals": { "lcp": 0.8, "inp": 42, "cls": 0 },
  "productionReady": true
}`;

export function RegexJsonLab() {
  const [jsonInput, setJsonInput] = React.useState(SAMPLE_JSON);
  const [pattern, setPattern] = React.useState("\\b[A-Z][a-z]+(?:[A-Z][a-z]+)*\\b");
  const [flags, setFlags] = React.useState("g");
  const [sampleText, setSampleText] = React.useState(
    "Aether Studio ships CommandPalette, MotionConfig, SpotlightCard, and AnalyticsConsole with zero layout shift."
  );

  const jsonStatus = React.useMemo(() => {
    try {
      const parsed = JSON.parse(jsonInput);
      return { valid: true as const, formatted: JSON.stringify(parsed, null, 2), minified: JSON.stringify(parsed) };
    } catch (err) {
      return {
        valid: false as const,
        error: err instanceof Error ? err.message : "Invalid JSON",
      };
    }
  }, [jsonInput]);

  const regexStatus = React.useMemo(() => {
    if (!pattern) return { valid: true as const, matches: [] as string[] };
    try {
      const safeFlags = flags.includes("g") ? flags : `${flags}g`;
      const re = new RegExp(pattern, safeFlags);
      const matches = Array.from(sampleText.matchAll(re)).map((m) => m[0]).filter(Boolean);
      return { valid: true as const, matches };
    } catch (err) {
      return { valid: false as const, error: err instanceof Error ? err.message : "Invalid regex" };
    }
  }, [flags, pattern, sampleText]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* JSON Formatter */}
      <div className="space-y-4 rounded-3xl border border-line bg-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-foreground">JSON Validator & Formatter</h3>
            <p className="text-xs text-muted">Instant syntax validation, pretty-print & minify.</p>
          </div>
          {jsonStatus.valid ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-500">
              <CheckCircle2 className="h-3.5 w-3.5" /> Valid JSON
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 px-2.5 py-1 text-[11px] font-semibold text-rose-500">
              <XCircle className="h-3.5 w-3.5" /> Syntax Error
            </span>
          )}
        </div>

        <textarea
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          rows={9}
          spellCheck={false}
          className="w-full rounded-2xl border border-line bg-background p-4 font-mono text-xs text-foreground focus:border-accent focus:outline-none"
        />

        {!jsonStatus.valid && (
          <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 font-mono text-xs text-rose-500">
            {jsonStatus.error}
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={!jsonStatus.valid}
            onClick={() => jsonStatus.valid && setJsonInput(jsonStatus.formatted)}
            className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background disabled:opacity-40 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" /> Format
          </button>
          <button
            type="button"
            disabled={!jsonStatus.valid}
            onClick={() => jsonStatus.valid && setJsonInput(jsonStatus.minified)}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-xs font-medium text-foreground disabled:opacity-40 hover:border-accent cursor-pointer"
          >
            <Minimize2 className="h-3.5 w-3.5" /> Minify
          </button>
          <CopyButton value={jsonInput} label="Copy JSON" toastTitle="JSON copied" />
        </div>
      </div>

      {/* Regex Workbench */}
      <div className="space-y-4 rounded-3xl border border-line bg-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-foreground">Live Regex Tester</h3>
            <p className="text-xs text-muted">Inspect pattern matches immediately as you type.</p>
          </div>
          <span className="rounded-full border border-line bg-subtle px-2.5 py-1 font-mono text-[11px] text-accent">
            {regexStatus.valid ? `${regexStatus.matches.length} matches` : "Error"}
          </span>
        </div>

        <div className="flex gap-2">
          <input
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="Regular expression…"
            className="flex-1 rounded-xl border border-line bg-background px-3.5 py-2 font-mono text-xs text-foreground focus:border-accent focus:outline-none"
          />
          <input
            value={flags}
            onChange={(e) => setFlags(e.target.value.replace(/[^gimsuy]/g, ""))}
            placeholder="flags"
            aria-label="Regex flags"
            className="w-16 rounded-xl border border-line bg-background px-3 py-2 text-center font-mono text-xs text-foreground focus:border-accent focus:outline-none"
          />
        </div>

        <textarea
          value={sampleText}
          onChange={(e) => setSampleText(e.target.value)}
          rows={5}
          className="w-full rounded-2xl border border-line bg-background p-4 text-xs leading-relaxed text-foreground focus:border-accent focus:outline-none"
        />

        {!regexStatus.valid ? (
          <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 font-mono text-xs text-rose-500">
            {regexStatus.error}
          </p>
        ) : (
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
              Captured Tokens
            </p>
            <div className="flex flex-wrap gap-1.5">
              {regexStatus.matches.length === 0 ? (
                <span className="text-xs text-muted">No matches yet.</span>
              ) : (
                regexStatus.matches.map((match, idx) => (
                  <span
                    key={`${match}-${idx}`}
                    className="rounded-full border border-accent/40 bg-accent/15 px-2.5 py-1 font-mono text-[11px] font-medium text-accent"
                  >
                    {match}
                  </span>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
