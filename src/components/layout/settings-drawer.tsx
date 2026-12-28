"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import {
  Check,
  Monitor,
  Moon,
  RotateCcw,
  Sun,
  Volume2,
  VolumeX,
  X,
  Zap,
  ZapOff,
} from "lucide-react";
import { ACCENT_OPTIONS, useApp } from "@/components/providers/app-provider";
import { cn } from "@/lib/utils";

export function SettingsDrawer() {
  const {
    settingsOpen,
    setSettingsOpen,
    accent,
    setAccent,
    reducedMotion,
    setReducedMotion,
    soundEnabled,
    setSoundEnabled,
    resetLocalData,
  } = useApp();
  const { theme, setTheme } = useTheme();

  return (
    <AnimatePresence>
      {settingsOpen && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Studio preferences"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSettingsOpen(false)}
            className="absolute inset-0 bg-black/45 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="glass-panel relative z-10 flex h-full w-full max-w-sm flex-col border-l border-line shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <div>
                <h2 className="text-sm font-semibold text-foreground">Studio Preferences</h2>
                <p className="text-xs text-muted">Customize appearance, motion & audio cues</p>
              </div>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors hover:text-foreground cursor-pointer"
                aria-label="Close preferences"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6">
              {/* Theme mode */}
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  Appearance
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "light", label: "Light", icon: Sun },
                    { id: "dark", label: "Dark", icon: Moon },
                    { id: "system", label: "System", icon: Monitor },
                  ].map((option) => {
                    const Icon = option.icon;
                    const active = theme === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setTheme(option.id)}
                        className={cn(
                          "flex flex-col items-center gap-1.5 rounded-2xl border px-3 py-3 text-xs font-medium transition-all cursor-pointer",
                          active
                            ? "border-accent bg-accent/15 text-accent"
                            : "border-line bg-subtle/40 text-muted hover:border-line-strong hover:text-foreground"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Accent palette */}
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  Accent Signature
                </p>
                <div className="space-y-2">
                  {ACCENT_OPTIONS.map((option) => {
                    const active = accent === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setAccent(option.id)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition-all cursor-pointer",
                          active
                            ? "border-accent/60 bg-accent/10 text-foreground"
                            : "border-line bg-subtle/30 text-muted hover:border-line-strong hover:text-foreground"
                        )}
                      >
                        <span className="flex items-center gap-3 text-sm font-medium">
                          <span
                            className="h-4 w-4 rounded-full shadow-sm"
                            style={{ backgroundColor: option.hex }}
                          />
                          {option.label}
                        </span>
                        {active && <Check className="h-4 w-4 text-accent" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Motion toggle */}
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  Interaction & Accessibility
                </p>

                <button
                  type="button"
                  onClick={() => setReducedMotion(!reducedMotion)}
                  className="flex w-full items-center justify-between rounded-2xl border border-line bg-subtle/30 p-3.5 text-left transition-colors hover:border-line-strong cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    {reducedMotion ? (
                      <ZapOff className="h-4 w-4 text-amber-500" />
                    ) : (
                      <Zap className="h-4 w-4 text-accent" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-foreground">Reduced Motion</p>
                      <p className="text-xs text-muted">
                        {reducedMotion ? "Ambient rotation paused" : "Full choreography enabled"}
                      </p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "flex h-5 w-9 items-center rounded-full p-0.5 transition-colors",
                      reducedMotion ? "bg-accent justify-end" : "bg-line-strong justify-start"
                    )}
                  >
                    <span className="h-4 w-4 rounded-full bg-white shadow" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className="flex w-full items-center justify-between rounded-2xl border border-line bg-subtle/30 p-3.5 text-left transition-colors hover:border-line-strong cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    {soundEnabled ? (
                      <Volume2 className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <VolumeX className="h-4 w-4 text-muted" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-foreground">Tactile Sound Cues</p>
                      <p className="text-xs text-muted">
                        {soundEnabled ? "Subtle Web Audio feedback on" : "Muted by default"}
                      </p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "flex h-5 w-9 items-center rounded-full p-0.5 transition-colors",
                      soundEnabled ? "bg-accent justify-end" : "bg-line-strong justify-start"
                    )}
                  >
                    <span className="h-4 w-4 rounded-full bg-white shadow" />
                  </span>
                </button>
              </div>
            </div>

            <div className="border-t border-line px-6 py-4">
              <button
                type="button"
                onClick={resetLocalData}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-medium text-muted transition-colors hover:border-rose-500/40 hover:text-rose-500 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset saved preferences & bookmarks
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
