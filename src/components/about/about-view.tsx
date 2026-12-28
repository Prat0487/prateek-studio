"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Code2,
  Compass,
  Gauge,
  Printer,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG, SKILL_GROUPS, TIMELINE } from "@/lib/data";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { MagneticButton } from "@/components/ui/magnetic-button";

const PRINCIPLES = [
  {
    icon: Gauge,
    title: "Speed Is Design",
    text: "Sub-second loads, tight GPU budgets, and instant feedback shape user trust before a single sentence is read.",
  },
  {
    icon: ShieldCheck,
    title: "Accessible by Default",
    text: "Keyboard navigation, high contrast palettes, semantic landmarks, and reduced-motion modes are baseline craft.",
  },
  {
    icon: Code2,
    title: "Systems Over One-Offs",
    text: "Composable tokens, strict TypeScript schemas, and reusable primitives keep large products calm and maintainable.",
  },
  {
    icon: Compass,
    title: "Purposeful Motion",
    text: "Animation clarifies spatial relationships and confirms user actions—never ornament for ornament's sake.",
  },
];

export function AboutView() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeader
        eyebrow="About Studio"
        title="Where systems architecture meets kinetic design craft"
        description="Building resilient, tactile web experiences that feel responsive on every device and stand up to real production traffic."
        action={
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            Print Summary
          </button>
        }
      />

      {/* Intro card */}
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-line bg-surface p-7 sm:p-8 lg:col-span-8 space-y-4">
          <p className="text-base leading-relaxed text-foreground">
            {SITE_CONFIG.name} explores the intersection of frontend architecture, interactive 3D
            graphics, and human-centered tooling. Every interface is treated as a living instrument
            — quick to respond, clear to navigate, and honest under real-world constraints.
          </p>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            Across observability consoles, multi-brand design systems, creative coding toolkits, and
            full-stack product launches, the focus remains the same: eliminate visual noise, keep
            interactions fluid at 60fps, and ship mature engineering standards behind the scenes.
          </p>
          <div className="flex flex-wrap gap-3 pt-2 no-print">
            <MagneticButton href="/work" variant="primary" size="sm">
              <span>Explore Case Studies</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </MagneticButton>
            <MagneticButton href="/contact" variant="secondary" size="sm">
              <span>Get in Touch</span>
            </MagneticButton>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-line bg-surface p-7 lg:col-span-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-accent">
            <Award className="h-4 w-4" />
            Studio Snapshot
          </div>
          <div className="space-y-4">
            {[
              { k: "Focus", v: "Design Engineering & Full-Stack Web" },
              { k: "Base", v: SITE_CONFIG.location },
              { k: "Experience", v: "7+ years shipping production apps" },
              { k: "Availability", v: SITE_CONFIG.availability },
            ].map((row) => (
              <div key={row.k} className="border-t border-line pt-3 first:border-t-0 first:pt-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{row.k}</p>
                <p className="mt-0.5 text-sm font-medium text-foreground">{row.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Principles */}
      <div className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">Core Principles</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p) => {
            const Icon = p.icon;
            return (
              <SpotlightCard key={p.title} className="p-5">
                <Icon className="h-5 w-5 text-accent" />
                <h3 className="mt-3 text-base font-semibold text-foreground">{p.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{p.text}</p>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* Skill matrices */}
      <div className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">Capabilities Matrix</h2>
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.name} className="rounded-3xl border border-line bg-surface p-6">
              <h3 className="text-base font-semibold text-foreground">{group.name}</h3>
              <p className="mt-1 text-xs text-muted">{group.description}</p>
              <div className="mt-5 space-y-4">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-foreground">{skill.name}</span>
                      <span className="font-mono text-muted">{skill.level}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-subtle">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="h-full rounded-full bg-accent"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Career Timeline */}
      <div className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">Experience Timeline</h2>
        <div className="mt-6 space-y-4 border-l border-line pl-6">
          {TIMELINE.map((item, idx) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="relative rounded-2xl border border-line bg-surface p-5"
            >
              <span className="absolute top-6 -left-[31px] h-3 w-3 rounded-full border-2 border-background bg-accent" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                  <p className="text-xs font-medium text-accent">{item.org}</p>
                </div>
                <span className="rounded-full border border-line bg-subtle px-2.5 py-0.5 font-mono text-[11px] text-muted">
                  {item.year}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.summary}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-subtle px-2.5 py-0.5 font-mono text-[10px] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
