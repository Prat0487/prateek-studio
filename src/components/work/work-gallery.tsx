"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Heart,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { SectionHeader } from "@/components/ui/section-header";
import { useApp } from "@/components/providers/app-provider";
import { cn, formatNumber } from "@/lib/utils";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Web Apps",
  "3D & Motion",
  "Systems",
  "AI Tools",
];

export function WorkGallery() {
  const { likedProjects, projectLikeCounts, toggleProjectLike } = useApp();
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState<"All" | ProjectCategory>("All");
  const [sort, setSort] = React.useState<"featured" | "views" | "likes">("featured");
  const [view, setView] = React.useState<"grid" | "list">("grid");

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.stack.some((t) => t.toLowerCase().includes(q)) ||
        p.client.toLowerCase().includes(q)
      );
    }).sort((a, b) => {
      if (sort === "views") return b.views - a.views;
      if (sort === "likes") {
        const aLikes = projectLikeCounts[a.slug] ?? a.likes + (likedProjects.includes(a.slug) ? 1 : 0);
        const bLikes = projectLikeCounts[b.slug] ?? b.likes + (likedProjects.includes(b.slug) ? 1 : 0);
        return bLikes - aLikes;
      }
      return Number(b.featured) - Number(a.featured) || b.views - a.views;
    });
  }, [category, likedProjects, projectLikeCounts, search, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeader
        eyebrow="Selected Work"
        title="Production systems, interfaces & creative labs"
        description="Search across stacks, filter by category, toggle grid or list views, and explore full architectural case studies."
      />

      {/* Filter & search toolbar */}
      <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-line bg-surface/70 p-4 backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by project, tech stack, or client…"
            aria-label="Search projects"
            className="w-full rounded-full border border-line bg-background/80 py-2 pr-4 pl-10 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background/70 px-3 py-1.5 text-xs text-muted">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as "featured" | "views" | "likes")}
              aria-label="Sort projects"
              className="bg-transparent text-xs font-medium text-foreground focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="views">Most Viewed</option>
              <option value="likes">Most Liked</option>
            </select>
          </div>

          <div className="inline-flex rounded-full border border-line bg-background/70 p-0.5">
            <button
              type="button"
              onClick={() => setView("grid")}
              aria-label="Grid view"
              className={cn(
                "rounded-full p-1.5 transition-colors cursor-pointer",
                view === "grid" ? "bg-foreground text-background" : "text-muted hover:text-foreground"
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              aria-label="List view"
              className={cn(
                "rounded-full p-1.5 transition-colors cursor-pointer",
                view === "list" ? "bg-foreground text-background" : "text-muted hover:text-foreground"
              )}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Category tabs */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "text-background"
                    : "border border-line bg-surface text-muted hover:text-foreground"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="work-category-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-foreground"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs text-muted">
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        </span>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="mt-16 rounded-3xl border border-dashed border-line-strong p-12 text-center">
          <p className="text-base font-medium text-foreground">No matching projects</p>
          <p className="mt-1 text-sm text-muted">
            Try clearing your search query or switching to another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
            className="mt-4 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : view === "grid" ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const liked = likedProjects.includes(project.slug);
              return (
                <motion.div
                  layout
                  key={project.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                >
                  <SpotlightCard className="flex h-full flex-col overflow-hidden">
                    <Link
                      href={`/work/${project.slug}`}
                      className="relative flex h-44 items-end p-5 overflow-hidden"
                      style={{
                        background: `radial-gradient(circle at 22% 20%, ${project.palette[0]}aa, transparent 60%), radial-gradient(circle at 80% 30%, ${project.palette[1]}99, transparent 58%), ${project.palette[2]}`,
                      }}
                    >
                      <div className="absolute inset-0 bg-architectural-grid opacity-30" />
                      <div className="relative z-10 flex w-full items-center justify-between">
                        <span className="rounded-full bg-black/45 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md">
                          {project.category}
                        </span>
                        <span className="font-mono text-[10px] text-white/85">{project.year}</span>
                      </div>
                    </Link>

                    <div className="flex flex-1 flex-col justify-between gap-5 p-5">
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/work/${project.slug}`}
                            className="text-lg font-semibold tracking-tight text-foreground hover:text-accent transition-colors"
                          >
                            {project.title}
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleProjectLike(project.slug, project.title)}
                            aria-label={`Like ${project.title}`}
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[11px] transition-colors cursor-pointer",
                              liked
                                ? "border-rose-500/40 bg-rose-500/10 text-rose-500"
                                : "border-line text-muted hover:text-foreground"
                            )}
                          >
                            <Heart className={cn("h-3 w-3", liked && "fill-current")} />
                            {projectLikeCounts[project.slug] ?? project.likes + (liked ? 1 : 0)}
                          </button>
                        </div>
                        <p className="text-sm text-muted">{project.tagline}</p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.stack.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="rounded-full bg-subtle px-2 py-0.5 font-mono text-[10px] text-muted"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-line pt-3.5 text-xs">
                        <span className="font-mono text-muted">
                          {formatNumber(project.views)} views
                        </span>
                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1 font-semibold text-foreground hover:text-accent"
                        >
                          Open <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <div className="mt-8 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface">
          {filtered.map((project) => {
            const liked = likedProjects.includes(project.slug);
            return (
              <div
                key={project.slug}
                className="flex flex-col gap-4 p-5 transition-colors hover:bg-subtle/40 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className="h-14 w-20 shrink-0 rounded-xl border border-white/10"
                    style={{
                      background: `linear-gradient(135deg, ${project.palette[0]}, ${project.palette[1]})`,
                    }}
                  />
                  <div className="min-w-0">
                    <Link
                      href={`/work/${project.slug}`}
                      className="text-base font-semibold text-foreground hover:text-accent transition-colors"
                    >
                      {project.title}
                    </Link>
                    <p className="truncate text-sm text-muted">{project.tagline}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                      {project.category} · {project.year} · {project.client}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="font-mono text-xs text-muted">
                    {formatNumber(project.views)} views
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleProjectLike(project.slug, project.title)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-xs cursor-pointer",
                      liked
                        ? "border-rose-500/40 bg-rose-500/10 text-rose-500"
                        : "border-line text-muted hover:text-foreground"
                    )}
                  >
                    <Heart className={cn("h-3 w-3", liked && "fill-current")} />
                    {projectLikeCounts[project.slug] ?? project.likes + (liked ? 1 : 0)}
                  </button>
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-line bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground hover:border-accent hover:text-accent"
                  >
                    View <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
