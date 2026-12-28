"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Command,
  Cpu,
  FlaskConical,
  Heart,
  Layers,
  Palette,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import {
  ARTICLES,
  PROCESS_STEPS,
  PROJECTS,
  SERVICE_PACKAGES,
  SITE_CONFIG,
  TESTIMONIALS,
  type Project,
} from "@/lib/data";
import { HeroScene } from "@/components/three/hero-scene";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { SectionHeader } from "@/components/ui/section-header";
import { CopyButton } from "@/components/ui/copy-button";
import { ACCENT_OPTIONS, useApp } from "@/components/providers/app-provider";
import { cn, formatDate, formatNumber } from "@/lib/utils";

const BENTO_FEATURES = [
  {
    icon: Sparkles,
    title: "Real-Time 3D & Motion",
    description:
      "Cursor-reactive Three.js geometry paired with GPU-composited Framer Motion springs and automatic reduced-motion fallbacks.",
    metric: "60 FPS",
    href: "/playground",
    cta: "Launch 3D Lab",
  },
  {
    icon: Command,
    title: "Keyboard-First Launcher",
    description:
      "Hit Ctrl+K anywhere to search projects, articles, routes, switch themes, change accents, or copy contact details.",
    metric: "Ctrl + K",
    action: "command" as const,
    cta: "Open Palette",
  },
  {
    icon: Palette,
    title: "Runtime Design Tokens",
    description:
      "Switch seamlessly between light/dark appearances and 5 curated accent palettes mapped directly into Tailwind v4 tokens.",
    metric: "5 Palettes",
    action: "accent" as const,
    cta: "Preview Themes",
  },
  {
    icon: Activity,
    title: "Live Telemetry Console",
    description:
      "Inspect interactive Recharts analytics, Core Web Vitals, real-time activity logs, and submitted contact inquiries.",
    metric: "99 Score",
    href: "/dashboard",
    cta: "Open Dashboard",
  },
  {
    icon: ShieldCheck,
    title: "Production Foundations",
    description:
      "Validated Zod API routes, dynamic OpenGraph & sitemap generation, semantic landmarks, error boundaries, and loading shells.",
    metric: "WCAG AA",
    href: "/about",
    cta: "Read Standards",
  },
  {
    icon: FlaskConical,
    title: "Runnable Mini-Tools",
    description:
      "Experiment directly inside the browser with a particle shader studio, spring physics tester, contrast checker, and regex workbench.",
    metric: "4 Live Demos",
    href: "/playground",
    cta: "Try Demos",
  },
];

const HERO_STATS = [
  { value: "42+", label: "Shipped products & systems" },
  { value: "99", label: "Avg. Lighthouse performance" },
  { value: "6", label: "Interactive routes & APIs" },
];

export function HomeView() {
  const {
    accent,
    setAccent,
    setCommandOpen,
    setSettingsOpen,
    likedProjects,
    projectLikeCounts,
    toggleProjectLike,
    bookmarkedArticles,
    toggleBookmark,
  } = useApp();

  const [activeCategory, setActiveCategory] = React.useState<string>("All");
  const [previewProject, setPreviewProject] = React.useState<Project | null>(null);
  const [testimonialIdx, setTestimonialIdx] = React.useState(0);

  const featuredProjects = React.useMemo(() => {
    const base = PROJECTS.filter((p) => p.featured);
    if (activeCategory === "All") return base;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  const currentTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <div className="relative overflow-x-clip">
      {/* HERO SECTION */}
      <section className="relative bg-architectural-grid border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 45% at 72% 35%, var(--accent-soft), transparent 72%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pt-12 pb-20 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:pt-16 lg:pb-24">
          {/* Left hero copy */}
          <div className="space-y-7 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 text-xs backdrop-blur-md"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <span className="font-medium text-foreground">{SITE_CONFIG.availability}</span>
              <span className="hidden text-muted sm:inline">·</span>
              <span className="hidden font-mono text-[11px] text-accent sm:inline">
                Interactive Edition
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="text-4xl font-semibold tracking-tight leading-[1.06] sm:text-5xl lg:text-6xl"
            >
              Principal consulting that{" "}
              <span className="text-accent-gradient">ships faster, scales</span>, and delivers ROI.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              Independent Full-Stack, Cloud/DevOps &amp; AI/MLOps partner for startups and product
              teams. Explore production case studies, transparent engagement pricing, and runnable
              engineering demos.
            </motion.p>

            {/* Primary CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="flex flex-wrap items-center gap-3"
            >
              <MagneticButton href="/contact" variant="primary" size="lg">
                <span>Book a Discovery Call</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href="/services" variant="secondary" size="lg">
                <span>Services &amp; Pricing</span>
                <ArrowUpRight className="h-4 w-4 text-accent" />
              </MagneticButton>
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-3 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-foreground cursor-pointer"
              >
                <Terminal className="h-3.5 w-3.5" />
                <span>Command</span>
                <kbd className="rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px]">
                  Ctrl+K
                </kbd>
              </button>
            </motion.div>

            {/* Live Accent Switcher strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Live Accent:
              </span>
              <div className="flex items-center gap-1.5">
                {ACCENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAccent(opt.id)}
                    aria-label={`Switch accent to ${opt.label}`}
                    title={opt.label}
                    className={cn(
                      "h-6 w-6 rounded-full border-2 transition-transform hover:scale-110 cursor-pointer",
                      accent === opt.id ? "border-foreground scale-110" : "border-transparent"
                    )}
                    style={{ backgroundColor: opt.hex }}
                  />
                ))}
              </div>
            </motion.div>

            {/* Metrics row */}
            <div className="grid grid-cols-3 gap-4 border-t border-line pt-6">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right interactive 3D hero stage */}
          <div className="relative h-[380px] sm:h-[460px] lg:col-span-6 lg:h-[540px]">
            <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-line bg-surface/35 shadow-[0_24px_80px_rgba(0,0,0,0.16)] backdrop-blur-sm dark:shadow-[0_24px_80px_rgba(0,0,0,0.5)]">
              <HeroScene className="h-full w-full" />

              {/* Subtle floating telemetry badges */}
              <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                WebGL Orbital Core
              </div>

              <div className="pointer-events-none absolute right-4 bottom-4 hidden rounded-2xl border border-line bg-surface/85 px-4 py-2.5 backdrop-blur-md sm:block">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Interactive Canvas
                </p>
                <p className="mt-0.5 text-xs font-medium text-foreground">
                  Move cursor to steer · Shifts with accent
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK MARQUEE */}
      <section aria-label="Core technologies" className="border-b border-line bg-surface/40 py-5 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-8 text-xs font-mono uppercase tracking-[0.2em] text-muted">
          {[
            "Next.js 16",
            "React 19",
            "TypeScript 5",
            "Three.js / WebGL",
            "Framer Motion",
            "Tailwind CSS v4",
            "Recharts Analytics",
            "Zod Validation",
            "Design Tokens",
            "WCAG AA/AAA",
            "Next.js 16",
            "React 19",
            "TypeScript 5",
            "Three.js / WebGL",
            "Framer Motion",
            "Tailwind CSS v4",
            "Recharts Analytics",
            "Zod Validation",
            "Design Tokens",
            "WCAG AA/AAA",
          ].map((tech, idx) => (
            <span key={`${tech}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span className="hover:text-foreground transition-colors">{tech}</span>
              <span className="h-1 w-1 rounded-full bg-accent/60" />
            </span>
          ))}
        </div>
      </section>

      {/* BENTO CAPABILITIES GRID */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeader
          eyebrow="Mature Architecture"
          title="Everything a flagship modern web platform needs"
          description="Built from the ground up with real state persistence, accessible primitives, keyboard ergonomics, backend validation, and live visual feedback."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {BENTO_FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <SpotlightCard className="h-full p-6">
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-subtle text-accent">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="rounded-full border border-line bg-background/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                          {item.metric}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {item.href ? (
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-transform hover:translate-x-0.5"
                      >
                        {item.cta}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          item.action === "command" ? setCommandOpen(true) : setSettingsOpen(true)
                        }
                        className="inline-flex items-center gap-1.5 text-left text-xs font-semibold text-accent transition-transform hover:translate-x-0.5 cursor-pointer"
                      >
                        {item.cta}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FEATURED WORK SHOWCASE */}
      <section className="border-y border-line bg-surface/40 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Selected Work"
            title="Case studies engineered for clarity & speed"
            description="Filter by discipline, like projects with live persistence, open an instant preview, or dive into full technical breakdowns."
            action={
              <MagneticButton href="/work" variant="secondary" size="sm">
                <span>View All Projects</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            }
          />

          {/* Interactive category filter pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {["All", "Web Apps", "3D & Motion", "Systems", "AI Tools"].map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                    active
                      ? "text-background"
                      : "border border-line bg-surface text-muted hover:text-foreground"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="home-work-filter"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-foreground"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {featuredProjects.map((project) => {
                const isLiked = likedProjects.includes(project.slug);
                return (
                  <motion.div
                    layout
                    key={project.slug}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                  >
                    <SpotlightCard className="flex h-full flex-col overflow-hidden">
                      {/* Expressive gradient preview canvas */}
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        className="group/preview relative flex h-52 w-full items-end overflow-hidden p-5 text-left cursor-pointer"
                        style={{
                          background: `radial-gradient(circle at 20% 20%, ${project.palette[0]}aa, transparent 58%), radial-gradient(circle at 82% 30%, ${project.palette[1]}99, transparent 55%), ${project.palette[2]}`,
                        }}
                      >
                        <div className="absolute inset-0 bg-architectural-grid opacity-30" />
                        <div className="relative z-10 flex w-full items-end justify-between gap-3">
                          <div>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/90 backdrop-blur-md">
                              {project.category} · {project.year}
                            </span>
                            <p className="mt-2 font-mono text-xs text-white/80">
                              Click to quick-preview architecture →
                            </p>
                          </div>
                          <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md transition-transform group-hover/preview:scale-105">
                            {project.status}
                          </span>
                        </div>
                      </button>

                      {/* Card body */}
                      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                        <div className="space-y-2.5">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <Link
                                href={`/work/${project.slug}`}
                                className="text-xl font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
                              >
                                {project.title}
                              </Link>
                              <p className="mt-1 text-sm text-muted">{project.tagline}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleProjectLike(project.slug, project.title)}
                              aria-label={`Like ${project.title}`}
                              className={cn(
                                "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer",
                                isLiked
                                  ? "border-rose-500/40 bg-rose-500/10 text-rose-500"
                                  : "border-line bg-subtle/50 text-muted hover:text-foreground"
                              )}
                            >
                              <Heart className={cn("h-3.5 w-3.5", isLiked && "fill-current")} />
                              {projectLikeCounts[project.slug] ?? project.likes + (isLiked ? 1 : 0)}
                            </button>
                          </div>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {project.stack.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-full border border-line bg-subtle/60 px-2.5 py-0.5 font-mono text-[10px] text-muted"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-line pt-4">
                          <div className="flex gap-4 font-mono text-[11px] text-muted">
                            <span>{project.metrics[0].value}</span>
                            <span className="opacity-40">/</span>
                            <span>{formatNumber(project.views)} views</span>
                          </div>
                          <Link
                            href={`/work/${project.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-foreground transition-colors hover:text-accent"
                          >
                            Case Study
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* CONSULTING PACKAGES PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeader
          eyebrow="Ways to Work Together"
          title="Clear scopes, transparent starting prices"
          description="Choose a focused audit, an end-to-end build sprint, or ongoing principal advisory—direct execution from start to handoff."
          action={
            <MagneticButton href="/services" variant="secondary" size="sm">
              <span>Full Estimator &amp; FAQ</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          }
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {SERVICE_PACKAGES.map((pkg) => {
            const href = `/contact?intent=${encodeURIComponent(pkg.intent)}&budget=${encodeURIComponent(
              pkg.budget
            )}&service=${encodeURIComponent(pkg.name)}&timeline=${encodeURIComponent(pkg.timeline)}`;
            return (
              <SpotlightCard
                key={pkg.id}
                className={cn(
                  "flex h-full flex-col justify-between p-6",
                  pkg.featured && "border-accent/60"
                )}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                      {pkg.timeline}
                    </span>
                    {pkg.featured && (
                      <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-white">
                        Popular
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{pkg.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{pkg.tagline}</p>
                  </div>
                  <div className="flex items-baseline gap-2 border-t border-line pt-4">
                    <span className="font-mono text-2xl font-semibold text-foreground">
                      {pkg.startingPrice}
                    </span>
                    <span className="text-xs text-muted">{pkg.cadence}</span>
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between gap-3">
                  <Link
                    href={href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                  >
                    {pkg.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/services"
                    className="text-xs text-muted hover:text-foreground"
                  >
                    Details
                  </Link>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* ENGINEERING PROCESS */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <SectionHeader
          eyebrow="How It Comes Together"
          title="A disciplined 4-phase delivery rhythm"
          description="From early architecture notes to Core Web Vitals verification, every phase removes risk and compounds quality."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative rounded-2xl border border-line bg-surface p-6"
            >
              <span className="font-mono text-xs font-semibold text-accent">{item.step}</span>
              <h3 className="mt-3 text-base font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE LAB BANNER */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full opacity-40 blur-3xl"
            style={{ background: "radial-gradient(circle, var(--accent), transparent 70%)" }}
          />
          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                <Cpu className="h-3.5 w-3.5" />
                Live Playground
              </div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Don&apos;t just read about interactivity—tune it live.
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Jump into the Interactive Lab to sculpt Three.js particle formations, test Framer
                Motion spring physics, audit WCAG color contrast ratios, and validate regex patterns
                in real time.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <MagneticButton href="/playground" variant="primary">
                  <FlaskConical className="h-4 w-4" />
                  <span>Open Interactive Lab</span>
                </MagneticButton>
                <MagneticButton href="/dashboard" variant="secondary">
                  <Activity className="h-4 w-4" />
                  <span>Inspect Live Analytics</span>
                </MagneticButton>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              {[
                { label: "3D Particle Studio", tag: "Three.js", icon: Sparkles },
                { label: "Spring Physics Lab", tag: "Motion", icon: Zap },
                { label: "Contrast Auditor", tag: "WCAG AA", icon: Palette },
                { label: "JSON & Regex Bench", tag: "DevTool", icon: Layers },
              ].map((tool) => {
                const Icon = tool.icon;
                return (
                  <Link
                    key={tool.label}
                    href="/playground"
                    className="group rounded-2xl border border-line bg-background/70 p-4 transition-all hover:border-accent/50 hover:-translate-y-0.5"
                  >
                    <Icon className="h-5 w-5 text-accent" />
                    <p className="mt-3 text-sm font-semibold text-foreground">{tool.label}</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                      {tool.tag}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* LATEST JOURNAL */}
      <section className="border-t border-line bg-surface/40 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Journal & Notes"
            title="Engineering deep dives & patterns"
            description="Bookmark articles to build your local reading list and track saved posts directly in the dashboard."
            action={
              <MagneticButton href="/journal" variant="secondary" size="sm">
                <span>All Articles</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </MagneticButton>
            }
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {ARTICLES.slice(0, 3).map((article) => {
              const saved = bookmarkedArticles.includes(article.slug);
              return (
                <SpotlightCard key={article.slug} className="flex h-full flex-col justify-between p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-muted">
                        {formatDate(article.date)} · {article.readingTime}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(article.slug, article.title)}
                        aria-label={`Bookmark ${article.title}`}
                        className={cn(
                          "rounded-full p-1.5 transition-colors cursor-pointer",
                          saved ? "text-accent bg-accent/10" : "text-muted hover:text-foreground"
                        )}
                      >
                        <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
                      </button>
                    </div>
                    <Link
                      href={`/journal/${article.slug}`}
                      className="block text-lg font-semibold leading-snug text-foreground transition-colors hover:text-accent"
                    >
                      {article.title}
                    </Link>
                    <p className="text-sm leading-relaxed text-muted">{article.excerpt}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {article.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-subtle px-2.5 py-0.5 font-mono text-[10px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/journal/${article.slug}`}
                      className="text-xs font-semibold text-accent hover:underline"
                    >
                      Read →
                    </Link>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS & FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            Endorsements
          </p>
          <div className="relative mt-6 min-h-[170px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={currentTestimonial.author}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <p className="text-xl font-medium leading-relaxed tracking-tight text-foreground sm:text-2xl">
                  &ldquo;{currentTestimonial.quote}&rdquo;
                </p>
                <footer className="text-sm text-muted">
                  <span className="font-semibold text-foreground">
                    {currentTestimonial.author}
                  </span>{" "}
                  — {currentTestimonial.role}, {currentTestimonial.company}
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.author}
                type="button"
                aria-label={`View testimonial from ${t.author}`}
                onClick={() => setTestimonialIdx(idx)}
                className={cn(
                  "h-1.5 rounded-full transition-all cursor-pointer",
                  idx === testimonialIdx ? "w-8 bg-accent" : "w-2 bg-line-strong hover:bg-muted"
                )}
              />
            ))}
          </div>
        </div>

        {/* Final conversion banner */}
        <div className="mt-20 rounded-[2rem] border border-line bg-foreground px-6 py-14 text-center text-background sm:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">
            Let&apos;s Build Something Memorable
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to launch your next interactive product?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm opacity-80 sm:text-base">
            Send a project inquiry through the validated contact workflow, or copy the email below
            to start a conversation directly.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground transition-transform hover:scale-[1.02]"
            >
              <span>Start an Inquiry</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <CopyButton
              value={SITE_CONFIG.email}
              label={`Copy ${SITE_CONFIG.email}`}
              toastTitle="Email copied"
              className="border-background/25 bg-background/10 text-background hover:border-background/50 hover:text-background"
            />
          </div>
        </div>
      </section>

      {/* Quick Preview Modal */}
      <AnimatePresence>
        {previewProject && (
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`Quick preview for ${previewProject.title}`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewProject(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              className="glass-panel relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl shadow-2xl"
            >
              <div
                className="relative flex h-44 items-end justify-between p-6"
                style={{
                  background: `radial-gradient(circle at 20% 25%, ${previewProject.palette[0]}cc, transparent 60%), radial-gradient(circle at 80% 30%, ${previewProject.palette[1]}aa, transparent 60%), ${previewProject.palette[2]}`,
                }}
              >
                <button
                  type="button"
                  onClick={() => setPreviewProject(null)}
                  className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md hover:bg-black/60 cursor-pointer"
                  aria-label="Close preview"
                >
                  <X className="h-4 w-4" />
                </button>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/80">
                    {previewProject.category} · {previewProject.client}
                  </span>
                  <h3 className="mt-1 text-2xl font-semibold text-white">{previewProject.title}</h3>
                </div>
              </div>
              <div className="space-y-5 p-6">
                <p className="text-sm leading-relaxed text-muted">{previewProject.description}</p>
                <div className="grid grid-cols-3 gap-3">
                  {previewProject.metrics.map((m) => (
                    <div key={m.label} className="rounded-xl border border-line bg-subtle/50 p-3">
                      <p className="font-mono text-lg font-semibold text-foreground">{m.value}</p>
                      <p className="text-[11px] text-muted">{m.label}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setPreviewProject(null)}
                    className="rounded-full border border-line px-4 py-2 text-xs font-medium text-muted hover:text-foreground cursor-pointer"
                  >
                    Close
                  </button>
                  <Link
                    href={`/work/${previewProject.slug}`}
                    onClick={() => setPreviewProject(null)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-5 py-2 text-xs font-semibold text-background hover:opacity-90"
                  >
                    Read Full Case Study
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
