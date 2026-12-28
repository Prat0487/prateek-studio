"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Briefcase,
  Copy,
  FlaskConical,
  Home,
  Mail,
  Moon,
  Palette,
  Search,
  Sparkles,
  Sun,
  User,
  Volume2,
  ZapOff,
} from "lucide-react";
import { ARTICLES, PROJECTS, SITE_CONFIG } from "@/lib/data";
import { ACCENT_OPTIONS, useApp } from "@/components/providers/app-provider";
import { cn } from "@/lib/utils";

interface CommandAction {
  id: string;
  label: string;
  subtitle: string;
  group: "Navigate" | "Projects" | "Journal" | "Actions";
  shortcut?: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette() {
  const {
    commandOpen,
    setCommandOpen,
    setAccent,
    reducedMotion,
    setReducedMotion,
    soundEnabled,
    setSoundEnabled,
    setSettingsOpen,
    notify,
    playTick,
  } = useApp();
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();
  const inputRef = React.useRef<HTMLInputElement>(null);

  const [query, setQuery] = React.useState("");
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  React.useEffect(() => {
    if (commandOpen) {
      queueMicrotask(() => {
        setQuery("");
        setSelectedIndex(0);
      });
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [commandOpen]);

  const actions = React.useMemo<CommandAction[]>(() => {
    const go = (path: string) => () => {
      router.push(path);
      setCommandOpen(false);
      playTick(590);
    };

    const nav: CommandAction[] = [
      {
        id: "nav-home",
        label: "Overview",
        subtitle: "Flagship home with live 3D scene & highlights",
        group: "Navigate",
        shortcut: "G H",
        icon: <Home className="h-4 w-4" />,
        run: go("/"),
      },
      {
        id: "nav-work",
        label: "Selected Work",
        subtitle: "Filterable project showcase & case studies",
        group: "Navigate",
        shortcut: "G W",
        icon: <Briefcase className="h-4 w-4" />,
        run: go("/work"),
      },
      {
        id: "nav-services",
        label: "Services & Pricing",
        subtitle: "Consulting packages, starting rates & scope estimator",
        group: "Navigate",
        shortcut: "G S",
        icon: <Sparkles className="h-4 w-4" />,
        run: go("/services"),
      },
      {
        id: "nav-lab",
        label: "Interactive Playground Lab",
        subtitle: "3D particles, spring physics, contrast & regex tools",
        group: "Navigate",
        shortcut: "G P",
        icon: <FlaskConical className="h-4 w-4" />,
        run: go("/playground"),
      },
      {
        id: "nav-journal",
        label: "Engineering Journal",
        subtitle: "Articles, code patterns & saved bookmarks",
        group: "Navigate",
        shortcut: "G J",
        icon: <BookOpen className="h-4 w-4" />,
        run: go("/journal"),
      },
      {
        id: "nav-dashboard",
        label: "Analytics Dashboard",
        subtitle: "Live metrics, charts, activity & inquiries",
        group: "Navigate",
        shortcut: "G D",
        icon: <Activity className="h-4 w-4" />,
        run: go("/dashboard"),
      },
      {
        id: "nav-about",
        label: "About & Timeline",
        subtitle: "Experience, capabilities & printable profile",
        group: "Navigate",
        shortcut: "G A",
        icon: <User className="h-4 w-4" />,
        run: go("/about"),
      },
      {
        id: "nav-contact",
        label: "Contact & Inquiry",
        subtitle: "Start a project or send a validated message",
        group: "Navigate",
        shortcut: "G C",
        icon: <Mail className="h-4 w-4" />,
        run: go("/contact"),
      },
      {
        id: "nav-login",
        label: "Admin Sign In",
        subtitle: "Manage inquiries, statuses & newsletter subscribers",
        group: "Navigate",
        icon: <User className="h-4 w-4" />,
        run: go("/login"),
      },
    ];

    const projectItems: CommandAction[] = PROJECTS.map((project) => ({
      id: `proj-${project.slug}`,
      label: project.title,
      subtitle: `${project.category} · ${project.tagline}`,
      group: "Projects",
      icon: <Sparkles className="h-4 w-4" />,
      run: go(`/work/${project.slug}`),
    }));

    const articleItems: CommandAction[] = ARTICLES.map((article) => ({
      id: `art-${article.slug}`,
      label: article.title,
      subtitle: `${article.readingTime} · ${article.tags.join(", ")}`,
      group: "Journal",
      icon: <BookOpen className="h-4 w-4" />,
      run: go(`/journal/${article.slug}`),
    }));

    const utility: CommandAction[] = [
      {
        id: "act-theme",
        label: `Switch to ${resolvedTheme === "dark" ? "Light" : "Dark"} Mode`,
        subtitle: "Toggle appearance immediately",
        group: "Actions",
        shortcut: "T",
        icon: resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        run: () => {
          const next = resolvedTheme === "dark" ? "light" : "dark";
          setTheme(next);
          setCommandOpen(false);
          notify("Theme switched", `Active mode: ${next}.`, "info");
        },
      },
      {
        id: "act-copy-email",
        label: "Copy Email Address",
        subtitle: SITE_CONFIG.email,
        group: "Actions",
        icon: <Copy className="h-4 w-4" />,
        run: () => {
          void navigator.clipboard?.writeText(SITE_CONFIG.email);
          setCommandOpen(false);
          notify("Email copied", SITE_CONFIG.email, "success");
        },
      },
      {
        id: "act-motion",
        label: reducedMotion ? "Enable Full Motion" : "Enable Reduced Motion",
        subtitle: "Pause or resume ambient choreography & 3D rotation",
        group: "Actions",
        icon: <ZapOff className="h-4 w-4" />,
        run: () => {
          setReducedMotion(!reducedMotion);
          setCommandOpen(false);
        },
      },
      {
        id: "act-sound",
        label: soundEnabled ? "Mute UI Audio Cues" : "Enable UI Audio Cues",
        subtitle: "Subtle Web Audio feedback on clicks & toggles",
        group: "Actions",
        icon: <Volume2 className="h-4 w-4" />,
        run: () => {
          setSoundEnabled(!soundEnabled);
          setCommandOpen(false);
        },
      },
      {
        id: "act-settings",
        label: "Open Studio Preferences",
        subtitle: "Customize theme, accent palette & local data",
        group: "Actions",
        icon: <Palette className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          setSettingsOpen(true);
        },
      },
      ...ACCENT_OPTIONS.map((opt) => ({
        id: `accent-${opt.id}`,
        label: `Accent: ${opt.label}`,
        subtitle: "Apply live color theme across the entire site",
        group: "Actions" as const,
        icon: (
          <span
            className="h-3.5 w-3.5 rounded-full border border-white/20"
            style={{ backgroundColor: opt.hex }}
          />
        ),
        run: () => {
          setAccent(opt.id);
          setCommandOpen(false);
        },
      })),
    ];

    return [...nav, ...utility, ...projectItems, ...articleItems];
  }, [
    notify,
    playTick,
    reducedMotion,
    resolvedTheme,
    router,
    setAccent,
    setCommandOpen,
    setReducedMotion,
    setSettingsOpen,
    setSoundEnabled,
    setTheme,
    soundEnabled,
  ]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].run();
    }
  };

  return (
    <AnimatePresence>
      {commandOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCommandOpen(false)}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="glass-panel relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl shadow-2xl"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 border-b border-line px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-accent" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Jump to a page, project, article, or run an action…"
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
              />
              <kbd className="rounded-md border border-line bg-subtle px-2 py-0.5 font-mono text-[10px] text-muted">
                ESC
              </kbd>
            </div>

            {/* Results list */}
            <div className="max-h-[58vh] overflow-y-auto p-2.5">
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-sm text-muted">
                  No matches found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <div className="space-y-1">
                  {filtered.map((item, idx) => {
                    const selected = idx === selectedIndex;
                    const showGroup = idx === 0 || filtered[idx - 1].group !== item.group;
                    return (
                      <div key={item.id}>
                        {showGroup && (
                          <div className="px-3 pt-2.5 pb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                            {item.group}
                          </div>
                        )}
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={item.run}
                          className={cn(
                            "flex w-full items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors cursor-pointer",
                            selected
                              ? "bg-accent/15 text-foreground"
                              : "text-foreground/85 hover:bg-subtle/70"
                          )}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className={cn(
                                "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border",
                                selected
                                  ? "border-accent/40 bg-accent/15 text-accent"
                                  : "border-line bg-subtle/60 text-muted"
                              )}
                            >
                              {item.icon}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium">{item.label}</p>
                              <p className="truncate text-xs text-muted">{item.subtitle}</p>
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            {item.shortcut && (
                              <kbd className="hidden rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline">
                                {item.shortcut}
                              </kbd>
                            )}
                            <ArrowRight
                              className={cn(
                                "h-3.5 w-3.5 transition-opacity",
                                selected ? "opacity-100 text-accent" : "opacity-0"
                              )}
                            />
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-between border-t border-line bg-subtle/30 px-5 py-2.5 text-[11px] text-muted">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Execute</span>
                <span>Esc Close</span>
              </div>
              <span className="font-mono">{filtered.length} commands</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
