"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  Eye,
  Inbox,
  Lock,
  LogOut,
  Mail,
  MousePointerClick,
  Pause,
  Play,
  RefreshCw,
  ShieldCheck,
  Timer,
  Trash2,
  TrendingUp,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ANALYTICS_DATA, ARTICLES, WEB_VITALS } from "@/lib/data";
import {
  INQUIRY_STATUSES,
  type InquiryStatus,
  type NewsletterSubscriber,
  type PublicInquirySummary,
  type StoredInquiry,
} from "@/lib/validators";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { useApp } from "@/components/providers/app-provider";
import { cn, formatRelativeTime } from "@/lib/utils";

type TimeRange = "7D" | "30D" | "90D" | "1Y";

export function DashboardView() {
  const {
    activities,
    bookmarkedArticles,
    likedProjects,
    sessionUser,
    logout,
    notify,
  } = useApp();
  const [range, setRange] = React.useState<TimeRange>("30D");
  const [live, setLive] = React.useState(true);
  const [liveVisitors, setLiveVisitors] = React.useState(128);
  const [inquiries, setInquiries] = React.useState<(StoredInquiry | PublicInquirySummary)[]>([]);
  const [subscriberCount, setSubscriberCount] = React.useState(0);
  const [subscribers, setSubscribers] = React.useState<NewsletterSubscriber[]>([]);
  const [loadingInquiries, setLoadingInquiries] = React.useState(true);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    queueMicrotask(() => setMounted(true));
  }, []);

  const loadConsoleData = React.useCallback(async () => {
    try {
      const [inqRes, subRes] = await Promise.all([
        fetch("/api/contact", { cache: "no-store" }),
        fetch("/api/newsletter", { cache: "no-store" }),
      ]);
      if (inqRes.ok) {
        const data = (await inqRes.json()) as {
          inquiries?: (StoredInquiry | PublicInquirySummary)[];
        };
        setInquiries(data.inquiries ?? []);
      }
      if (subRes.ok) {
        const data = (await subRes.json()) as {
          count?: number;
          subscribers?: NewsletterSubscriber[];
        };
        setSubscriberCount(data.count ?? 0);
        setSubscribers(data.subscribers ?? []);
      }
    } catch {
      // keep existing state
    } finally {
      setLoadingInquiries(false);
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/api/contact", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)),
      fetch("/api/newsletter", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)),
    ])
      .then(
        ([inqData, subData]: [
          { inquiries?: (StoredInquiry | PublicInquirySummary)[] } | null,
          { count?: number; subscribers?: NewsletterSubscriber[] } | null,
        ]) => {
          if (!active) return;
          if (inqData?.inquiries) setInquiries(inqData.inquiries);
          if (subData) {
            setSubscriberCount(subData.count ?? 0);
            setSubscribers(subData.subscribers ?? []);
          }
        }
      )
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingInquiries(false);
      });
    return () => {
      active = false;
    };
  }, [sessionUser]);

  React.useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => {
      setLiveVisitors((prev) => {
        const delta = Math.floor(Math.random() * 9) - 4;
        return Math.max(84, Math.min(260, prev + delta));
      });
    }, 2600);
    return () => window.clearInterval(id);
  }, [live]);

  const handleStatusChange = async (id: string, status: InquiryStatus) => {
    try {
      const res = await fetch(`/api/contact/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        notify("Update failed", "Sign in as administrator to update status.", "warning");
        return;
      }
      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
      notify("Inquiry updated", `${id} marked as ${status}.`, "success");
    } catch {
      notify("Network error", "Could not update inquiry status.", "warning");
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!window.confirm(`Permanently remove inquiry ${id}?`)) return;
    try {
      const res = await fetch(`/api/contact/${id}`, { method: "DELETE" });
      if (!res.ok) {
        notify("Delete failed", "Administrator session required.", "warning");
        return;
      }
      setInquiries((prev) => prev.filter((item) => item.id !== id));
      notify("Inquiry removed", `${id} deleted from persistent store.`, "info");
    } catch {
      notify("Network error", "Could not delete inquiry.", "warning");
    }
  };

  const dataset = ANALYTICS_DATA[range];
  const savedList = ARTICLES.filter((a) => bookmarkedArticles.includes(a.slug));

  const kpis = [
    { label: "Total Visitors", value: dataset.visitors, delta: dataset.visitorsDelta, icon: Eye },
    { label: "Interaction Rate", value: dataset.engagement, delta: dataset.engagementDelta, icon: MousePointerClick },
    { label: "Avg. Session", value: dataset.avgSession, delta: dataset.sessionDelta, icon: Timer },
    { label: "Subscribers", value: String(subscriberCount), delta: `${inquiries.length} inquiries`, icon: TrendingUp },
  ];

  const isFullInquiry = (item: StoredInquiry | PublicInquirySummary): item is StoredInquiry =>
    "email" in item && "message" in item;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeader
        eyebrow="Analytics & Admin Console"
        title="Live telemetry, inquiries & subscriber management"
        description="Backed by durable server persistence (data/store.json) and signed HTTP-only admin sessions."
        action={
          <div className="flex flex-wrap items-center gap-2">
            {sessionUser ? (
              <button
                type="button"
                onClick={async () => {
                  await logout();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-500 hover:bg-emerald-500/20 cursor-pointer"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Admin</span>
                <LogOut className="h-3 w-3 ml-1" />
              </button>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-2 text-xs font-medium text-accent hover:bg-accent/20"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Admin Sign In</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setLive((prev) => !prev)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium cursor-pointer",
                live
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-500"
                  : "border-line bg-surface text-muted"
              )}
            >
              {live ? (
                <>
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  <span>{liveVisitors} active</span>
                  <Pause className="h-3 w-3" />
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" />
                  <span>Paused</span>
                </>
              )}
            </button>

            <div className="inline-flex rounded-full border border-line bg-surface p-0.5">
              {(["7D", "30D", "90D", "1Y"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  className={cn(
                    "relative rounded-full px-3 py-1.5 font-mono text-[11px] font-medium transition-colors cursor-pointer",
                    range === r ? "text-background" : "text-muted hover:text-foreground"
                  )}
                >
                  {range === r && (
                    <motion.span
                      layoutId="dashboard-range"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-foreground"
                    />
                  )}
                  {r}
                </button>
              ))}
            </div>
          </div>
        }
      />

      {/* KPI cards */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <SpotlightCard key={kpi.label} className="p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted">{kpi.label}</span>
                <Icon className="h-4 w-4 text-accent" />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <span className="font-mono text-3xl font-semibold tracking-tight text-foreground">
                  {kpi.value}
                </span>
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-500">
                  {kpi.delta}
                </span>
              </div>
              <p className="mt-2 font-mono text-[10px] text-muted">{dataset.label}</p>
            </SpotlightCard>
          );
        })}
      </div>

      {/* Main charts row */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-line bg-surface p-6 lg:col-span-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Traffic & Interaction Volume
              </h2>
              <p className="text-xs text-muted">Visitors vs. tracked UI events ({dataset.label})</p>
            </div>
            <Activity className="h-4 w-4 text-accent" />
          </div>
          <div className="mt-6 h-[290px] w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dataset.traffic}>
                  <defs>
                    <linearGradient id="gradVisitors" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradInteractions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="period" tick={{ fill: "var(--foreground-muted)", fontSize: 11 }} />
                  <YAxis tick={{ fill: "var(--foreground-muted)", fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--background-elevated)",
                      border: "1px solid var(--border-strong)",
                      borderRadius: "12px",
                      fontSize: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="interactions"
                    stroke="#06b6d4"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#gradInteractions)"
                  />
                  <Area
                    type="monotone"
                    dataKey="visitors"
                    stroke="#6366f1"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#gradVisitors)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full animate-pulse rounded-2xl bg-subtle/50" />
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 lg:col-span-4">
          <div>
            <h2 className="text-base font-semibold text-foreground">Acquisition Channels</h2>
            <p className="text-xs text-muted">Share of visits by source</p>
          </div>
          <div className="h-[200px] w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dataset.sources}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={52}
                    outerRadius={80}
                    paddingAngle={4}
                  >
                    {dataset.sources.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--background-elevated)",
                      border: "1px solid var(--border-strong)",
                      borderRadius: "12px",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full animate-pulse rounded-2xl bg-subtle/50" />
            )}
          </div>
          <div className="space-y-2">
            {dataset.sources.map((s) => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-muted">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                  {s.name}
                </span>
                <span className="font-mono font-semibold text-foreground">{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second row: Bar chart + Core Web Vitals */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-line bg-surface p-6 lg:col-span-7">
          <h2 className="text-base font-semibold text-foreground">Top Case Studies</h2>
          <p className="text-xs text-muted">Views by project ({dataset.label})</p>
          <div className="mt-5 h-[250px] w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dataset.projectViews}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" tick={{ fill: "var(--foreground-muted)", fontSize: 11 }} />
                  <YAxis tick={{ fill: "var(--foreground-muted)", fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--background-elevated)",
                      border: "1px solid var(--border-strong)",
                      borderRadius: "12px",
                      fontSize: "12px",
                    }}
                  />
                  <Bar dataKey="views" fill="#6366f1" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full animate-pulse rounded-2xl bg-subtle/50" />
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-surface p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-foreground">Core Web Vitals</h2>
              <p className="text-xs text-muted">Simulated production health budget</p>
            </div>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-5 space-y-4">
            {WEB_VITALS.map((v) => (
              <div key={v.metric} className="rounded-2xl border border-line bg-background/60 p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-foreground">{v.metric}</span>
                  <span className="text-muted">Target {v.target}</span>
                  <span className="font-mono font-semibold text-emerald-500">{v.value}</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-subtle">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${v.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Third row: Protected Inquiries Inbox + Activity & Subscribers */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-line bg-surface p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Inbox className="h-4 w-4 text-accent" />
              <h2 className="text-base font-semibold text-foreground">
                Persistent Inquiries Inbox
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setLoadingInquiries(true);
                  void loadConsoleData();
                }}
                className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-[11px] text-muted hover:text-foreground cursor-pointer"
              >
                <RefreshCw className={cn("h-3 w-3", loadingInquiries && "animate-spin")} />
                Refresh
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
              >
                New <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {!sessionUser && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-accent/30 bg-accent/10 px-4 py-3 text-xs">
              <span className="inline-flex items-center gap-2 text-foreground">
                <Lock className="h-3.5 w-3.5 text-accent" />
                Emails & full briefs are masked while signed out.
              </span>
              <Link
                href="/login"
                className="rounded-full bg-foreground px-3 py-1 text-[11px] font-semibold text-background"
              >
                Sign In to Manage
              </Link>
            </div>
          )}

          <div className="mt-4 space-y-3 max-h-96 overflow-y-auto pr-1">
            {loadingInquiries ? (
              <div className="py-8 text-center text-xs text-muted">Loading inquiries…</div>
            ) : inquiries.length === 0 ? (
              <div className="py-8 text-center text-xs text-muted">No inquiries yet.</div>
            ) : (
              inquiries.map((inq) => {
                const full = isFullInquiry(inq);
                return (
                  <div
                    key={inq.id}
                    className="rounded-2xl border border-line bg-background/60 p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {inq.name}
                          {inq.company && (
                            <span className="font-normal text-muted"> · {inq.company}</span>
                          )}
                        </p>
                        {full && (
                          <p className="font-mono text-[11px] text-accent">{inq.email}</p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {sessionUser && full ? (
                          <>
                            <select
                              value={inq.status}
                              onChange={(e) =>
                                void handleStatusChange(inq.id, e.target.value as InquiryStatus)
                              }
                              aria-label={`Update status for ${inq.id}`}
                              className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[10px] uppercase text-foreground focus:border-accent focus:outline-none cursor-pointer"
                            >
                              {INQUIRY_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={() => void handleDeleteInquiry(inq.id)}
                              aria-label={`Delete inquiry ${inq.id}`}
                              className="rounded-full border border-line p-1.5 text-muted transition-colors hover:border-rose-500/40 hover:text-rose-500 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </>
                        ) : (
                          <span className="rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase text-accent">
                            {inq.status}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-muted">
                      {full ? inq.message : inq.messagePreview}
                    </p>

                    {full && inq.internalNote && (
                      <p className="rounded-xl bg-subtle/60 px-3 py-1.5 text-[11px] text-foreground/85">
                        <span className="font-mono text-[10px] uppercase text-muted">Note: </span>
                        {inq.internalNote}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 font-mono text-[10px] text-muted">
                      <span>
                        {inq.id} · {inq.intent} · {inq.budget}
                      </span>
                      <span>{formatRelativeTime(inq.createdAt)}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right sidebar: Subscribers + Activity + Saved Reading List */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-line bg-surface p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" />
                <h2 className="text-base font-semibold text-foreground">Newsletter Subscribers</h2>
              </div>
              <span className="rounded-full bg-subtle px-2.5 py-0.5 font-mono text-xs text-foreground">
                {subscriberCount}
              </span>
            </div>
            {sessionUser ? (
              <div className="mt-3 space-y-2 max-h-36 overflow-y-auto pr-1">
                {subscribers.length === 0 ? (
                  <p className="text-xs text-muted">No subscribers yet.</p>
                ) : (
                  subscribers.map((s) => (
                    <div
                      key={s.email}
                      className="flex items-center justify-between rounded-xl border border-line bg-background/60 px-3 py-2 text-xs"
                    >
                      <span className="truncate font-mono text-foreground">{s.email}</span>
                      <span className="ml-2 shrink-0 font-mono text-[10px] text-muted">
                        {formatRelativeTime(s.subscribedAt)}
                      </span>
                    </div>
                  ))
                )}
              </div>
            ) : (
              <p className="mt-2 text-xs text-muted">
                {subscriberCount} active subscribers persisted in the database. Sign in to view the
                subscriber list.
              </p>
            )}
          </div>

          <div className="rounded-3xl border border-line bg-surface p-6">
            <h2 className="text-base font-semibold text-foreground">Your Local Activity</h2>
            <p className="text-xs text-muted">
              {likedProjects.length} liked projects · {bookmarkedArticles.length} saved articles
            </p>
            <div className="mt-3 space-y-2 max-h-36 overflow-y-auto pr-1">
              {activities.slice(0, 4).map((act) => (
                <div
                  key={act.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-line bg-background/60 px-3 py-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-foreground">{act.title}</p>
                    <p className="truncate text-[11px] text-muted">{act.detail}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-muted">
                    {formatRelativeTime(act.timestamp)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-surface p-6">
            <div className="flex items-center gap-2">
              <Bookmark className="h-4 w-4 text-accent" />
              <h2 className="text-base font-semibold text-foreground">Saved Reading List</h2>
            </div>
            <div className="mt-3 space-y-2">
              {savedList.length === 0 ? (
                <p className="text-xs text-muted">
                  No saved articles yet. Bookmark any post from the{" "}
                  <Link href="/journal" className="text-accent hover:underline">
                    Journal
                  </Link>
                  .
                </p>
              ) : (
                savedList.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/journal/${post.slug}`}
                    className="flex items-center justify-between rounded-xl border border-line bg-background/60 px-3.5 py-2.5 text-xs transition-colors hover:border-accent"
                  >
                    <span className="font-medium text-foreground truncate">{post.title}</span>
                    <span className="ml-2 shrink-0 font-mono text-[10px] text-muted">
                      {post.readingTime}
                    </span>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
