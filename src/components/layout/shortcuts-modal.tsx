"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Keyboard, X } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";

const SHORTCUTS = [
  { keys: ["Ctrl", "K"], description: "Open global command palette" },
  { keys: ["?"], description: "Toggle keyboard shortcuts guide" },
  { keys: ["T"], description: "Toggle light / dark appearance" },
  { keys: ["Esc"], description: "Close open drawers & dialogs" },
  { keys: ["G", "H"], description: "Jump to Overview home" },
  { keys: ["G", "W"], description: "Jump to Selected Work" },
  { keys: ["G", "P"], description: "Jump to Interactive Lab" },
  { keys: ["G", "J"], description: "Jump to Engineering Journal" },
  { keys: ["G", "D"], description: "Jump to Analytics Dashboard" },
  { keys: ["G", "A"], description: "Jump to About & Timeline" },
  { keys: ["G", "C"], description: "Jump to Contact form" },
];

export function ShortcutsModal() {
  const { shortcutsOpen, setShortcutsOpen } = useApp();

  return (
    <AnimatePresence>
      {shortcutsOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Keyboard shortcuts"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShortcutsOpen(false)}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.18 }}
            className="glass-panel relative z-10 w-full max-w-lg overflow-hidden rounded-3xl shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <div className="flex items-center gap-2.5">
                <Keyboard className="h-4 w-4 text-accent" />
                <h2 className="text-sm font-semibold text-foreground">Keyboard Shortcuts</h2>
              </div>
              <button
                type="button"
                onClick={() => setShortcutsOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted hover:text-foreground cursor-pointer"
                aria-label="Close shortcuts dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="divide-y divide-line px-6 py-2">
              {SHORTCUTS.map((s) => (
                <div key={s.description} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="text-foreground/85">{s.description}</span>
                  <div className="flex items-center gap-1">
                    {s.keys.map((k, idx) => (
                      <span key={k} className="flex items-center gap-1">
                        {idx > 0 && <span className="text-[10px] text-muted">then</span>}
                        <kbd className="rounded-md border border-line-strong bg-subtle px-2 py-0.5 font-mono text-[11px] font-medium text-foreground">
                          {k}
                        </kbd>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
