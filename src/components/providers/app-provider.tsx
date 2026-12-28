"use client";

import * as React from "react";
import { MotionConfig } from "framer-motion";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";

export type AccentTheme = "indigo" | "emerald" | "amber" | "cyan" | "rose";

export const ACCENT_OPTIONS: { id: AccentTheme; label: string; hex: string }[] = [
  { id: "indigo", label: "Electric Indigo", hex: "#6366f1" },
  { id: "emerald", label: "Signal Emerald", hex: "#10b981" },
  { id: "amber", label: "Solar Amber", hex: "#f59e0b" },
  { id: "cyan", label: "Kinetic Cyan", hex: "#06b6d4" },
  { id: "rose", label: "Crimson Pulse", hex: "#f43f5e" },
];

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone?: "info" | "success" | "warning";
}

export interface ActivityItem {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  read: boolean;
}

interface PersistedState {
  accent: AccentTheme;
  reducedMotion: boolean;
  soundEnabled: boolean;
  likedProjects: string[];
  likedArticles: string[];
  bookmarkedArticles: string[];
  activities: ActivityItem[];
}

const DEFAULT_ACTIVITIES: ActivityItem[] = [
  {
    id: "act-welcome",
    title: "Welcome to Aether Studio",
    detail: "Press Ctrl+K (or Cmd+K) anywhere to launch the command palette.",
    timestamp: new Date("2026-12-28T10:00:00.000Z").toISOString(),
    read: false,
  },
  {
    id: "act-playground",
    title: "Interactive Lab Ready",
    detail: "4 live demos available: 3D Particles, Spring Lab, Contrast Checker & Regex.",
    timestamp: new Date("2026-12-28T08:30:00.000Z").toISOString(),
    read: false,
  },
];

const DEFAULT_STATE: PersistedState = {
  accent: "indigo",
  reducedMotion: false,
  soundEnabled: false,
  likedProjects: [],
  likedArticles: [],
  bookmarkedArticles: ["choreographing-60fps-motion-in-react"],
  activities: DEFAULT_ACTIVITIES,
};

const STORAGE_KEY = "aether_studio_state_v1";

export interface SessionUser {
  email: string;
  role: "admin";
}

interface AppContextValue {
  accent: AccentTheme;
  setAccent: (accent: AccentTheme) => void;
  reducedMotion: boolean;
  setReducedMotion: (value: boolean) => void;
  soundEnabled: boolean;
  setSoundEnabled: (value: boolean) => void;
  playTick: (freq?: number) => void;
  likedProjects: string[];
  projectLikeCounts: Record<string, number>;
  toggleProjectLike: (slug: string, title?: string) => void;
  likedArticles: string[];
  articleLikeCounts: Record<string, number>;
  toggleArticleLike: (slug: string, title?: string) => void;
  bookmarkedArticles: string[];
  toggleBookmark: (slug: string, title?: string) => void;
  toasts: ToastItem[];
  notify: (title: string, description?: string, tone?: ToastItem["tone"]) => void;
  dismissToast: (id: string) => void;
  activities: ActivityItem[];
  markAllActivitiesRead: () => void;
  unreadCount: number;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  shortcutsOpen: boolean;
  setShortcutsOpen: (open: boolean) => void;
  sessionUser: SessionUser | null;
  refreshSession: () => Promise<void>;
  logout: () => Promise<void>;
  resetLocalData: () => void;
}

const AppContext = React.createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<PersistedState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = React.useState(false);
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  const [commandOpen, setCommandOpen] = React.useState(false);
  const [settingsOpen, setSettingsOpen] = React.useState(false);
  const [shortcutsOpen, setShortcutsOpen] = React.useState(false);
  const [sessionUser, setSessionUser] = React.useState<SessionUser | null>(null);
  const [projectLikeCounts, setProjectLikeCounts] = React.useState<Record<string, number>>({});
  const [articleLikeCounts, setArticleLikeCounts] = React.useState<Record<string, number>>({});

  const audioCtxRef = React.useRef<AudioContext | null>(null);
  const chordRef = React.useRef<{ key: string; at: number } | null>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();

  // Hydrate persisted state from localStorage safely
  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        queueMicrotask(() => {
          setState({
            accent: parsed.accent ?? DEFAULT_STATE.accent,
            reducedMotion: Boolean(parsed.reducedMotion),
            soundEnabled: Boolean(parsed.soundEnabled),
            likedProjects: Array.isArray(parsed.likedProjects) ? parsed.likedProjects : [],
            likedArticles: Array.isArray(parsed.likedArticles) ? parsed.likedArticles : [],
            bookmarkedArticles: Array.isArray(parsed.bookmarkedArticles)
              ? parsed.bookmarkedArticles
              : DEFAULT_STATE.bookmarkedArticles,
            activities:
              Array.isArray(parsed.activities) && parsed.activities.length > 0
                ? parsed.activities
                : DEFAULT_ACTIVITIES,
          });
          setHydrated(true);
        });
      } else {
        queueMicrotask(() => setHydrated(true));
      }
    } catch {
      queueMicrotask(() => setHydrated(true));
    }
  }, []);

  // Sync DOM attributes & localStorage whenever state updates
  React.useEffect(() => {
    const root = document.documentElement;
    if (state.accent === "indigo") {
      root.removeAttribute("data-accent");
    } else {
      root.setAttribute("data-accent", state.accent);
    }
    root.classList.toggle("reduce-motion", state.reducedMotion);

    if (hydrated) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // ignore quota errors
      }
    }
  }, [state, hydrated]);

  const playTick = React.useCallback(
    (freq = 540) => {
      if (!state.soundEnabled || typeof window === "undefined") return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === "suspended") {
          void ctx.resume();
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.035, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.085);
      } catch {
        // audio playback unavailable
      }
    },
    [state.soundEnabled]
  );

  const dismissToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushActivity = React.useCallback((title: string, detail: string) => {
    setState((prev) => ({
      ...prev,
      activities: [
        {
          id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title,
          detail,
          timestamp: new Date().toISOString(),
          read: false,
        },
        ...prev.activities,
      ].slice(0, 18),
    }));
  }, []);

  const notify = React.useCallback(
    (title: string, description?: string, tone: ToastItem["tone"] = "info") => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, title, description, tone }].slice(-4));
      if (description) {
        pushActivity(title, description);
      }
      window.setTimeout(() => {
        dismissToast(id);
      }, 3800);
    },
    [dismissToast, pushActivity]
  );

  const setAccent = React.useCallback(
    (accent: AccentTheme) => {
      setState((prev) => ({ ...prev, accent }));
      playTick(620);
      const label = ACCENT_OPTIONS.find((item) => item.id === accent)?.label ?? accent;
      notify("Accent updated", `Switched theme accent to ${label}.`, "success");
    },
    [notify, playTick]
  );

  const setReducedMotion = React.useCallback(
    (reducedMotion: boolean) => {
      setState((prev) => ({ ...prev, reducedMotion }));
      notify(
        reducedMotion ? "Reduced motion enabled" : "Full motion restored",
        reducedMotion
          ? "Ambient animations and 3D rotation are paused."
          : "Scroll choreography and transitions are active.",
        "info"
      );
    },
    [notify]
  );

  const setSoundEnabled = React.useCallback(
    (soundEnabled: boolean) => {
      setState((prev) => ({ ...prev, soundEnabled }));
      if (soundEnabled) {
        notify("Sound feedback enabled", "Subtle micro-feedback chimes are active.", "success");
      } else {
        notify("Sound feedback muted", "All UI audio cues are disabled.", "info");
      }
    },
    [notify]
  );

  // Fetch auth session & server-persisted reaction counts
  const refreshSession = React.useCallback(async () => {
    try {
      const res = await fetch("/api/auth/session", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as {
          authenticated: boolean;
          user: SessionUser | null;
        };
        setSessionUser(data.authenticated ? data.user : null);
      }
    } catch {
      // ignore offline
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    fetch("/api/auth/session", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { authenticated: boolean; user: SessionUser | null } | null) => {
        if (active && data) setSessionUser(data.authenticated ? data.user : null);
      })
      .catch(() => {});

    fetch("/api/reactions", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            reactions?: {
              projects: Record<string, number>;
              articles: Record<string, number>;
            };
          } | null
        ) => {
          if (active && data?.reactions) {
            setProjectLikeCounts(data.reactions.projects);
            setArticleLikeCounts(data.reactions.articles);
          }
        }
      )
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const logout = React.useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // ignore
    }
    setSessionUser(null);
    playTick(440);
    notify("Signed out", "Administrator session ended.", "info");
  }, [notify, playTick]);

  const toggleProjectLike = React.useCallback(
    (slug: string, title?: string) => {
      let added = false;
      setState((prev) => {
        const exists = prev.likedProjects.includes(slug);
        added = !exists;
        return {
          ...prev,
          likedProjects: exists
            ? prev.likedProjects.filter((item) => item !== slug)
            : [...prev.likedProjects, slug],
        };
      });
      void fetch("/api/reactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "project", slug, delta: added ? 1 : -1 }),
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { count?: number } | null) => {
          if (typeof data?.count === "number") {
            setProjectLikeCounts((prev) => ({ ...prev, [slug]: data.count as number }));
          }
        })
        .catch(() => {});
      playTick(added ? 680 : 420);
      if (title) {
        notify(
          added ? "Added appreciation" : "Removed appreciation",
          added ? `Liked "${title}" (saved to server).` : `Unliked "${title}".`,
          added ? "success" : "info"
        );
      }
    },
    [notify, playTick]
  );

  const toggleArticleLike = React.useCallback(
    (slug: string, title?: string) => {
      let added = false;
      setState((prev) => {
        const exists = prev.likedArticles.includes(slug);
        added = !exists;
        return {
          ...prev,
          likedArticles: exists
            ? prev.likedArticles.filter((item) => item !== slug)
            : [...prev.likedArticles, slug],
        };
      });
      void fetch("/api/reactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "article", slug, delta: added ? 1 : -1 }),
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { count?: number } | null) => {
          if (typeof data?.count === "number") {
            setArticleLikeCounts((prev) => ({ ...prev, [slug]: data.count as number }));
          }
        })
        .catch(() => {});
      playTick(added ? 700 : 410);
      if (title) {
        notify(
          added ? "Article endorsed" : "Endorsement removed",
          title,
          added ? "success" : "info"
        );
      }
    },
    [notify, playTick]
  );

  const toggleBookmark = React.useCallback(
    (slug: string, title?: string) => {
      let added = false;
      setState((prev) => {
        const exists = prev.bookmarkedArticles.includes(slug);
        added = !exists;
        return {
          ...prev,
          bookmarkedArticles: exists
            ? prev.bookmarkedArticles.filter((item) => item !== slug)
            : [...prev.bookmarkedArticles, slug],
        };
      });
      playTick(added ? 590 : 390);
      if (title) {
        notify(
          added ? "Saved to reading list" : "Removed bookmark",
          title,
          added ? "success" : "info"
        );
      }
    },
    [notify, playTick]
  );

  const markAllActivitiesRead = React.useCallback(() => {
    setState((prev) => ({
      ...prev,
      activities: prev.activities.map((a) => ({ ...a, read: true })),
    }));
    playTick(500);
  }, [playTick]);

  const resetLocalData = React.useCallback(() => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    notify("Preferences reset", "Restored default theme, bookmarks, and activity feed.", "warning");
  }, [notify]);

  // Global keyboard shortcuts (Ctrl/Cmd+K, ?, T, Esc, G+route chords)
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((open) => !open);
        setSettingsOpen(false);
        setShortcutsOpen(false);
        playTick(520);
        return;
      }

      if (e.key === "Escape") {
        setCommandOpen(false);
        setSettingsOpen(false);
        setShortcutsOpen(false);
        return;
      }

      if (isTyping || e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.toLowerCase();

      if (key === "?" || (e.shiftKey && key === "/")) {
        e.preventDefault();
        setShortcutsOpen((open) => !open);
        setCommandOpen(false);
        return;
      }

      if (key === "t") {
        e.preventDefault();
        const next = resolvedTheme === "dark" ? "light" : "dark";
        setTheme(next);
        playTick(next === "dark" ? 440 : 660);
        notify("Theme toggled", `Switched to ${next} mode.`, "info");
        return;
      }

      const now = Date.now();
      if (chordRef.current && chordRef.current.key === "g" && now - chordRef.current.at < 900) {
        const routes: Record<string, string> = {
          h: "/",
          w: "/work",
          s: "/services",
          p: "/playground",
          j: "/journal",
          d: "/dashboard",
          a: "/about",
          c: "/contact",
        };
        if (routes[key]) {
          e.preventDefault();
          router.push(routes[key]);
          playTick(600);
        }
        chordRef.current = null;
        return;
      }

      if (key === "g") {
        chordRef.current = { key: "g", at: now };
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [notify, playTick, resolvedTheme, router, setTheme]);

  const unreadCount = React.useMemo(
    () => state.activities.filter((item) => !item.read).length,
    [state.activities]
  );

  const value = React.useMemo<AppContextValue>(
    () => ({
      accent: state.accent,
      setAccent,
      reducedMotion: state.reducedMotion,
      setReducedMotion,
      soundEnabled: state.soundEnabled,
      setSoundEnabled,
      playTick,
      likedProjects: state.likedProjects,
      projectLikeCounts,
      toggleProjectLike,
      likedArticles: state.likedArticles,
      articleLikeCounts,
      toggleArticleLike,
      bookmarkedArticles: state.bookmarkedArticles,
      toggleBookmark,
      toasts,
      notify,
      dismissToast,
      activities: state.activities,
      markAllActivitiesRead,
      unreadCount,
      commandOpen,
      setCommandOpen,
      settingsOpen,
      setSettingsOpen,
      shortcutsOpen,
      setShortcutsOpen,
      sessionUser,
      refreshSession,
      logout,
      resetLocalData,
    }),
    [
      state,
      setAccent,
      setReducedMotion,
      setSoundEnabled,
      playTick,
      projectLikeCounts,
      toggleProjectLike,
      articleLikeCounts,
      toggleArticleLike,
      toggleBookmark,
      toasts,
      notify,
      dismissToast,
      markAllActivitiesRead,
      unreadCount,
      commandOpen,
      settingsOpen,
      shortcutsOpen,
      sessionUser,
      refreshSession,
      logout,
      resetLocalData,
    ]
  );

  return (
    <AppContext.Provider value={value}>
      <MotionConfig reducedMotion={state.reducedMotion ? "always" : "user"}>
        {children}
      </MotionConfig>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = React.useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within AppProvider");
  }
  return ctx;
}
