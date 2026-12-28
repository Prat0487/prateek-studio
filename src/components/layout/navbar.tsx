"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import {
  Bell,
  CheckCheck,
  Keyboard,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { cn, formatRelativeTime } from "@/lib/utils";
import { useApp } from "@/components/providers/app-provider";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/playground", label: "Lab" },
  { href: "/journal", label: "Journal" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const {
    setCommandOpen,
    setSettingsOpen,
    setShortcutsOpen,
    activities,
    unreadCount,
    markAllActivitiesRead,
    sessionUser,
    playTick,
    notify,
  } = useApp();

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [notifOpen, setNotifOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const notifRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  React.useEffect(() => {
    queueMicrotask(() => setMobileOpen(false));
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const toggleTheme = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(next);
    playTick(next === "dark" ? 460 : 660);
    notify("Theme switched", `Active appearance: ${next} mode.`, "info");
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "py-2.5" : "py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={cn(
            "flex items-center justify-between gap-3 rounded-full px-3 py-2 transition-all duration-300 sm:px-4",
            scrolled
              ? "glass-panel shadow-[0_8px_36px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_36px_rgba(0,0,0,0.45)]"
              : "bg-surface/40 backdrop-blur-md border border-line/70"
          )}
        >
          {/* Brand */}
          <Link
            href="/"
            onClick={() => playTick(540)}
            className="flex items-center gap-2.5 rounded-full pr-2 pl-1 text-sm font-semibold tracking-tight text-foreground"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-accent text-white shadow-[0_0_20px_var(--accent-glow)]">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <span className="hidden sm:inline">Prateek</span>
            <span className="hidden font-mono text-[10px] font-normal uppercase tracking-widest text-muted lg:inline">
              Studio
            </span>
          </Link>

          {/* Desktop nav pills */}
          <div className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => playTick(520)}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                    active ? "text-foreground" : "text-muted hover:text-foreground"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-line-strong bg-subtle"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right action controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setCommandOpen(true);
                playTick(540);
              }}
              className="flex items-center gap-2 rounded-full border border-line bg-background/60 px-2.5 py-1.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-foreground cursor-pointer sm:px-3"
              aria-label="Open command palette"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setShortcutsOpen(true)}
              className="hidden h-8 w-8 items-center justify-center rounded-full border border-transparent text-muted transition-colors hover:border-line hover:bg-subtle hover:text-foreground cursor-pointer sm:flex"
              aria-label="Keyboard shortcuts"
              title="Keyboard shortcuts (?)"
            >
              <Keyboard className="h-3.5 w-3.5" />
            </button>

            {/* Notifications popover */}
            <div ref={notifRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  playTick(560);
                }}
                className="relative flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-muted transition-colors hover:border-line hover:bg-subtle hover:text-foreground cursor-pointer"
                aria-label="Notifications"
                aria-expanded={notifOpen}
              >
                <Bell className="h-3.5 w-3.5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                )}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.18 }}
                    className="glass-panel absolute right-0 mt-2.5 w-80 overflow-hidden rounded-2xl shadow-2xl"
                  >
                    <div className="flex items-center justify-between border-b border-line px-4 py-3">
                      <div>
                        <p className="text-xs font-semibold text-foreground">Activity Center</p>
                        <p className="text-[11px] text-muted">{unreadCount} unread updates</p>
                      </div>
                      <button
                        type="button"
                        onClick={markAllActivitiesRead}
                        className="inline-flex items-center gap-1 rounded-full border border-line px-2 py-1 text-[10px] font-medium text-muted transition-colors hover:text-foreground cursor-pointer"
                      >
                        <CheckCheck className="h-3 w-3" />
                        Mark read
                      </button>
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-line">
                      {activities.slice(0, 6).map((act) => (
                        <div
                          key={act.id}
                          className={cn(
                            "px-4 py-3 transition-colors hover:bg-subtle/50",
                            !act.read && "bg-accent/5"
                          )}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs font-medium text-foreground">{act.title}</p>
                            {!act.read && (
                              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            )}
                          </div>
                          <p className="mt-0.5 text-[11px] leading-relaxed text-muted">
                            {act.detail}
                          </p>
                          <p className="mt-1 font-mono text-[10px] text-muted/80">
                            {formatRelativeTime(act.timestamp)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href={sessionUser ? "/dashboard" : "/login"}
              className={cn(
                "hidden h-8 items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-medium transition-colors sm:inline-flex",
                sessionUser
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-500"
                  : "border-line text-muted hover:border-line-strong hover:text-foreground"
              )}
              title={sessionUser ? `Signed in as ${sessionUser.email}` : "Admin sign in"}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">{sessionUser ? "Admin" : "Sign In"}</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-muted transition-colors hover:border-line hover:bg-subtle hover:text-foreground cursor-pointer"
              aria-label="Toggle theme"
              title="Toggle theme (T)"
            >
              <Sun className="h-3.5 w-3.5 scale-100 rotate-0 transition-transform dark:scale-0 dark:-rotate-90" />
              <Moon className="absolute h-3.5 w-3.5 scale-0 rotate-90 transition-transform dark:scale-100 dark:rotate-0" />
            </button>

            <button
              type="button"
              onClick={() => {
                setSettingsOpen(true);
                playTick(540);
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-muted transition-colors hover:border-line hover:bg-subtle hover:text-foreground cursor-pointer"
              aria-label="Open experience settings"
              title="Studio preferences"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-foreground lg:hidden cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile navigation sheet */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="glass-panel mt-2 overflow-hidden rounded-3xl p-3 shadow-2xl lg:hidden"
            >
              <div className="grid gap-1">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors",
                        active
                          ? "bg-accent/15 text-accent"
                          : "text-foreground hover:bg-subtle"
                      )}
                    >
                      <span>{item.label}</span>
                      {active && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
