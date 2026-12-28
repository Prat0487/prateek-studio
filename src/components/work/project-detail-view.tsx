"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Heart,
} from "lucide-react";
import type { Project } from "@/lib/data";
import { useApp } from "@/components/providers/app-provider";
import { cn, formatNumber } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/magnetic-button";

interface ProjectDetailViewProps {
  project: Project;
  prevProject: Project;
  nextProject: Project;
}

export function ProjectDetailView({
  project,
  prevProject,
  nextProject,
}: ProjectDetailViewProps) {
  const { likedProjects, projectLikeCounts, toggleProjectLike } = useApp();
  const [activeTab, setActiveTab] = React.useState<"challenge" | "solution" | "outcome">(
    "challenge"
  );
  const liked = likedProjects.includes(project.slug);

  const tabContent = {
    challenge: {
      title: "The Core Challenge",
      body: project.challenge,
    },
    solution: {
      title: "Architecture & Engineering Approach",
      body: project.solution,
    },
    outcome: {
      title: "Measured Impact & Outcome",
      body: project.outcome,
    },
  }[activeTab];

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <Link
        href="/work"
        className="inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Selected Work
      </Link>

      {/* Hero header */}
      <div className="mt-6 space-y-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent">
            {project.category}
          </span>
          <span className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-muted">
            {project.status} · {project.year}
          </span>
          <span className="font-mono text-[11px] text-muted">
            {formatNumber(project.views)} views
          </span>
        </div>

        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {project.title}
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-muted">{project.description}</p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <MagneticButton href={project.liveUrl} external variant="primary" size="sm">
            <span>Live Demo</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </MagneticButton>
          <MagneticButton href={project.repoUrl} external variant="secondary" size="sm">
            <span>Source Code</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>
          <button
            type="button"
            onClick={() => toggleProjectLike(project.slug, project.title)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer",
              liked
                ? "border-rose-500/40 bg-rose-500/10 text-rose-500"
                : "border-line bg-surface text-muted hover:text-foreground"
            )}
          >
            <Heart className={cn("h-3.5 w-3.5", liked && "fill-current")} />
            <span>{projectLikeCounts[project.slug] ?? project.likes + (liked ? 1 : 0)} Appreciations</span>
          </button>
        </div>
      </div>

      {/* Visual stage */}
      <div
        className="relative mt-10 flex h-64 items-end overflow-hidden rounded-[2rem] border border-line p-8 sm:h-80"
        style={{
          background: `radial-gradient(circle at 20% 20%, ${project.palette[0]}cc, transparent 60%), radial-gradient(circle at 80% 25%, ${project.palette[1]}aa, transparent 60%), ${project.palette[2]}`,
        }}
      >
        <div className="absolute inset-0 bg-architectural-grid opacity-30" />
        <div className="relative z-10 grid w-full gap-4 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-white/15 bg-black/35 p-4 text-white backdrop-blur-md"
            >
              <p className="font-mono text-2xl font-semibold sm:text-3xl">{metric.value}</p>
              <p className="mt-1 text-xs text-white/75">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Metadata strip */}
      <div className="mt-8 grid grid-cols-2 gap-6 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Client</p>
          <p className="mt-1 text-sm font-medium text-foreground">{project.client}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Role</p>
          <p className="mt-1 text-sm font-medium text-foreground">{project.role}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Year</p>
          <p className="mt-1 text-sm font-medium text-foreground">{project.year}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Category</p>
          <p className="mt-1 text-sm font-medium text-foreground">{project.category}</p>
        </div>
      </div>

      {/* Interactive Narrative Tabs */}
      <div className="mt-12 rounded-3xl border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-wrap gap-2 border-b border-line pb-4">
          {(["challenge", "solution", "outcome"] as const).map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-xs font-medium capitalize transition-colors cursor-pointer",
                  active ? "text-background" : "text-muted hover:text-foreground"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="case-study-tab"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-foreground"
                  />
                )}
                {tab}
              </button>
            );
          })}
        </div>
        <div className="mt-6 space-y-3">
          <h2 className="text-xl font-semibold text-foreground">{tabContent.title}</h2>
          <p className="text-sm leading-relaxed text-muted sm:text-base">{tabContent.body}</p>
        </div>
      </div>

      {/* Highlights & Stack */}
      <div className="mt-8 grid gap-6 md:grid-cols-12">
        <div className="rounded-3xl border border-line bg-surface p-6 md:col-span-7">
          <h3 className="text-base font-semibold text-foreground">Key Engineering Highlights</h3>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-line bg-surface p-6 md:col-span-5">
          <h3 className="text-base font-semibold text-foreground">Technology Stack</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-line bg-subtle px-3 py-1 font-mono text-xs text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Consulting CTA */}
      <div className="mt-12 rounded-3xl border border-accent/40 bg-accent/10 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
        <div className="space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            Need a similar outcome?
          </p>
          <h3 className="text-xl font-semibold text-foreground">
            Let&apos;s scope a build or audit tailored to your stack
          </h3>
          <p className="text-sm text-muted">
            Fixed-fee audits start at $2,500 · Flagship sprints start at $6,500.
          </p>
        </div>
        <div className="mt-5 flex shrink-0 flex-wrap gap-2.5 sm:mt-0">
          <Link
            href={`/contact?intent=${encodeURIComponent("Project Inquiry")}&ref=${encodeURIComponent(project.title)}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold text-background hover:opacity-90"
          >
            Book Similar Engagement
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center rounded-full border border-line-strong bg-surface px-4 py-2.5 text-xs font-medium text-foreground hover:border-accent"
          >
            View Pricing
          </Link>
        </div>
      </div>

      {/* Prev / Next Navigation */}
      <div className="mt-14 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
        <Link
          href={`/work/${prevProject.slug}`}
          className="group rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/50"
        >
          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted">
            <ArrowLeft className="h-3 w-3" /> Previous Project
          </span>
          <p className="mt-2 text-base font-semibold text-foreground group-hover:text-accent">
            {prevProject.title}
          </p>
        </Link>
        <Link
          href={`/work/${nextProject.slug}`}
          className="group rounded-2xl border border-line bg-surface p-5 text-right transition-colors hover:border-accent/50"
        >
          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted">
            Next Project <ArrowRight className="h-3 w-3" />
          </span>
          <p className="mt-2 text-base font-semibold text-foreground group-hover:text-accent">
            {nextProject.title}
          </p>
        </Link>
      </div>
    </article>
  );
}
