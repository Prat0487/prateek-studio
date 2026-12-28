"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Heart,
  Info,
  Share2,
} from "lucide-react";
import type { Article } from "@/lib/data";
import { useApp } from "@/components/providers/app-provider";
import { CopyButton } from "@/components/ui/copy-button";
import { cn, formatDate, slugify } from "@/lib/utils";

interface ArticleReaderProps {
  article: Article;
  related: Article[];
}

export function ArticleReader({ article, related }: ArticleReaderProps) {
  const {
    bookmarkedArticles,
    toggleBookmark,
    likedArticles,
    articleLikeCounts,
    toggleArticleLike,
    notify,
  } = useApp();

  const [progress, setProgress] = React.useState(0);
  const saved = bookmarkedArticles.includes(article.slug);
  const liked = likedArticles.includes(article.slug);

  const headings = React.useMemo(
    () =>
      article.blocks
        .filter((b) => b.type === "heading")
        .map((b) => ({ title: b.content, id: slugify(b.content) })),
    [article.blocks]
  );

  React.useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      notify("Article link copied", url, "success");
    } catch {
      notify("Share link", "Copy the URL from your browser address bar.", "info");
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <Link
        href="/journal"
        className="inline-flex items-center gap-2 text-xs font-medium text-muted hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Journal
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        {/* Main article body */}
        <article className="lg:col-span-8">
          <header className="space-y-5 border-b border-line pb-8">
            <div className="flex flex-wrap items-center gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-accent"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {article.title}
            </h1>
            <p className="text-base leading-relaxed text-muted sm:text-lg">{article.excerpt}</p>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="font-mono text-xs text-muted">
                {formatDate(article.date)} · {article.readingTime}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleArticleLike(article.slug, article.title)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium cursor-pointer",
                    liked
                      ? "border-rose-500/40 bg-rose-500/10 text-rose-500"
                      : "border-line bg-surface text-muted hover:text-foreground"
                  )}
                >
                  <Heart className={cn("h-3.5 w-3.5", liked && "fill-current")} />
                  {articleLikeCounts[article.slug] ?? article.likes + (liked ? 1 : 0)}
                </button>
                <button
                  type="button"
                  onClick={() => toggleBookmark(article.slug, article.title)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium cursor-pointer",
                    saved
                      ? "border-accent/40 bg-accent/10 text-accent"
                      : "border-line bg-surface text-muted hover:text-foreground"
                  )}
                >
                  <Bookmark className={cn("h-3.5 w-3.5", saved && "fill-current")} />
                  {saved ? "Saved" : "Save"}
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-muted hover:text-foreground cursor-pointer"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  Share
                </button>
              </div>
            </div>
          </header>

          {/* Rich formatted content blocks */}
          <div className="mt-8 space-y-6">
            {article.blocks.map((block, idx) => {
              if (block.type === "heading") {
                return (
                  <h2
                    key={idx}
                    id={slugify(block.content)}
                    className="scroll-mt-28 pt-4 text-2xl font-semibold tracking-tight text-foreground"
                  >
                    {block.content}
                  </h2>
                );
              }
              if (block.type === "paragraph") {
                return (
                  <p key={idx} className="text-base leading-8 text-foreground/85">
                    {block.content}
                  </p>
                );
              }
              if (block.type === "code") {
                return (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-line bg-[#0b0d14] text-slate-100"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                        {block.language ?? "code"}
                      </span>
                      <CopyButton
                        value={block.content}
                        label="Copy"
                        toastTitle="Snippet copied"
                        className="border-white/15 bg-white/5 text-slate-300 hover:text-white"
                      />
                    </div>
                    <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed">
                      <code>{block.content}</code>
                    </pre>
                  </div>
                );
              }
              if (block.type === "callout") {
                return (
                  <div
                    key={idx}
                    className="flex gap-3 rounded-2xl border border-accent/30 bg-accent/10 p-5"
                  >
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <p className="text-sm leading-relaxed text-foreground">{block.content}</p>
                  </div>
                );
              }
              if (block.type === "quote") {
                return (
                  <blockquote
                    key={idx}
                    className="border-l-2 border-accent pl-5 text-lg font-medium italic leading-relaxed text-foreground"
                  >
                    &ldquo;{block.content}&rdquo;
                  </blockquote>
                );
              }
              if (block.type === "checklist") {
                return (
                  <div key={idx} className="rounded-2xl border border-line bg-surface p-5">
                    <p className="text-sm font-semibold text-foreground">{block.content}</p>
                    <ul className="mt-3 space-y-2.5">
                      {block.items?.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }
              return null;
            })}
          </div>
        </article>

        {/* Sticky Sidebar TOC + progress */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono uppercase tracking-widest text-muted">Reading Progress</span>
                <span className="font-mono font-semibold text-accent">{Math.round(progress)}%</span>
              </div>
              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-subtle">
                <div
                  className="h-full rounded-full bg-accent transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {headings.length > 0 && (
                <div className="mt-5 border-t border-line pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    On this page
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          className="block text-xs text-muted transition-colors hover:text-accent"
                        >
                          {h.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {related.length > 0 && (
              <div className="rounded-2xl border border-line bg-surface p-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  Continue Reading
                </p>
                <div className="mt-3 space-y-3">
                  {related.map((post) => (
                    <Link
                      key={post.slug}
                      href={`/journal/${post.slug}`}
                      className="block rounded-xl border border-line bg-background/60 p-3.5 transition-colors hover:border-accent/50"
                    >
                      <p className="text-xs font-semibold leading-snug text-foreground">
                        {post.title}
                      </p>
                      <p className="mt-1 font-mono text-[10px] text-muted">{post.readingTime}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
