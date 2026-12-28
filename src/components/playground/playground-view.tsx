"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Code2, Palette, Sparkles, Zap } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { ParticleStudio } from "@/components/playground/particle-studio";
import { SpringLab } from "@/components/playground/spring-lab";
import { ContrastLab } from "@/components/playground/contrast-lab";
import { RegexJsonLab } from "@/components/playground/regex-json-lab";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "particles", label: "3D Particle Studio", icon: Sparkles },
  { id: "spring", label: "Spring Physics Lab", icon: Zap },
  { id: "contrast", label: "WCAG Contrast Auditor", icon: Palette },
  { id: "devtools", label: "JSON & Regex Bench", icon: Code2 },
] as const;

type LabTab = (typeof TABS)[number]["id"];

export function PlaygroundView() {
  const [tab, setTab] = React.useState<LabTab>("particles");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeader
        eyebrow="Interactive Lab"
        title="Live engineering sandboxes & visual experiments"
        description="Every tool runs directly in your browser with zero setup—sculpt Three.js formations, tune spring physics, audit contrast tokens, and test regular expressions."
      />

      {/* Tab switcher */}
      <div className="mt-10 flex flex-wrap gap-2 rounded-2xl border border-line bg-surface/70 p-2 backdrop-blur-md">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition-colors cursor-pointer sm:text-sm",
                active ? "text-background" : "text-muted hover:text-foreground"
              )}
            >
              {active && (
                <motion.span
                  layoutId="lab-tab-indicator"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-foreground"
                />
              )}
              <Icon className="h-4 w-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active demo */}
      <div className="mt-8">
        {tab === "particles" && <ParticleStudio />}
        {tab === "spring" && <SpringLab />}
        {tab === "contrast" && <ContrastLab />}
        {tab === "devtools" && <RegexJsonLab />}
      </div>
    </div>
  );
}
