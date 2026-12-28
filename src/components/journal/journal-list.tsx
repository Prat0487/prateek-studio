"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bookmark, Heart, Search } from "lucide-react";
import { ARTICLES } from "@/lib/data";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { useApp } from "@/components/providers/app-provider";
import { cn, formatDate, formatNumber } from "@/lib/utils";

const ALL_TAGS = ["All", ...Array.from(new Set(ARTICLES.flatMap((a) => a.tags)))];

export function JournalList() {
  const {
    bookmarkedArticles,
    toggleBookmark,
    likedArticles,
    articleLikeCounts,
    toggleArticleLike,
  } = useApp();
  const [search, setSearch] = React.useState("");
  const [tag, setTag] = React.useState("All");
  const [savedOnly, setSavedOnly] = React.useState(false);

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      if (savedOnly && !bookmarkedArticles.includes(a.slug)) return false;
      if (tag !== "All" && !a.tags.includes(tag)) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [bookmarkedArticles, savedOnly, search, tag]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeader
        eyebrow="Engineering Journal"
        title="Notes on motion, tokens, WebGL & product craft"
        description="Search articles, filter by topic, endorse favorites, and bookmark posts to your persistent reading list."
      />

      {/* Search & filter controls */}
      <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-line bg-surface/70 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles or topics…"
            aria-label="Search journal articles"
            className="w-full rounded-full border border-line bg-background py-2 pr-4 pl-10 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={() => setSavedOnly((s) => !s)}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer",
            savedOnly
              ? "border-accent bg-accent/15 text-accent"
              : "border-line bg-background text-muted hover:text-foreground"
          )}
        >
          <Bookmark className={cn("h-3.5 w-3.5", savedOnly && "fill-current")} />
          <span>Saved ({bookmarkedArticles.length})</span>
        </button>
      </div>

      {/* Tag pills */}
      <div className="mt-5 flex flex-wrap gap-2">
        {ALL_TAGS.map((t) => {
          const active = tag === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTag(t)}
              className={cn(
                "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                active
                  ? "text-background"
                  : "border border-line bg-surface text-muted hover:text-foreground"
              )}
            >
              {active && (
                <motion.span
                  layoutId="journal-tag-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-foreground"
                />
              )}
              {t}
            </button>
          );
        })}
      </div>

      {/* Article grid */}
      {filtered.length === 0 ? (
        <div className="mt-14 rounded-3xl border border-dashed border-line-strong p-12 text-center">
          <p className="text-base font-medium text-foreground">No articles match your filter</p>
          <p className="mt-1 text-sm text-muted">
            Clear your search or toggle off the saved filter to browse everything.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setTag("All");
              setSavedOnly(false);
            }}
            className="mt-4 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background cursor-pointer"
          >
            Show All Articles
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filtered.map((article) => {
            const saved = bookmarkedArticles.includes(article.slug);
            const liked = likedArticles.includes(article.slug);
            return (
              <SpotlightCard key={article.slug} className="flex h-full flex-col justify-between p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-muted">
                      {formatDate(article.date)} · {article.readingTime}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleArticleLike(article.slug, article.title)}
                        aria-label={`Like ${article.title}`}
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[11px] cursor-pointer",
                          liked
                            ? "border-rose-500/40 bg-rose-500/10 text-rose-500"
                            : "border-line text-muted hover:text-foreground"
                        )}
                      >
                        <Heart className={cn("h-3 w-3", liked && "fill-current")} />
                        {articleLikeCounts[article.slug] ?? article.likes + (liked ? 1 : 0)}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(article.slug, article.title)}
                        aria-label={`Bookmark ${article.title}`}
                        className={cn(
                          "rounded-full border p-1.5 cursor-pointer",
                          saved
                            ? "border-accent/40 bg-accent/10 text-accent"
                            : "border-line text-muted hover:text-foreground"
                        )}
                      >
                        <Bookmark className={cn("h-3.5 w-3.5", saved && "fill-current")} />
                      </button>
                    </div>
                  </div>

                  <Link
                    href={`/journal/${article.slug}`}
                    className="block text-xl font-semibold leading-snug tracking-tight text-foreground hover:text-accent transition-colors"
                  >
                    {article.title}
                  </Link>
                  <p className="text-sm leading-relaxed text-muted">{article.excerpt}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {article.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-subtle px-2.5 py-0.5 font-mono text-[10px] text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-[11px] text-muted">
                    {formatNumber(article.views)} reads
                  </span>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
