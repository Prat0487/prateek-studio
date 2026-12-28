import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-surface text-accent">
        <Compass className="h-7 w-7" />
      </span>
      <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-accent">404 · Not Found</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        This coordinate doesn&apos;t exist.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
        The page you requested may have moved or been archived. Jump back home or press{" "}
        <kbd className="rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-xs">
          Ctrl+K
        </kbd>{" "}
        to search everything.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Overview
        </Link>
        <Link
          href="/work"
          className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-foreground hover:border-accent"
        >
          Browse Work
        </Link>
      </div>
    </div>
  );
}
