import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type {
  ContactPayload,
  InquiryStatus,
  NewsletterSubscriber,
  StoredInquiry,
} from "@/lib/validators";
import { ARTICLES, PROJECTS } from "@/lib/data";

interface DatabaseSchema {
  version: number;
  inquiries: StoredInquiry[];
  subscribers: NewsletterSubscriber[];
  reactions: {
    projects: Record<string, number>;
    articles: Record<string, number>;
  };
}

const isServerless = Boolean(
  process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.VERCEL
);
const DATA_DIR = isServerless
  ? path.join(os.tmpdir(), "prateek-studio-data")
  : path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "store.json");

declare global {
  var __prateekStudioDb: DatabaseSchema | undefined;
}

function createSeedDatabase(): DatabaseSchema {
  const projectCounts: Record<string, number> = {};
  for (const p of PROJECTS) projectCounts[p.slug] = p.likes;

  const articleCounts: Record<string, number> = {};
  for (const a of ARTICLES) articleCounts[a.slug] = a.likes;

  return {
    version: 1,
    inquiries: [
      {
        id: "INQ-4821",
        name: "Maya Patel",
        email: "maya@nordicgrid.io",
        company: "NordicGrid Cloud",
        intent: "Cloud & DevOps Advisory",
        budget: "$25k – $60k",
        timeline: "Q1 Launch",
        message:
          "We are scaling our Kubernetes telemetry platform and would love an interactive topology console plus Terraform IaC guardrails.",
        createdAt: "2026-12-27T14:20:00.000Z",
        status: "replied",
        internalNote: "Discovery call scheduled for Thursday.",
      },
      {
        id: "INQ-4834",
        name: "Daniel Okafor",
        email: "daniel@kinetiklabs.dev",
        company: "Kinetik Labs",
        intent: "AI / MLOps Architecture",
        budget: "$10k – $25k",
        timeline: "6 Weeks",
        message:
          "Looking to unify model experiment tracking, BentoML serving endpoints, and a real-time evaluation dashboard in Next.js.",
        createdAt: "2026-12-28T09:15:00.000Z",
        status: "reviewed",
        internalNote: "Reviewing their current MLflow + Prefect setup.",
      },
    ],
    subscribers: [
      { email: "engineering@nordicgrid.io", subscribedAt: "2026-12-12T08:00:00.000Z" },
      { email: "architect@fincore.dev", subscribedAt: "2026-12-20T16:45:00.000Z" },
    ],
    reactions: {
      projects: projectCounts,
      articles: articleCounts,
    },
  };
}

function readDb(): DatabaseSchema {
  try {
    if (!fs.existsSync(DB_PATH)) {
      if (globalThis.__prateekStudioDb) return globalThis.__prateekStudioDb;
      const seeded = createSeedDatabase();
      globalThis.__prateekStudioDb = seeded;
      writeDb(seeded);
      return seeded;
    }
    const raw = fs.readFileSync(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<DatabaseSchema>;
    const seed = createSeedDatabase();
    const hydrated: DatabaseSchema = {
      version: 1,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : seed.inquiries,
      subscribers: Array.isArray(parsed.subscribers) ? parsed.subscribers : seed.subscribers,
      reactions: {
        projects: { ...seed.reactions.projects, ...(parsed.reactions?.projects ?? {}) },
        articles: { ...seed.reactions.articles, ...(parsed.reactions?.articles ?? {}) },
      },
    };
    globalThis.__prateekStudioDb = hydrated;
    return hydrated;
  } catch {
    if (!globalThis.__prateekStudioDb) {
      globalThis.__prateekStudioDb = createSeedDatabase();
    }
    return globalThis.__prateekStudioDb;
  }
}

function writeDb(db: DatabaseSchema): void {
  globalThis.__prateekStudioDb = db;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpPath = `${DB_PATH}.${process.pid}.${Date.now()}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(db, null, 2), "utf8");
    fs.renameSync(tmpPath, DB_PATH);
  } catch {
    // Read-only environment fallback: keep state in memory
  }
}

export function listInquiries(): StoredInquiry[] {
  return [...readDb().inquiries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function addInquiry(payload: ContactPayload): StoredInquiry {
  const db = readDb();
  const id = `INQ-${Math.floor(4900 + Math.random() * 5000)}`;
  const entry: StoredInquiry = {
    ...payload,
    id,
    createdAt: new Date().toISOString(),
    status: "new",
    internalNote: "",
  };
  db.inquiries.unshift(entry);
  if (db.inquiries.length > 200) db.inquiries.length = 200;
  writeDb(db);
  return entry;
}

export function updateInquiry(
  id: string,
  patch: { status?: InquiryStatus; internalNote?: string }
): StoredInquiry | null {
  const db = readDb();
  const idx = db.inquiries.findIndex((item) => item.id === id);
  if (idx === -1) return null;
  const current = db.inquiries[idx];
  const updated: StoredInquiry = {
    ...current,
    ...(patch.status !== undefined ? { status: patch.status } : {}),
    ...(patch.internalNote !== undefined ? { internalNote: patch.internalNote } : {}),
    updatedAt: new Date().toISOString(),
  };
  db.inquiries[idx] = updated;
  writeDb(db);
  return updated;
}

export function deleteInquiry(id: string): boolean {
  const db = readDb();
  const next = db.inquiries.filter((item) => item.id !== id);
  if (next.length === db.inquiries.length) return false;
  db.inquiries = next;
  writeDb(db);
  return true;
}

export function getSubscribers(): NewsletterSubscriber[] {
  return [...readDb().subscribers].sort(
    (a, b) => new Date(b.subscribedAt).getTime() - new Date(a.subscribedAt).getTime()
  );
}

export function addSubscriber(email: string): { subscriber: NewsletterSubscriber; alreadySubscribed: boolean } {
  const db = readDb();
  const normalized = email.trim().toLowerCase();
  const existing = db.subscribers.find((s) => s.email.toLowerCase() === normalized);
  if (existing) {
    return { subscriber: existing, alreadySubscribed: true };
  }
  const subscriber: NewsletterSubscriber = {
    email: normalized,
    subscribedAt: new Date().toISOString(),
  };
  db.subscribers.unshift(subscriber);
  writeDb(db);
  return { subscriber, alreadySubscribed: false };
}

export function getReactions(): DatabaseSchema["reactions"] {
  return readDb().reactions;
}

export function bumpReaction(
  kind: "project" | "article",
  slug: string,
  delta: 1 | -1
): number {
  const db = readDb();
  const bucket = kind === "project" ? db.reactions.projects : db.reactions.articles;
  const current = bucket[slug] ?? 0;
  const next = Math.max(0, current + delta);
  bucket[slug] = next;
  writeDb(db);
  return next;
}
