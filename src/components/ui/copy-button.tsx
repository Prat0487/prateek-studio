"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-provider";

interface CopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  toastTitle?: string;
}

export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  className,
  toastTitle = "Copied to clipboard",
}: CopyButtonProps) {
  const [copied, setCopied] = React.useState(false);
  const { notify, playTick } = useApp();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      playTick(720);
      notify(toastTitle, value.length > 56 ? `${value.slice(0, 56)}…` : value, "success");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      notify("Copy unavailable", "Please select and copy manually.", "warning");
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-foreground cursor-pointer",
        copied && "border-emerald-500/40 text-emerald-500",
        className
      )}
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
