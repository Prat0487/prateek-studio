"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-provider";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  external?: boolean;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  disabled = false,
  external = false,
}: MagneticButtonProps) {
  const { reducedMotion, playTick } = useApp();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.16);
    y.set(dy * 0.16);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
    size === "sm" && "px-3.5 py-2 text-xs",
    size === "md" && "px-5 py-2.5 text-sm",
    size === "lg" && "px-6 py-3.5 text-sm sm:text-base",
    variant === "primary" &&
      "bg-foreground text-background shadow-sm hover:opacity-90 hover:shadow-[0_0_28px_var(--accent-glow)]",
    variant === "secondary" &&
      "border border-line-strong bg-surface/80 text-foreground hover:border-accent/60 hover:bg-subtle",
    variant === "ghost" && "text-muted hover:text-foreground hover:bg-subtle/70",
    className
  );

  if (href) {
    if (external) {
      return (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          style={{ x: springX, y: springY }}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          onClick={() => playTick(580)}
          className={classes}
        >
          {children}
        </motion.a>
      );
    }
    return (
      <motion.div
        style={{ x: springX, y: springY }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="inline-flex"
      >
        <Link href={href} onClick={() => playTick(580)} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={() => {
        if (!disabled) {
          playTick(560);
          onClick?.();
        }
      }}
      className={classes}
    >
      {children}
    </motion.button>
  );
}
