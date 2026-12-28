"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { CopyButton } from "@/components/ui/copy-button";
import { useApp } from "@/components/providers/app-provider";

const FOOTER_LINKS = [
  {
    heading: "Explore",
    links: [
      { label: "Overview", href: "/" },
      { label: "Case Studies", href: "/work" },
      { label: "Services & Pricing", href: "/services" },
      { label: "Interactive Lab", href: "/playground" },
      { label: "Journal", href: "/journal" },
    ],
  },
  {
    heading: "Platform",
    links: [
      { label: "Analytics Dashboard", href: "/dashboard" },
      { label: "About & Timeline", href: "/about" },
      { label: "Contact & Inquiries", href: "/contact" },
      { label: "Admin Sign In", href: "/login" },
    ],
  },
];

export function Footer() {
  const { setCommandOpen, setSettingsOpen, setShortcutsOpen, notify } = useApp();
  const [subEmail, setSubEmail] = React.useState("");
  const [subLoading, setSubLoading] = React.useState(false);
  const [subDone, setSubDone] = React.useState(false);
  const [subError, setSubError] = React.useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubLoading(true);
    setSubError(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: subEmail }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setSubError(data.error ?? "Please enter a valid email.");
        return;
      }
      setSubDone(true);
      setSubEmail("");
      notify("Newsletter", data.message ?? "Subscribed successfully.", "success");
    } catch {
      setSubError("Network error. Please try again.");
    } finally {
      setSubLoading(false);
    }
  };

  return (
    <footer className="relative border-t border-line bg-surface/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand + Newsletter */}
          <div className="space-y-5 lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5 text-base font-semibold">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white shadow-[0_0_24px_var(--accent-glow)]">
                <Sparkles className="h-4 w-4" />
              </span>
              <span>{SITE_CONFIG.name}</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {SITE_CONFIG.description}
            </p>

            {/* Real server-persisted newsletter form */}
            <form onSubmit={handleSubscribe} className="max-w-sm space-y-2">
              <label className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Monthly Engineering Dispatches
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={subEmail}
                  onChange={(e) => {
                    setSubEmail(e.target.value);
                    setSubDone(false);
                    setSubError(null);
                  }}
                  placeholder="you@domain.com"
                  className="flex-1 rounded-full border border-line bg-background px-4 py-2 text-xs text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={subLoading}
                  className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background hover:opacity-90 disabled:opacity-50 cursor-pointer"
                >
                  {subLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : subDone ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  ) : null}
                  <span>{subDone ? "Joined" : "Subscribe"}</span>
                </button>
              </div>
              {subError && <p className="text-[11px] text-rose-500">{subError}</p>}
            </form>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-500">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                {SITE_CONFIG.availability}
              </span>
              <CopyButton value={SITE_CONFIG.email} label={SITE_CONFIG.email} toastTitle="Email copied" />
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_LINKS.map((group) => (
              <div key={group.heading} className="space-y-3">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  {group.heading}
                </h3>
                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-foreground/85 transition-colors hover:text-accent"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Quick Controls
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => setCommandOpen(true)}
                    className="text-foreground/85 transition-colors hover:text-accent cursor-pointer"
                  >
                    Command Palette (Ctrl+K)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(true)}
                    className="text-foreground/85 transition-colors hover:text-accent cursor-pointer"
                  >
                    Theme & Accent Studio
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setShortcutsOpen(true)}
                    className="text-foreground/85 transition-colors hover:text-accent cursor-pointer"
                  >
                    Keyboard Shortcuts (?)
                  </button>
                </li>
                <li>
                  <Link
                    href="/api/health"
                    className="text-foreground/85 transition-colors hover:text-accent"
                  >
                    API Health
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span>© 2026 {SITE_CONFIG.name}</span>
            <span className="opacity-40">•</span>
            <span className="font-mono">{SITE_CONFIG.location}</span>
          </div>
          <div className="flex items-center gap-4">
            {SITE_CONFIG.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
              >
                {s.label}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
