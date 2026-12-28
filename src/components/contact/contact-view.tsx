"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { FAQS, SITE_CONFIG } from "@/lib/data";
import {
  INQUIRY_BUDGETS,
  INQUIRY_INTENTS,
  type StoredInquiry,
} from "@/lib/validators";
import { SectionHeader } from "@/components/ui/section-header";
import { CopyButton } from "@/components/ui/copy-button";
import { useApp } from "@/components/providers/app-provider";
import { cn } from "@/lib/utils";

function ContactFormInner() {
  const { notify, playTick } = useApp();
  const searchParams = useSearchParams();

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [intent, setIntent] = React.useState<(typeof INQUIRY_INTENTS)[number]>("Project Inquiry");
  const [budget, setBudget] = React.useState<(typeof INQUIRY_BUDGETS)[number]>("$10k – $25k");
  const [timeline, setTimeline] = React.useState("4–8 Weeks");
  const [message, setMessage] = React.useState("");

  const [submitting, setSubmitting] = React.useState(false);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState<StoredInquiry | null>(null);
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);
  const [studioTime, setStudioTime] = React.useState<string>("");

  // Pre-fill form from /services packages, estimator, or case-study CTAs
  React.useEffect(() => {
    const qIntent = searchParams.get("intent");
    const qBudget = searchParams.get("budget");
    const qTimeline = searchParams.get("timeline");
    const qService = searchParams.get("service");
    const qRef = searchParams.get("ref");

    queueMicrotask(() => {
      if (qIntent && (INQUIRY_INTENTS as readonly string[]).includes(qIntent)) {
        setIntent(qIntent as (typeof INQUIRY_INTENTS)[number]);
      }
      if (qBudget && (INQUIRY_BUDGETS as readonly string[]).includes(qBudget)) {
        setBudget(qBudget as (typeof INQUIRY_BUDGETS)[number]);
      }
      if (qTimeline) {
        setTimeline(qTimeline);
      }
      if (qService || qRef) {
        setMessage((current) => {
          if (current.trim().length > 0) return current;
          if (qService) {
            return `Interested in: ${qService}.\n\nGoals & context:\n`;
          }
          return `I'd like to discuss an engagement similar to the "${qRef}" case study.\n\nGoals & context:\n`;
        });
      }
    });
  }, [searchParams]);

  React.useEffect(() => {
    const update = () => {
      try {
        setStudioTime(
          new Intl.DateTimeFormat("en-US", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          }).format(new Date())
        );
      } catch {
        setStudioTime(new Date().toLocaleTimeString());
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setFormError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          intent,
          budget,
          timeline,
          message,
        }),
      });

      const data = (await res.json()) as {
        ok: boolean;
        inquiry?: StoredInquiry;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok || !data.ok || !data.inquiry) {
        setFieldErrors(data.fieldErrors ?? {});
        setFormError(data.error ?? "Please check your entries and try again.");
        notify("Submission needs attention", data.error ?? "Review highlighted fields.", "warning");
        return;
      }

      setSubmitted(data.inquiry);
      playTick(740);
      notify(
        "Inquiry received",
        `Ticket ${data.inquiry.id} is now visible in the Dashboard inbox.`,
        "success"
      );
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch {
      setFormError("Network error while sending inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeader
        eyebrow="Consulting Inquiry"
        title="Book a discovery call or scope your project"
        description="Share your goals, timeline, and target budget—or skip the form and grab a 20-minute intro slot directly."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Form column */}
        <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-5 py-8 text-center"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                <CheckCircle2 className="h-7 w-7" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-emerald-500">
                  Inquiry Logged · {submitted.id}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-foreground">
                  Thanks for reaching out, {submitted.name}
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                  Your {submitted.intent.toLowerCase()} ({submitted.budget}) has been recorded. You
                  can expect a candid response with proposed next steps within 1 business day.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Link
                  href="/services"
                  className="rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold text-background hover:opacity-90"
                >
                  Review Packages
                </Link>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="rounded-full border border-line px-5 py-2.5 text-xs font-medium text-foreground hover:border-accent cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Intent selector */}
              <div className="space-y-2.5">
                <label className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  Engagement Track
                </label>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_INTENTS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setIntent(item)}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                        intent === item
                          ? "border-accent bg-accent/15 text-accent"
                          : "border-line bg-background text-muted hover:text-foreground"
                      )}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name & Email */}
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1.5">
                  <span className="text-xs font-medium text-foreground">Full Name *</span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className={cn(
                      "w-full rounded-xl border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none",
                      fieldErrors.name ? "border-rose-500" : "border-line"
                    )}
                  />
                  {fieldErrors.name && (
                    <span className="block text-[11px] text-rose-500">{fieldErrors.name}</span>
                  )}
                </label>

                <label className="space-y-1.5">
                  <span className="text-xs font-medium text-foreground">Work Email *</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className={cn(
                      "w-full rounded-xl border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none",
                      fieldErrors.email ? "border-rose-500" : "border-line"
                    )}
                  />
                  {fieldErrors.email && (
                    <span className="block text-[11px] text-rose-500">{fieldErrors.email}</span>
                  )}
                </label>
              </div>

              {/* Company & Timeline */}
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1.5">
                  <span className="text-xs font-medium text-foreground">Company / Team</span>
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Optional"
                    className="w-full rounded-xl border border-line bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="text-xs font-medium text-foreground">Target Timeline</span>
                  <input
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    placeholder="e.g. 6 Weeks / Q1 Launch"
                    className="w-full rounded-xl border border-line bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
                  />
                </label>
              </div>

              {/* Budget selector */}
              <div className="space-y-2.5">
                <label className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  Estimated Budget
                </label>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_BUDGETS.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBudget(b)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                        budget === b
                          ? "border-foreground bg-foreground text-background"
                          : "border-line bg-background text-muted hover:text-foreground"
                      )}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <label className="block space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-xs font-medium text-foreground">Project Brief *</span>
                  <span className="font-mono text-[10px] text-muted">{message.length} / 2000</span>
                </div>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your goals, current stack, or links to existing products…"
                  className={cn(
                    "w-full rounded-2xl border bg-background p-4 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none",
                    fieldErrors.message ? "border-rose-500" : "border-line"
                  )}
                />
                {fieldErrors.message && (
                  <span className="block text-[11px] text-rose-500">{fieldErrors.message}</span>
                )}
              </label>

              {formError && (
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-500">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Validating & Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit Consulting Inquiry
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Side info: Discovery call + Next steps + Direct details + FAQ */}
        <div className="space-y-6 lg:col-span-5">
          {/* Discovery Call CTA */}
          <div className="rounded-3xl border border-accent/40 bg-accent/10 p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-accent">
              <Calendar className="h-4 w-4" />
              Prefer a live conversation?
            </div>
            <h2 className="text-lg font-semibold text-foreground">
              Book a free 20-min discovery call
            </h2>
            <p className="text-xs leading-relaxed text-muted">
              Walk through your architecture, roadmap, or product goals live. Zero sales pitch—just
              straightforward technical guidance.
            </p>
            <a
              href={SITE_CONFIG.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background hover:opacity-90"
            >
              <span>Schedule Slot</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* What happens next */}
          <div className="rounded-3xl border border-line bg-surface p-6 space-y-4">
            <h2 className="text-base font-semibold text-foreground">What happens next</h2>
            <ol className="space-y-3 text-xs text-muted">
              {[
                { step: "1", text: "I review your brief and respond within 24 business hours." },
                { step: "2", text: "We align on goals, constraints, and risks in a 20-min call." },
                { step: "3", text: "You receive a clear scope, fixed timeline, and transparent quote." },
              ].map((row) => (
                <li key={row.step} className="flex items-start gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-subtle font-mono text-[10px] font-semibold text-accent">
                    {row.step}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{row.text}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Direct Details */}
          <div className="rounded-3xl border border-line bg-surface p-6 space-y-4">
            <h2 className="text-base font-semibold text-foreground">Direct Details</h2>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-accent" />
                <div className="flex-1">
                  <p className="font-medium text-foreground">{SITE_CONFIG.email}</p>
                  <p className="text-xs text-muted">Direct inbox · reply within 24h</p>
                </div>
                <CopyButton value={SITE_CONFIG.email} label="Copy" toastTitle="Email copied" />
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-accent" />
                <div>
                  <p className="font-medium text-foreground">{SITE_CONFIG.location}</p>
                  <p className="text-xs text-muted">Working async &amp; live with global teams</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 text-accent" />
                <div>
                  <p className="font-mono text-sm font-semibold text-foreground">
                    {studioTime || "Loading local time…"} IST
                  </p>
                  <p className="text-xs text-muted">Live studio clock</p>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="rounded-3xl border border-line bg-surface p-6">
            <h2 className="text-base font-semibold text-foreground">Quick FAQ</h2>
            <div className="mt-3 divide-y divide-line">
              {FAQS.slice(0, 3).map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={faq.q} className="py-3">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="flex w-full items-center justify-between gap-3 text-left text-xs font-medium text-foreground cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-muted transition-transform",
                          open && "rotate-180 text-accent"
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden pt-2 text-xs leading-relaxed text-muted"
                        >
                          {faq.a}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactView() {
  return (
    <React.Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="h-96 animate-pulse rounded-3xl border border-line bg-surface" />
        </div>
      }
    >
      <ContactFormInner />
    </React.Suspense>
  );
}
