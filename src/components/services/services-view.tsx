"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calculator,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CONSULTING_GUARANTEES,
  FAQS,
  SERVICE_PACKAGES,
  SITE_CONFIG,
} from "@/lib/data";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { cn } from "@/lib/utils";

type Track = "fullstack" | "cloud" | "mlops";
type Scope = "audit" | "sprint" | "platform";
type Pace = "standard" | "accelerated";

const TRACK_LABELS: Record<Track, { label: string; intent: string; mult: number; extras: string[] }> = {
  fullstack: {
    label: "Full-Stack Web & Dashboards",
    intent: "Project Inquiry",
    mult: 1.0,
    extras: ["Next.js App Router + API routes", "Design tokens & responsive motion", "Analytics & auth workflows"],
  },
  cloud: {
    label: "Cloud, DevOps & IaC",
    intent: "Cloud & DevOps Advisory",
    mult: 1.1,
    extras: ["Terraform / CDK infrastructure", "Kubernetes & Helm hardening", "GitHub Actions CI/CD & Trivy scans"],
  },
  mlops: {
    label: "AI, MLOps & Automation",
    intent: "AI / MLOps Architecture",
    mult: 1.2,
    extras: ["MLflow / DVC experiment tracking", "BentoML / LLM serving pipeline", "Eval dashboards & guardrails"],
  },
};

const SCOPE_BASE: Record<Scope, { label: string; min: number; max: number; weeks: string }> = {
  audit: { label: "Audit & Roadmap", min: 2500, max: 4500, weeks: "1 – 2 weeks" },
  sprint: { label: "MVP / Build Sprint", min: 6500, max: 14000, weeks: "3 – 6 weeks" },
  platform: { label: "Full Production Platform", min: 18000, max: 42000, weeks: "8 – 12 weeks" },
};

function mapBudgetBracket(amount: number): string {
  if (amount < 10000) return "Under $10k";
  if (amount < 25000) return "$10k – $25k";
  if (amount < 60000) return "$25k – $60k";
  return "$60k+";
}

export function ServicesView() {
  const [track, setTrack] = React.useState<Track>("fullstack");
  const [scope, setScope] = React.useState<Scope>("sprint");
  const [pace, setPace] = React.useState<Pace>("standard");
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  const estimate = React.useMemo(() => {
    const base = SCOPE_BASE[scope];
    const t = TRACK_LABELS[track];
    const paceMult = pace === "accelerated" ? 1.25 : 1.0;
    const min = Math.round((base.min * t.mult * paceMult) / 500) * 500;
    const max = Math.round((base.max * t.mult * paceMult) / 500) * 500;
    const mid = (min + max) / 2;
    const weeks =
      pace === "accelerated"
        ? scope === "audit"
          ? "5 – 7 days"
          : scope === "sprint"
            ? "2 – 4 weeks"
            : "5 – 8 weeks"
        : base.weeks;
    return {
      min,
      max,
      weeks,
      budgetBracket: mapBudgetBracket(mid),
      intent: t.intent,
      label: `${t.label} — ${base.label} (${pace === "accelerated" ? "Accelerated" : "Standard"})`,
      extras: t.extras,
    };
  }, [pace, scope, track]);

  const estimateHref = `/contact?intent=${encodeURIComponent(estimate.intent)}&budget=${encodeURIComponent(
    estimate.budgetBracket
  )}&service=${encodeURIComponent(estimate.label)}&timeline=${encodeURIComponent(estimate.weeks)}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeader
        eyebrow="Consulting & Freelancing"
        title="Transparent packages built for measurable outcomes"
        description="Fixed-fee audits, focused build sprints, or embedded principal engineering—shipped directly with clear weekly milestones and 100% IP ownership."
        action={
          <MagneticButton href={SITE_CONFIG.bookingUrl} external variant="primary" size="sm">
            <Calendar className="h-3.5 w-3.5" />
            <span>Book 20-Min Call</span>
          </MagneticButton>
        }
      />

      {/* Pricing Cards */}
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {SERVICE_PACKAGES.map((pkg) => {
          const href = `/contact?intent=${encodeURIComponent(pkg.intent)}&budget=${encodeURIComponent(
            pkg.budget
          )}&service=${encodeURIComponent(pkg.name)}&timeline=${encodeURIComponent(pkg.timeline)}`;
          return (
            <SpotlightCard
              key={pkg.id}
              className={cn(
                "flex h-full flex-col justify-between p-7",
                pkg.featured && "border-accent/60 shadow-[0_0_40px_var(--accent-soft)]"
              )}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    {pkg.timeline}
                  </span>
                  {pkg.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                      <Sparkles className="h-3 w-3" /> Most Popular
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-foreground">{pkg.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{pkg.tagline}</p>
                </div>

                <div className="border-y border-line py-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-3xl font-semibold tracking-tight text-foreground">
                      {pkg.startingPrice}
                    </span>
                    <span className="text-xs text-muted">{pkg.cadence}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted">
                    <span className="font-medium text-foreground">Best for:</span> {pkg.idealFor}
                  </p>
                </div>

                <ul className="space-y-2.5">
                  {pkg.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-sm text-foreground/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  href={href}
                  className={cn(
                    "inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all",
                    pkg.featured
                      ? "bg-foreground text-background hover:opacity-90"
                      : "border border-line-strong bg-background text-foreground hover:border-accent hover:text-accent"
                  )}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      {/* Interactive Scope & Investment Estimator */}
      <section className="mt-16 rounded-[2rem] border border-line bg-surface p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              <Calculator className="h-3.5 w-3.5" />
              Interactive Estimator
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Estimate your engagement scope in 10 seconds
            </h2>
          </div>
          <span className="rounded-full border border-line bg-subtle px-3 py-1 font-mono text-[11px] text-muted">
            Ballpark USD guidance
          </span>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                1. Primary Track
              </p>
              <div className="grid gap-2 sm:grid-cols-3">
                {(Object.keys(TRACK_LABELS) as Track[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTrack(key)}
                    className={cn(
                      "rounded-2xl border px-3.5 py-3 text-left text-xs font-medium transition-colors cursor-pointer",
                      track === key
                        ? "border-accent bg-accent/15 text-accent"
                        : "border-line bg-background text-muted hover:text-foreground"
                    )}
                  >
                    {TRACK_LABELS[key].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                2. Engagement Depth
              </p>
              <div className="grid gap-2 sm:grid-cols-3">
                {(Object.keys(SCOPE_BASE) as Scope[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setScope(key)}
                    className={cn(
                      "rounded-2xl border px-3.5 py-3 text-left text-xs font-medium transition-colors cursor-pointer",
                      scope === key
                        ? "border-foreground bg-foreground text-background"
                        : "border-line bg-background text-muted hover:text-foreground"
                    )}
                  >
                    {SCOPE_BASE[key].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                3. Delivery Pace
              </p>
              <div className="grid grid-cols-2 gap-2 max-w-sm">
                {(["standard", "accelerated"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPace(p)}
                    className={cn(
                      "rounded-2xl border px-3.5 py-2.5 text-xs font-medium capitalize transition-colors cursor-pointer",
                      pace === p
                        ? "border-accent bg-accent/15 text-accent"
                        : "border-line bg-background text-muted hover:text-foreground"
                    )}
                  >
                    {p === "accelerated" ? "Accelerated (+25%)" : "Standard"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live estimate output */}
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-line bg-background/80 p-6 lg:col-span-5">
            <div className="space-y-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  Estimated Investment
                </p>
                <p className="mt-1 font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  ${estimate.min.toLocaleString()} – ${estimate.max.toLocaleString()}
                </p>
                <p className="mt-1 text-xs text-accent font-mono">
                  Est. timeline: {estimate.weeks}
                </p>
              </div>

              <div className="border-t border-line pt-4 space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  Included Focus Areas
                </p>
                {estimate.extras.map((ex) => (
                  <div key={ex} className="flex items-center gap-2 text-xs text-foreground/85">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>{ex}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href={estimateHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background hover:opacity-90"
            >
              <span>Lock Estimate &amp; Inquire</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="mt-16">
        <div className="flex items-center gap-2 text-xs font-semibold text-accent">
          <ShieldCheck className="h-4 w-4" />
          Working Standards
        </div>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
          Built to de-risk every engagement
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONSULTING_GUARANTEES.map((g) => (
            <div key={g.title} className="rounded-2xl border border-line bg-surface p-5">
              <h3 className="text-sm font-semibold text-foreground">{g.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">{g.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-16 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">FAQ</p>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Common consulting questions
          </h2>
          <p className="text-sm text-muted">
            Still weighing scope or timing? Send a quick brief and get a candid technical take
            within 24 hours.
          </p>
        </div>
        <div className="rounded-3xl border border-line bg-surface p-6 lg:col-span-8 divide-y divide-line">
          {FAQS.map((faq, idx) => {
            const open = openFaq === idx;
            return (
              <div key={faq.q} className="py-3.5 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="flex w-full items-center justify-between gap-3 text-left text-sm font-medium text-foreground cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-muted transition-transform",
                      open && "rotate-180 text-accent"
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pt-2 text-xs leading-relaxed text-muted"
                    >
                      {faq.a}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
